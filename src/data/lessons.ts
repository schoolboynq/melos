import type { ByzantineNeume } from '../types/chant';

export interface NeumeLesson {
  symbol: ByzantineNeume;
  nameEn: string;
  greekName: string;
  stepDelta: string;
  exampleDegrees: number[];
  description: string;
}

export const NEUME_LESSONS: NeumeLesson[] = [
  {
    symbol: 'ison',
    nameEn: 'Ison',
    greekName: 'Ἴσον',
    stepDelta: '0 steps (repeat)',
    exampleDegrees: [1, 1, 1],
    description: 'Repeats the exact pitch of the preceding note — the most common sign in Byzantine chant.'
  },
  {
    symbol: 'oligon',
    nameEn: 'Oligon',
    greekName: 'Ὀλίγον',
    stepDelta: '+1 step up',
    exampleDegrees: [1, 2, 3],
    description: 'Ascends one diatonic, chromatic, or enharmonic step with even vocal weight.'
  },
  {
    symbol: 'petaste',
    nameEn: 'Petaste',
    greekName: 'Πεταστή',
    stepDelta: '+1 step (accented)',
    exampleDegrees: [1, 2, 1],
    description: 'Ascends one step with a subtle, expressive upward flutter/lift (usually followed by a descent).'
  },
  {
    symbol: 'oligon_kentema',
    nameEn: 'Oligon + Kentema',
    greekName: 'Ὀλίγον μετὰ Κεντήματος',
    stepDelta: '+2 steps (third up)',
    exampleDegrees: [1, 3],
    description: 'Leaps upward two scale degrees (a melodic third).'
  },
  {
    symbol: 'hypsili',
    nameEn: 'Hypsili',
    greekName: 'Ὑψηλή',
    stepDelta: '+4 steps (fifth up)',
    exampleDegrees: [0, 4],
    description: 'Bold upward leap of four scale degrees — frequently opens triumphant festal phrases.'
  },
  {
    symbol: 'apostrophos',
    nameEn: 'Apostrophos',
    greekName: 'Ἀπόστροφος',
    stepDelta: '−1 step down',
    exampleDegrees: [4, 3, 2],
    description: 'Descends smoothly by one scale step.'
  },
  {
    symbol: 'elaphron',
    nameEn: 'Elaphron',
    greekName: 'Ἐλαφρόν',
    stepDelta: '−2 steps (third down)',
    exampleDegrees: [4, 2],
    description: 'Light downward skip of two scale degrees (a melodic third).'
  },
  {
    symbol: 'chamele',
    nameEn: 'Chamele',
    greekName: 'Χαμηλή',
    stepDelta: '−4 steps (fifth down)',
    exampleDegrees: [4, 0],
    description: 'Deep, grounded downward leap returning cleanly toward the tonic Ison.'
  }
];

export interface EarQuizQuestion {
  id: string;
  tone: number;
  prompt: string;
  hint: string;
}

export const EAR_QUIZ_POOL: EarQuizQuestion[] = [
  { id: 'eq1', tone: 1, prompt: 'Listen to the apechema and cadence. Which Mode is this?', hint: 'Diatonic on Pa, strong fourth up to Di.' },
  { id: 'eq2', tone: 2, prompt: 'Identify the softly chromatic Mode resting on Di.', hint: 'Soft Chromatic (8–14–8 moria).' },
  { id: 'eq3', tone: 3, prompt: 'Bright and joyful major-like cadence — which Tone?', hint: 'Enharmonic / bright Ga center.' },
  { id: 'eq4', tone: 4, prompt: 'Balanced festal cadence — identify this Mode.', hint: 'Legetos on Vou or Hagia on Di.' },
  { id: 'eq5', tone: 5, prompt: 'Warm Paschal cadence — which Tone?', hint: 'Plagal 1st (like Christ is Risen).' },
  { id: 'eq6', tone: 6, prompt: 'Penitential wide augmented second — which Mode?', hint: 'Hard Chromatic (6–20–4 moria).' },
  { id: 'eq7', tone: 7, prompt: 'Deep, majestic low-register cadence — which Tone?', hint: 'Grave / Varys mode.' },
  { id: 'eq8', tone: 8, prompt: 'Serene, luminous cadence anchored on Ni — which Mode?', hint: 'Plagal 4th (like Axion Estin).' }
];
