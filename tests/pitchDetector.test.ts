import { describe, expect, it } from 'vitest';
import { detectPitchYin } from '../src/audio/pitchDetector';
import { degreeToHz } from '../src/audio/byzantineScales';

function synthVocalTone(
  hz: number,
  sampleRate: number,
  length: number,
  amp = 0.45,
  withHarmonics = true
): Float32Array {
  const buf = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    let s = Math.sin(2 * Math.PI * hz * t);
    if (withHarmonics) {
      s += 0.35 * Math.sin(2 * Math.PI * hz * 2 * t);
      s += 0.15 * Math.sin(2 * Math.PI * hz * 3 * t);
    }
    buf[i] = s * amp;
  }
  return buf;
}

describe('YIN Pitch Detector & Speaker-Mode Ison Disambiguation', () => {
  const SR = 44100;
  const N = 2048;

  it('returns null on silence below RMS gate', () => {
    const silence = new Float32Array(N);
    const res = detectPitchYin(silence, SR);
    expect(res.hz).toBeNull();
  });

  it('detects synthetic Bass through Soprano tones within ±3 cents', () => {
    const testFreqs = [
      98.0, // Bass Ni (G2)
      130.81, // Tenor Ni (C3)
      degreeToHz(2, 'diatonic', 130.81), // Byzantine microtonal Vou (~161.67 Hz)
      degreeToHz(2, 'hardChromatic', 130.81), // Hard Chromatic Vou (~168.02 Hz)
      degreeToHz(4, 'georgianJust', 196.0), // Georgian pure fifth (~294 Hz)
      392.0, // G4
      523.25 // C5
    ];

    for (const freq of testFreqs) {
      const sig = synthVocalTone(freq, SR, N, 0.4, true);
      const res = detectPitchYin(sig, SR);
      expect(res.hz, `freq ${freq}`).not.toBeNull();
      const cents = Math.abs(1200 * Math.log2(res.hz! / freq));
      expect(cents, `error at ${freq} Hz was ${cents.toFixed(2)}¢`).toBeLessThan(3.0);
    }
  });

  it('suppresses residual phone-speaker Ison drone when matching top melody', () => {
    const droneHz = 130.81; // C3 drone bleeding from speaker
    const vocalHz = 196.0; // G3 chanter singing a 5th above
    const drone = synthVocalTone(droneHz, SR, N, 0.35, true);
    const vocal = synthVocalTone(vocalHz, SR, N, 0.35, true);
    const mix = new Float32Array(N);
    for (let i = 0; i < N; i++) mix[i] = drone[i] + vocal[i];

    const res = detectPitchYin(mix, SR, {
      speakerMode: true,
      activeDroneHz: droneHz,
      targetHz: vocalHz
    });
    expect(res.hz).not.toBeNull();
    const errToVocal = Math.abs(1200 * Math.log2(res.hz! / vocalHz));
    expect(errToVocal, `Expected ~196 Hz, got ${res.hz?.toFixed(2)} Hz`).toBeLessThan(20);
  });
});
