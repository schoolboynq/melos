import type {
  PitchComparison,
  ScaleGenus,
  TraditionFamily,
  TuningSystem,
  VoiceRangeId
} from '../types/chant';

/** 1881 Patriarchal Commission: 72 moria per octave (1 morion = 16.6667 cents). */
export const MORIA_PER_OCTAVE = 72;
export const CENTS_PER_MORION = 1200 / MORIA_PER_OCTAVE;

export interface NoteNameInfo {
  degree: number; // 0..6
  byzantine: string;
  byzantineGreek: string;
  solfege: string;
  western: string;
}

export const PITCH_CLASSES: NoteNameInfo[] = [
  { degree: 0, byzantine: 'Ni', byzantineGreek: 'Νη', solfege: 'Do', western: 'C' },
  { degree: 1, byzantine: 'Pa', byzantineGreek: 'Πα', solfege: 'Re', western: 'D' },
  { degree: 2, byzantine: 'Vou', byzantineGreek: 'Βου', solfege: 'Mi', western: 'E' },
  { degree: 3, byzantine: 'Ga', byzantineGreek: 'Γα', solfege: 'Fa', western: 'F' },
  { degree: 4, byzantine: 'Di', byzantineGreek: 'Δι', solfege: 'Sol', western: 'G' },
  { degree: 5, byzantine: 'Ke', byzantineGreek: 'Κε', solfege: 'La', western: 'A' },
  { degree: 6, byzantine: 'Zo', byzantineGreek: 'Ζω', solfege: 'Ti', western: 'B' }
];

/**
 * Cumulative moria positions for degrees [Ni, Pa, Vou, Ga, Di, Ke, Zo, Ni'].
 * - Diatonic (1881): 12 - 10 - 8 - 12 - 12 - 10 - 8 = 72
 * - Soft Chromatic (2nd / Plagal 2nd): 8 - 14 - 8 - 12 - 8 - 14 - 8 = 72
 * - Hard Chromatic (Plagal 2nd hard): 6 - 20 - 4 - 12 - 6 - 20 - 4 = 72
 * - Enharmonic (3rd / Grave): 12 - 12 - 6 - 12 - 12 - 12 - 6 = 72
 * - Equal 12-TET (Slavic): 12 - 12 - 6 - 12 - 12 - 12 - 6 = 72 (6 moria / semitone)
 * - Georgian Just (Pure 5th = 701.955¢ ≈ 42.117 moria + neutral 2nd/3rd/6th/7th)
 */
export const SCALE_MORIA: Record<ScaleGenus, readonly number[]> = {
  diatonic: [0, 12, 22, 30, 42, 54, 64, 72],
  softChromatic: [0, 8, 22, 30, 42, 50, 64, 72],
  hardChromatic: [0, 6, 26, 30, 42, 48, 68, 72],
  enharmonic: [0, 12, 24, 30, 42, 54, 66, 72],
  equal12: [0, 12, 24, 30, 42, 54, 66, 72],
  georgianJust: [0, 11.4, 21.6, 30.0, 42.117, 53.5, 63.6, 72.0]
};

export interface VoicePreset {
  id: VoiceRangeId;
  label: string;
  baseNiHz: number;
  noteLabel: string;
}

export const VOICE_PRESETS: VoicePreset[] = [
  { id: 'bass', label: 'Bass', baseNiHz: 98.0, noteLabel: 'G2' },
  { id: 'baritone', label: 'Baritone', baseNiHz: 116.54, noteLabel: 'Bb2' },
  { id: 'tenor', label: 'Tenor', baseNiHz: 130.81, noteLabel: 'C3' },
  { id: 'alto', label: 'Alto', baseNiHz: 196.0, noteLabel: 'G3' },
  { id: 'soprano', label: 'Soprano', baseNiHz: 261.63, noteLabel: 'C4' }
];

export const VOICE_PRESET_MAP: Record<VoiceRangeId, VoicePreset> = Object.fromEntries(
  VOICE_PRESETS.map((v) => [v.id, v])
) as Record<VoiceRangeId, VoicePreset>;

export interface ModeInfo {
  tone: number; // 1..8
  nameEn: string;
  greekName: string;
  greekTranslit: string;
  russianName: string;
  arabicName: string;
  romanianName: string;
  serbianName: string;
  bulgarianName: string;
  georgianName: string;
  ukrainianName: string;
  genus: ScaleGenus;
  baseDegree: number; // 0=Ni, 1=Pa, 2=Vou, 3=Ga, 4=Di
  dominantDegrees: number[];
  apechemaSyllables: string;
  apechemaDegrees: number[];
  character: string;
  russianKeyHint: string;
}

export const EIGHT_MODES: ModeInfo[] = [
  {
    tone: 1,
    nameEn: 'First Mode (Tone 1)',
    greekName: 'Ἦχος Αʹ (Πρῶτος)',
    greekTranslit: 'Echos Protos',
    russianName: 'Глас 1-й (Обиход)',
    arabicName: 'اللحن الأول',
    romanianName: 'Glasul 1',
    serbianName: 'Глас 1',
    bulgarianName: 'Глас 1 (Първи)',
    georgianName: 'ხმა I (პირველი)',
    ukrainianName: 'Глас 1',
    genus: 'diatonic',
    baseDegree: 1, // Pa
    dominantDegrees: [1, 4, 5],
    apechemaSyllables: 'A-na-ne-es',
    apechemaDegrees: [1, 2, 3, 4, 1],
    character: 'Noble, solemn, and foundational — centered on Pa with a strong upper fourth on Di.',
    russianKeyHint: 'F Major / D minor recitation feel'
  },
  {
    tone: 2,
    nameEn: 'Second Mode (Tone 2)',
    greekName: 'Ἦχος Βʹ (Δεύτερος)',
    greekTranslit: 'Echos Devteros',
    russianName: 'Глас 2-й (Обиход)',
    arabicName: 'اللحن الثاني',
    romanianName: 'Glasul 2',
    serbianName: 'Глас 2',
    bulgarianName: 'Глас 2 (Втори)',
    georgianName: 'ხმა II (მეორე)',
    ukrainianName: 'Глас 2',
    genus: 'softChromatic',
    baseDegree: 4, // Di
    dominantDegrees: [4, 2, 6],
    apechemaSyllables: 'Ne-a-nes',
    apechemaDegrees: [4, 5, 4, 2, 4],
    character: 'Luminous, tender, and gently chromatic — resting on Di with soft chromatic pulls.',
    russianKeyHint: 'Bright F Major / G minor turn'
  },
  {
    tone: 3,
    nameEn: 'Third Mode (Tone 3)',
    greekName: 'Ἦχος Γʹ (Τρίτος)',
    greekTranslit: 'Echos Tritos',
    russianName: 'Глас 3-й (Обиход)',
    arabicName: 'اللحن الثالث',
    romanianName: 'Glasul 3',
    serbianName: 'Глас 3',
    bulgarianName: 'Глас 3 (Трети)',
    georgianName: 'ხმა III (მესამე)',
    ukrainianName: 'Глас 3',
    genus: 'enharmonic',
    baseDegree: 3, // Ga
    dominantDegrees: [3, 5, 0],
    apechemaSyllables: 'Na-na',
    apechemaDegrees: [3, 4, 5, 3],
    character: 'Joyful, radiant, and direct — rooted on Ga with bright major-like phrasing.',
    russianKeyHint: 'Bright Bb / C Major heroic feel'
  },
  {
    tone: 4,
    nameEn: 'Fourth Mode (Tone 4)',
    greekName: 'Ἦχος Δʹ (Τέταρτος)',
    greekTranslit: 'Echos Tetartos',
    russianName: 'Глас 4-й (Обиход)',
    arabicName: 'اللحن الرابع',
    romanianName: 'Glasul 4',
    serbianName: 'Глас 4',
    bulgarianName: 'Глас 4 (Четвърти)',
    georgianName: 'ხმა IV (მეოთხე)',
    ukrainianName: 'Глас 4',
    genus: 'diatonic',
    baseDegree: 2, // Vou (Legetos) / Di (Hagia)
    dominantDegrees: [2, 4, 0],
    apechemaSyllables: 'A-gi-a / Le-ge-tos',
    apechemaDegrees: [2, 3, 4, 2],
    character: 'Festal and balanced — Diatonic Hagia on Di and graceful Legetos on Vou.',
    russianKeyHint: 'Balanced G Major / F Major chant'
  },
  {
    tone: 5,
    nameEn: 'Plagal 1st (Tone 5)',
    greekName: 'Ἦχος Πλ. Αʹ',
    greekTranslit: 'Echos Plagios tou Protou',
    russianName: 'Глас 5-й (Обиход)',
    arabicName: 'اللحن الخامس (الأول بالذيل)',
    romanianName: 'Glasul 5',
    serbianName: 'Глас 5',
    bulgarianName: 'Глас 5',
    georgianName: 'ხმა V (მეხუთე)',
    ukrainianName: 'Глас 5',
    genus: 'diatonic',
    baseDegree: 1, // Pa (Heirmologic on Ke)
    dominantDegrees: [1, 4, 5],
    apechemaSyllables: 'A-a-ne-a-nes',
    apechemaDegrees: [1, 2, 1, -2, 1],
    character: 'Warm, Paschal, and expansive — the voice of Christ is Risen and Sunday joy.',
    russianKeyHint: 'Warm D minor / G Major lift'
  },
  {
    tone: 6,
    nameEn: 'Plagal 2nd (Tone 6)',
    greekName: 'Ἦχος Πλ. Βʹ',
    greekTranslit: 'Echos Plagios tou Devterou',
    russianName: 'Глас 6-й (Обиход)',
    arabicName: 'اللحن السادس (الثاني بالذيل)',
    romanianName: 'Glasul 6',
    serbianName: 'Глас 6',
    bulgarianName: 'Глас 6',
    georgianName: 'ხმა VI (მეექვსე)',
    ukrainianName: 'Глас 6',
    genus: 'hardChromatic',
    baseDegree: 1, // Pa
    dominantDegrees: [1, 4, 2],
    apechemaSyllables: 'Ne-e-a-nes',
    apechemaDegrees: [1, 2, 3, 2, 1],
    character: 'Penitential, deep, and contemplative — hard chromatic augmented-second interval on Vou-Ga.',
    russianKeyHint: 'Solemn minor / Phrygian lament'
  },
  {
    tone: 7,
    nameEn: 'Grave Mode (Tone 7)',
    greekName: 'Ἦχος Βαρύς',
    greekTranslit: 'Echos Varys',
    russianName: 'Глас 7-й (Обиход)',
    arabicName: 'اللحن السابع (الثقيل)',
    romanianName: 'Glasul 7',
    serbianName: 'Глас 7',
    bulgarianName: 'Глас 7 (Варис)',
    georgianName: 'ხმა VII (მეშვიდე)',
    ukrainianName: 'Глас 7',
    genus: 'enharmonic',
    baseDegree: 3, // Zo low / Ga diatonic
    dominantDegrees: [3, 0, -1],
    apechemaSyllables: 'A-a-nes',
    apechemaDegrees: [3, 2, 1, 0, -1],
    character: 'Deep, grounded, and majestic — resting solidly on low Zo or Ga.',
    russianKeyHint: 'Broad low-register recitation'
  },
  {
    tone: 8,
    nameEn: 'Plagal 4th (Tone 8)',
    greekName: 'Ἦχος Πλ. Δʹ',
    greekTranslit: 'Echos Plagios tou Tetartou',
    russianName: 'Глас 8-й (Обиход)',
    arabicName: 'اللحن الثامن (الرابع بالذيل)',
    romanianName: 'Glasul 8',
    serbianName: 'Глас 8',
    bulgarianName: 'Глас 8',
    georgianName: 'ხმა VIII (მერვე)',
    ukrainianName: 'Глас 8',
    genus: 'diatonic',
    baseDegree: 0, // Ni
    dominantDegrees: [0, 3, 4],
    apechemaSyllables: 'Ne-a-gi-e',
    apechemaDegrees: [0, 2, 3, 4, 0],
    character: 'Serene, triumphant, and luminous — anchored solidly on Ni (the foundational C axis).',
    russianKeyHint: 'Open C / F Major serenity'
  }
];

export function getModeInfo(tone: number): ModeInfo {
  const idx = Math.max(1, Math.min(8, Math.round(tone))) - 1;
  return EIGHT_MODES[idx];
}

export function resolveGenusForTuning(modeGenus: ScaleGenus, tuningSystem: TuningSystem): ScaleGenus {
  if (tuningSystem === 'equal12') return 'equal12';
  if (tuningSystem === 'georgianJust') return 'georgianJust';
  return modeGenus;
}

/**
 * Convert a scale degree (can be negative, e.g., -2 for low Ke, or >= 7 for upper octave)
 * to exact cumulative moria relative to Ni = 0.
 */
export function degreeToMoria(degree: number, genus: ScaleGenus): number {
  const scale = SCALE_MORIA[genus];
  const octave = Math.floor(degree / 7);
  const mod = ((degree % 7) + 7) % 7;
  return octave * MORIA_PER_OCTAVE + scale[mod];
}

/** Convert moria relative to base Ni into frequency (Hz). */
export function moriaToHz(moria: number, baseNiHz: number, transposeSemitones = 0): number {
  const totalCents = moria * CENTS_PER_MORION + transposeSemitones * 100;
  return baseNiHz * Math.pow(2, totalCents / 1200);
}

/** Convert a scale degree directly to frequency (Hz). */
export function degreeToHz(
  degree: number,
  genus: ScaleGenus,
  baseNiHz: number,
  transposeSemitones = 0,
  explicitMoria?: number
): number {
  const m = explicitMoria !== undefined ? explicitMoria : degreeToMoria(degree, genus);
  return moriaToHz(m, baseNiHz, transposeSemitones);
}

/** Return moria offset of a frequency relative to base Ni (with optional transpose). */
export function hzToMoriaOffset(hz: number, baseNiHz: number, transposeSemitones = 0): number {
  const ref = baseNiHz * Math.pow(2, transposeSemitones / 12);
  if (hz <= 0 || ref <= 0) return 0;
  const cents = 1200 * Math.log2(hz / ref);
  return cents / CENTS_PER_MORION;
}

/** Human-readable note label for a scale degree in the active tradition family. */
export function formatDegreeLabel(degree: number, family: TraditionFamily, useGreekScript = false): string {
  const mod = ((degree % 7) + 7) % 7;
  const info = PITCH_CLASSES[mod];
  const octave = Math.floor(degree / 7);
  const prime = octave > 0 ? "'".repeat(octave) : octave < 0 ? ','.repeat(-octave) : '';
  if (family === 'byzantine') {
    return (useGreekScript ? info.byzantineGreek : info.byzantine) + prime;
  }
  return info.solfege + prime;
}

/** Find the closest scale degree and moria error for a detected frequency. */
export function findNearestDegree(
  hz: number,
  genus: ScaleGenus,
  baseNiHz: number,
  transposeSemitones = 0
): { degree: number; targetHz: number; moriaOffset: number; cents: number; moria: number } {
  const moriaOffset = hzToMoriaOffset(hz, baseNiHz, transposeSemitones);
  const approxOctave = Math.floor(moriaOffset / MORIA_PER_OCTAVE);
  let bestDegree = approxOctave * 7;
  let bestDiff = Infinity;
  for (let d = approxOctave * 7 - 2; d <= approxOctave * 7 + 8; d++) {
    const dm = degreeToMoria(d, genus);
    const diff = moriaOffset - dm;
    if (Math.abs(diff) < Math.abs(bestDiff)) {
      bestDiff = diff;
      bestDegree = d;
    }
  }
  const targetHz = degreeToHz(bestDegree, genus, baseNiHz, transposeSemitones);
  return {
    degree: bestDegree,
    targetHz,
    moriaOffset,
    moria: bestDiff,
    cents: bestDiff * CENTS_PER_MORION
  };
}

/** Compare a detected vocal frequency to a target frequency. */
export function pitchError(detectedHz: number, targetHz: number): PitchComparison {
  if (detectedHz <= 0 || targetHz <= 0) {
    return { cents: 0, moria: 0, absCents: 999, direction: 'flat', rating: 'off' };
  }
  const cents = 1200 * Math.log2(detectedHz / targetHz);
  const moria = cents / CENTS_PER_MORION;
  const absCents = Math.abs(cents);
  let rating: PitchComparison['rating'] = 'off';
  if (absCents <= 16) rating = 'perfect';
  else if (absCents <= 30) rating = 'good';
  else if (absCents <= 50) rating = 'close';

  const direction: PitchComparison['direction'] =
    absCents <= 14 ? 'locked' : cents > 0 ? 'sharp' : 'flat';

  return { cents, moria, absCents, direction, rating };
}

/** Build the 8-note scale list (Ni..Ni') with labels and exact moria offsets for the Ison Pad. */
export function getScaleDegreesList(genus: ScaleGenus, family: TraditionFamily): Array<{
  degree: number;
  label: string;
  greekLabel: string;
  moria: number;
  cents: number;
}> {
  const out = [];
  for (let d = 0; d <= 7; d++) {
    const m = degreeToMoria(d, genus);
    const info = PITCH_CLASSES[d % 7];
    out.push({
      degree: d,
      label: formatDegreeLabel(d, family, false),
      greekLabel: info.byzantineGreek + (d === 7 ? "'" : ''),
      moria: m,
      cents: m * CENTS_PER_MORION
    });
  }
  return out;
}
