import type { PitchDetectionResult } from '../types/chant';

export interface YinOptions {
  minHz?: number;
  maxHz?: number;
  rmsThreshold?: number;
  yinThreshold?: number;
  /** True when outputting Ison/melody over phone speaker instead of headphones */
  speakerMode?: boolean;
  /** Currently sounding drone Hz (used for Speaker-Mode Ison disambiguation) */
  activeDroneHz?: number | null;
  /** Expected target melody Hz (avoids suppressing legitimate unison notes) */
  targetHz?: number | null;
}

function centsBetween(a: number, b: number): number {
  if (a <= 0 || b <= 0) return Infinity;
  return Math.abs(1200 * Math.log2(a / b));
}

function isNearHarmonicOfDrone(candidateHz: number, droneHz: number, toleranceCents = 32): boolean {
  if (candidateHz <= 0 || droneHz <= 0) return false;
  // Check subharmonic, fundamental, and exact octave/2nd harmonic
  return (
    centsBetween(candidateHz, droneHz) <= toleranceCents ||
    centsBetween(candidateHz, droneHz * 0.5) <= toleranceCents ||
    centsBetween(candidateHz, droneHz * 2.0) <= toleranceCents
  );
}

/**
 * Steady-state harmonic cancellation: subtracts the least-squares projection of
 * the active drone fundamental and its first two harmonics (zero startup ringing
 * unlike an IIR notch on a 46 ms analysis frame).
 */
function cancelDroneHarmonics(src: Float32Array, sampleRate: number, droneHz: number): Float32Array {
  const out = new Float32Array(src);
  const n = out.length;
  const freqs: number[] = [];
  for (let k = 1; k <= 3; k++) {
    const f = droneHz * k;
    if (f < sampleRate * 0.45) freqs.push(f);
  }
  // Two Gauss-Seidel passes converge accurately even for non-integer cycles in the window.
  for (let pass = 0; pass < 2; pass++) {
    for (const f of freqs) {
      const w = (2 * Math.PI * f) / sampleRate;
      let sc = 0;
      let ss = 0;
      let cc = 0;
      let ssDen = 0;
      for (let i = 0; i < n; i++) {
        const c = Math.cos(w * i);
        const s = Math.sin(w * i);
        sc += out[i] * c;
        ss += out[i] * s;
        cc += c * c;
        ssDen += s * s;
      }
      const a = cc > 1e-6 ? sc / cc : 0;
      const b = ssDen > 1e-6 ? ss / ssDen : 0;
      for (let i = 0; i < n; i++) {
        out[i] -= a * Math.cos(w * i) + b * Math.sin(w * i);
      }
    }
  }
  return out;
}

function runYinCore(
  samples: Float32Array,
  sampleRate: number,
  minHz: number,
  maxHz: number,
  yinThreshold: number,
  activeDroneHz?: number | null,
  avoidDrone = false
): { hz: number | null; confidence: number; hitDrone: boolean } {
  const tauMin = Math.max(2, Math.floor(sampleRate / maxHz));
  const tauMax = Math.min(Math.floor(sampleRate / minHz), Math.floor(samples.length / 2) - 1);
  if (tauMax <= tauMin + 2) {
    return { hz: null, confidence: 0, hitDrone: false };
  }
  const winLen = Math.min(1024, samples.length - tauMax - 1);
  if (winLen < 128) {
    return { hz: null, confidence: 0, hitDrone: false };
  }

  const diff = new Float32Array(tauMax + 1);
  const cmndf = new Float32Array(tauMax + 1);
  cmndf[0] = 1;

  let runningSum = 0;
  for (let tau = 1; tau <= tauMax; tau++) {
    let sum = 0;
    for (let i = 0; i < winLen; i++) {
      const delta = samples[i] - samples[i + tau];
      sum += delta * delta;
    }
    diff[tau] = sum;
    runningSum += sum;
    cmndf[tau] = runningSum > 0 ? (sum * tau) / runningSum : 1;
  }

  const refine = (tau: number): number => {
    if (tau <= 1 || tau >= tauMax) return tau;
    const s0 = cmndf[tau - 1];
    const s1 = cmndf[tau];
    const s2 = cmndf[tau + 1];
    const denom = 2 * (2 * s1 - s2 - s0);
    if (Math.abs(denom) < 1e-12) return tau;
    const shift = (s2 - s0) / denom;
    if (Math.abs(shift) > 1) return tau;
    return tau + shift;
  };

  // Standard YIN absolute threshold search
  let bestTau = -1;
  for (let tau = tauMin; tau <= tauMax; tau++) {
    if (cmndf[tau] < yinThreshold) {
      let cur = tau;
      while (cur + 1 <= tauMax && cmndf[cur + 1] < cmndf[cur]) cur++;
      const candHz = sampleRate / refine(cur);
      if (avoidDrone && activeDroneHz && isNearHarmonicOfDrone(candHz, activeDroneHz, 30)) {
        // Keep scanning past drone-locked dip
        tau = cur + 1;
        continue;
      }
      bestTau = cur;
      break;
    }
  }

  // Fallback to global minimum if threshold wasn't met
  if (bestTau === -1) {
    let minVal = Infinity;
    for (let tau = tauMin; tau <= tauMax; tau++) {
      const isLocalMin =
        (tau === tauMin || cmndf[tau] <= cmndf[tau - 1]) &&
        (tau === tauMax || cmndf[tau] <= cmndf[tau + 1]);
      if (!isLocalMin) continue;
      const candHz = sampleRate / refine(tau);
      if (avoidDrone && activeDroneHz && isNearHarmonicOfDrone(candHz, activeDroneHz, 30)) continue;
      if (cmndf[tau] < minVal) {
        minVal = cmndf[tau];
        bestTau = tau;
      }
    }
    if (bestTau === -1 || minVal > 0.55) {
      return { hz: null, confidence: 0, hitDrone: false };
    }
  }

  const refinedTau = refine(bestTau);
  const hz = sampleRate / refinedTau;
  const confidence = Math.max(0, Math.min(1, 1 - cmndf[bestTau]));
  const hitDrone = !!(activeDroneHz && isNearHarmonicOfDrone(hz, activeDroneHz, 30));
  return { hz, confidence, hitDrone };
}

/**
 * Pure deterministic YIN pitch detection for chanting voices (65–950 Hz),
 * with optional Speaker-Mode Ison disambiguation via resonant harmonic notching.
 */
export function detectPitchYin(
  samples: Float32Array,
  sampleRate: number,
  options: YinOptions = {}
): PitchDetectionResult {
  const minHz = options.minHz ?? 65;
  const maxHz = options.maxHz ?? 950;
  const rmsThreshold = options.rmsThreshold ?? 0.012;
  const yinThreshold = options.yinThreshold ?? 0.16;
  const speakerMode = options.speakerMode ?? false;
  const activeDroneHz = options.activeDroneHz ?? null;
  const targetHz = options.targetHz ?? null;

  if (samples.length < 256 || sampleRate <= 0) {
    return { hz: null, confidence: 0, rms: 0, droneSuppressed: false };
  }

  let mean = 0;
  for (let i = 0; i < samples.length; i++) mean += samples[i];
  mean /= samples.length;

  let energy = 0;
  const centered = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    const v = samples[i] - mean;
    centered[i] = v;
    energy += v * v;
  }
  const rms = Math.sqrt(energy / samples.length);
  if (rms < rmsThreshold) {
    return { hz: null, confidence: 0, rms, droneSuppressed: false };
  }

  const raw = runYinCore(centered, sampleRate, minHz, maxHz, yinThreshold, activeDroneHz, false);
  const shouldDisambiguate =
    speakerMode &&
    activeDroneHz !== null &&
    activeDroneHz > 0 &&
    (targetHz === null || centsBetween(targetHz, activeDroneHz) > 80);

  if (shouldDisambiguate && (raw.hz === null || raw.hitDrone || raw.confidence < 0.72)) {
    // Cancel steady-state drone fundamental and first two overtones, then re-run YIN.
    const cleaned = cancelDroneHarmonics(centered, sampleRate, activeDroneHz!);
    const disambig = runYinCore(
      cleaned,
      sampleRate,
      minHz,
      maxHz,
      Math.max(yinThreshold, 0.24),
      activeDroneHz,
      true
    );
    if (disambig.hz !== null && disambig.confidence >= 0.42) {
      return {
        hz: disambig.hz,
        confidence: disambig.confidence,
        rms,
        droneSuppressed: true
      };
    }
  }

  return {
    hz: raw.hz,
    confidence: raw.confidence,
    rms,
    droneSuppressed: false
  };
}

/** 3-frame median smoother to eliminate isolated octave glitches in live visualizers. */
export class PitchSmoother {
  private window: Array<number | null> = [];
  private readonly size: number;

  constructor(size = 3) {
    this.size = Math.max(1, size);
  }

  push(hz: number | null): number | null {
    this.window.push(hz);
    if (this.window.length > this.size) this.window.shift();
    const valid = this.window.filter((v): v is number => v !== null && v > 0).sort((a, b) => a - b);
    if (valid.length === 0) return null;
    if (valid.length < Math.ceil(this.size / 2)) return null;
    return valid[Math.floor(valid.length / 2)];
  }

  reset(): void {
    this.window = [];
  }
}
