import { describe, expect, it } from 'vitest';
import {
  degreeToHz,
  degreeToMoria,
  moriaToHz,
  pitchError,
  SCALE_MORIA,
  VOICE_PRESET_MAP
} from '../src/audio/byzantineScales';

describe('Pan-Orthodox Scale Systems (72-Moria, 12-TET, Georgian Just)', () => {
  it('sums every scale genus cleanly to 72 moria per octave', () => {
    for (const [genus, arr] of Object.entries(SCALE_MORIA)) {
      expect(arr[0], genus).toBe(0);
      expect(arr[7], genus).toBe(72);
      for (let i = 1; i < arr.length; i++) {
        expect(arr[i], `${genus}[${i}]`).toBeGreaterThan(arr[i - 1]);
      }
    }
  });

  it('computes authentic 1881 Byzantine microtonal intervals', () => {
    const base = VOICE_PRESET_MAP.tenor.baseNiHz;
    // Soft Diatonic Vou = 22 moria = 366.67 cents (flatter than 12-TET major 3rd = 400 cents)
    const vouMoria = degreeToMoria(2, 'diatonic');
    expect(vouMoria).toBe(22);
    expect(Math.abs((vouMoria * 1200) / 72 - 366.6667)).toBeLessThan(0.01);

    // Hard Chromatic Vou = 26 moria = 433.33 cents (wider augmented second!)
    const hardVou = degreeToMoria(2, 'hardChromatic');
    expect(hardVou).toBe(26);
    expect(degreeToHz(2, 'hardChromatic', base)).toBeGreaterThan(degreeToHz(2, 'diatonic', base));
  });

  it('computes authentic Georgian pure fifth (~701.955 cents)', () => {
    const base = 196;
    const fifthHz = degreeToHz(4, 'georgianJust', base);
    const cents = 1200 * Math.log2(fifthHz / base);
    expect(Math.abs(cents - 701.955)).toBeLessThan(0.2);
  });

  it('handles negative/upper octaves and semitone transposition', () => {
    const base = 130.81;
    expect(degreeToMoria(-7, 'diatonic')).toBe(-72);
    expect(degreeToMoria(7, 'diatonic')).toBe(72);
    expect(moriaToHz(72, base)).toBeCloseTo(base * 2, 4);
    expect(moriaToHz(0, base, 12)).toBeCloseTo(base * 2, 4);
  });

  it('rates pitch errors accurately in cents and moria', () => {
    const target = 220;
    const locked = pitchError(target * Math.pow(2, 5 / 1200), target);
    expect(locked.direction).toBe('locked');
    expect(locked.rating).toBe('perfect');

    const sharp = pitchError(target * Math.pow(2, 35 / 1200), target);
    expect(sharp.direction).toBe('sharp');
    expect(sharp.rating).toBe('close');

    const flat = pitchError(target * Math.pow(2, -70 / 1200), target);
    expect(flat.direction).toBe('flat');
    expect(flat.rating).toBe('off');
  });
});
