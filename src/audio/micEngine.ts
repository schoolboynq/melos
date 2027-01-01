import { detectPitchYin, PitchSmoother } from './pitchDetector';
import type { PitchDetectionResult } from '../types/chant';

export type MicStatus = 'idle' | 'starting' | 'active' | 'simulated' | 'denied' | 'unavailable' | 'insecure';

export interface MicCallbacks {
  onPitch: (result: PitchDetectionResult) => void;
  onStatus: (status: MicStatus, detail?: string) => void;
}

export class MicEngine {
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private workletNode: AudioWorkletNode | null = null;
  private analyser: AnalyserNode | null = null;
  private rafId: number | null = null;
  private smoother = new PitchSmoother(3);
  private speakerMode = true;
  private activeDroneHz: number | null = null;
  private targetHz: number | null = null;
  private simTimer: number | null = null;
  private simOverrideHz: number | null = null;
  private status: MicStatus = 'idle';

  setContextHints(opts: { speakerMode?: boolean; activeDroneHz?: number | null; targetHz?: number | null }): void {
    if (opts.speakerMode !== undefined) this.speakerMode = opts.speakerMode;
    if (opts.activeDroneHz !== undefined) this.activeDroneHz = opts.activeDroneHz;
    if (opts.targetHz !== undefined) this.targetHz = opts.targetHz;
  }

  setSimulatedPitch(hz: number | null): void {
    this.simOverrideHz = hz;
  }

  getStatus(): MicStatus {
    return this.status;
  }

  private emit(callbacks: MicCallbacks, raw: PitchDetectionResult): void {
    const smoothed = this.smoother.push(raw.hz);
    callbacks.onPitch({
      ...raw,
      hz: smoothed
    });
  }

  startSimulated(callbacks: MicCallbacks): void {
    this.stop();
    this.smoother.reset();
    this.status = 'simulated';
    callbacks.onStatus('simulated', 'Demo Pitch active (no microphone required)');
    const startMs = performance.now();
    this.simTimer = window.setInterval(() => {
      const base = this.simOverrideHz ?? this.targetHz ?? 196;
      const t = (performance.now() - startMs) / 1000;
      // Gentle natural human vibrato around target (~6 cents drift)
      const centsDrift = Math.sin(t * 2 * Math.PI * 0.7) * 8 + Math.sin(t * 2 * Math.PI * 5.0) * 4;
      const hz = base * Math.pow(2, centsDrift / 1200);
      callbacks.onPitch({
        hz,
        confidence: 0.96,
        rms: 0.14,
        droneSuppressed: false
      });
    }, 55);
  }

  async start(callbacks: MicCallbacks): Promise<void> {
    this.stop();
    this.smoother.reset();
    this.status = 'starting';
    callbacks.onStatus('starting');

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      this.status = 'unavailable';
      callbacks.onStatus('unavailable', 'Microphone API unavailable in this browser. Use Demo Pitch to practice visually.');
      return;
    }

    if (typeof window !== 'undefined' && !window.isSecureContext && location.hostname !== 'localhost') {
      this.status = 'insecure';
      callbacks.onStatus('insecure', 'Microphone requires HTTPS or localhost.');
      return;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: this.speakerMode,
          // CRITICAL: disable NS/AGC so sustained vowels & drones are not ducked as noise.
          noiseSuppression: false,
          autoGainControl: false
        }
      });
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      this.status = name === 'NotAllowedError' || name === 'PermissionDeniedError' ? 'denied' : 'unavailable';
      callbacks.onStatus(
        this.status,
        this.status === 'denied'
          ? 'Microphone permission denied. Allow microphone access or use Demo Pitch.'
          : 'No microphone input found. Use Demo Pitch to explore pitch feedback.'
      );
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();
    await this.ctx.resume();
    this.source = this.ctx.createMediaStreamSource(this.stream);

    const sampleRate = this.ctx.sampleRate;
    let usedWorklet = false;

    if (this.ctx.audioWorklet) {
      try {
        await this.ctx.audioWorklet.addModule('./pitch-worklet.js');
        this.workletNode = new AudioWorkletNode(this.ctx, 'melos-pitch-processor');
        this.workletNode.port.onmessage = (ev: MessageEvent<Float32Array>) => {
          const result = detectPitchYin(ev.data, sampleRate, {
            speakerMode: this.speakerMode,
            activeDroneHz: this.activeDroneHz,
            targetHz: this.targetHz
          });
          this.emit(callbacks, result);
        };
        this.source.connect(this.workletNode);
        usedWorklet = true;
      } catch {
        usedWorklet = false;
      }
    }

    if (!usedWorklet) {
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.source.connect(this.analyser);
      const buf = new Float32Array(this.analyser.fftSize);
      const tick = () => {
        if (!this.analyser) return;
        this.analyser.getFloatTimeDomainData(buf);
        const result = detectPitchYin(buf, sampleRate, {
          speakerMode: this.speakerMode,
          activeDroneHz: this.activeDroneHz,
          targetHz: this.targetHz
        });
        this.emit(callbacks, result);
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    this.status = 'active';
    callbacks.onStatus('active', usedWorklet ? 'Live microphone (AudioWorklet)' : 'Live microphone');
  }

  stop(): void {
    if (this.simTimer !== null) {
      clearInterval(this.simTimer);
      this.simTimer = null;
    }
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.workletNode) {
      this.workletNode.port.onmessage = null;
      this.workletNode.disconnect();
      this.workletNode = null;
    }
    if (this.analyser) {
      this.analyser.disconnect();
      this.analyser = null;
    }
    if (this.source) {
      this.source.disconnect();
      this.source = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
    this.smoother.reset();
    this.status = 'idle';
  }
}
