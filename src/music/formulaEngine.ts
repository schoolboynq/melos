import { formatDegreeLabel, getModeInfo, resolveGenusForTuning } from '../audio/byzantineScales';
import { TRADITION_MAP } from '../data/traditions';
import type {
  ByzantineNeume,
  ChantGenre,
  ChantNote,
  ChantScore,
  CorpusEntry,
  HarmonyNote,
  IsonSpan,
  ScaleGenus,
  TraditionId,
  TraditionSetting
} from '../types/chant';

/** Authentic recitation + cadence templates for all 8 Tones relative to mode baseDegree. */
interface ToneFormulaTemplate {
  recitingOffset: number;
  intonationOffsets: number[];
  riseOffsets: number[];
  medialCadence: number[];
  finalCadence: number[];
  isonAltOffset: number; // shifting ison degree offset (0 = main, -2 / +2 = moving ison)
}

const BYZANTINE_FORMULAS: Record<number, ToneFormulaTemplate> = {
  1: { recitingOffset: 3, intonationOffsets: [0, 1, 2, 3], riseOffsets: [3, 4, 3, 2], medialCadence: [2, 1, 0], finalCadence: [2, 1, 0, 0], isonAltOffset: 3 },
  2: { recitingOffset: 0, intonationOffsets: [-1, 0, 1, 0], riseOffsets: [0, 1, 2, 1], medialCadence: [1, 0, -1, 0], finalCadence: [1, 0, -1, 0], isonAltOffset: -2 },
  3: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 2, 1], medialCadence: [1, 0, 0], finalCadence: [1, 0, -1, 0], isonAltOffset: 2 },
  4: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 4, 2], medialCadence: [2, 1, 0], finalCadence: [1, 0, -1, 0], isonAltOffset: 2 },
  5: { recitingOffset: 3, intonationOffsets: [0, 1, 2, 3], riseOffsets: [3, 4, 5, 3], medialCadence: [2, 1, 0], finalCadence: [2, 1, 0, 0], isonAltOffset: 3 },
  6: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 2, 1], medialCadence: [2, 1, 0], finalCadence: [1, 0, 0], isonAltOffset: 2 },
  7: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 2, 1], medialCadence: [1, 0, -1, 0], finalCadence: [0, -1, -2, 0], isonAltOffset: -3 },
  8: { recitingOffset: 4, intonationOffsets: [0, 2, 3, 4], riseOffsets: [4, 5, 4, 3], medialCadence: [3, 2, 1, 0], finalCadence: [2, 1, 0, 0], isonAltOffset: 4 }
};

const SLAVIC_FORMULAS: Record<number, ToneFormulaTemplate> = {
  1: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 2], medialCadence: [2, 1, 0], finalCadence: [1, 0, 0], isonAltOffset: -3 },
  2: { recitingOffset: 2, intonationOffsets: [0, 2, 2], riseOffsets: [2, 3, 2], medialCadence: [1, 2, 1], finalCadence: [1, 0, 0], isonAltOffset: -2 },
  3: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 4, 2], medialCadence: [2, 1, 0], finalCadence: [1, 0, -1, 0], isonAltOffset: 2 },
  4: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 2, 1], medialCadence: [1, 2, 0], finalCadence: [1, 0, 0], isonAltOffset: -3 },
  5: { recitingOffset: 3, intonationOffsets: [0, 2, 3], riseOffsets: [3, 4, 3, 2], medialCadence: [2, 1, 0], finalCadence: [2, 1, 0, 0], isonAltOffset: 2 },
  6: { recitingOffset: 2, intonationOffsets: [0, 1, 2], riseOffsets: [2, 3, 1], medialCadence: [1, 0, -1], finalCadence: [1, 0, 0], isonAltOffset: -3 },
  7: { recitingOffset: 1, intonationOffsets: [0, 1, 1], riseOffsets: [1, 2, 1, 0], medialCadence: [1, 0, 0], finalCadence: [0, -1, 0], isonAltOffset: -2 },
  8: { recitingOffset: 2, intonationOffsets: [0, 2, 2], riseOffsets: [2, 3, 4, 2], medialCadence: [2, 1, 0], finalCadence: [1, 0, 0], isonAltOffset: -3 }
};

export function inferNeumeFromDelta(delta: number, isAccent = false): ByzantineNeume {
  if (isAccent && delta === 0) return 'klasma';
  if (delta === 0) return 'ison';
  if (delta === 1) return isAccent ? 'petaste' : 'oligon';
  if (delta === 2) return 'oligon_kentema';
  if (delta >= 3) return 'hypsili';
  if (delta === -1) return 'apostrophos';
  if (delta === -2) return 'elaphron';
  return 'chamele';
}

export function attachNeumes(notes: ChantNote[]): ChantNote[] {
  return notes.map((n, i) => {
    if (n.neume) return n;
    const prev = i > 0 ? notes[i - 1].degree : n.degree;
    const delta = n.degree - prev;
    return { ...n, neume: inferNeumeFromDelta(delta, !!n.accent) };
  });
}

function splitIntoChantSyllables(text: string, maxUnits = 28): Array<{ text: string; phraseIndex: number; phraseEnd: boolean }> {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [{ text: 'Amen', phraseIndex: 0, phraseEnd: true }];
  // Split into natural poetic phrases on punctuation first
  const rawPhrases = cleaned
    .split(/(?<=[,;:.!?·;])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const units: Array<{ text: string; phraseIndex: number; phraseEnd: boolean }> = [];
  let phraseIndex = 0;

  for (const phrase of rawPhrases) {
    const words = phrase.split(' ').filter(Boolean);
    if (words.length === 0) continue;
    // Chunk long phrases into readable sung groups of ~1–2 words
    for (let i = 0; i < words.length; i++) {
      if (units.length >= maxUnits) break;
      const isEnd = i === words.length - 1;
      units.push({ text: words[i], phraseIndex, phraseEnd: isEnd });
    }
    phraseIndex++;
    if (units.length >= maxUnits) break;
  }

  if (units.length > 0) units[units.length - 1].phraseEnd = true;
  return units;
}

/**
 * Generate a musically authentic Formula Setting for ANY liturgical hymn across ANY of the 8 traditions.
 * Supports Byzantine/Antiochian/Romanian/Bulgarian 72-moria, Slavic 12-TET (Russian/Serbian/Ukrainian),
 * and Georgian 3-voice Kartuli Galoba (Mtkmeli top + Modzakhili middle + Bani bass).
 */
export function buildFormulaSetting(
  text: string,
  toneInput: number | null | undefined,
  genre: ChantGenre,
  traditionId: TraditionId
): TraditionSetting {
  const tone = toneInput && toneInput >= 1 && toneInput <= 8 ? toneInput : 1;
  const meta = TRADITION_MAP[traditionId];
  const mode = getModeInfo(tone);
  const genus: ScaleGenus = resolveGenusForTuning(mode.genus, meta.tuningSystem);

  const tpl =
    meta.family === 'byzantine'
      ? BYZANTINE_FORMULAS[tone]
      : meta.family === 'slavic'
        ? SLAVIC_FORMULAS[tone]
        : BYZANTINE_FORMULAS[tone];

  // Small authentic regional inflection tweaks so each tradition feels musically distinct
  const baseDegree =
    traditionId === 'russian-obikhod'
      ? 0
      : traditionId === 'ukrainian-kyivan'
        ? mode.tone % 2 === 0 ? 0 : 1
        : traditionId === 'serbian-karlovci'
          ? 1
          : traditionId === 'georgian-galoba'
            ? 0
            : mode.baseDegree;

  const bpm =
    genre === 'kontakion' || genre === 'sticheron'
      ? 92
      : genre === 'psalm'
        ? 104
        : traditionId === 'georgian-galoba'
          ? 84
          : 98;

  const tokens = splitIntoChantSyllables(text, 28);
  const notes: ChantNote[] = [];

  // Group tokens by phrase
  const phraseGroups = new Map<number, typeof tokens>();
  for (const tok of tokens) {
    const arr = phraseGroups.get(tok.phraseIndex) ?? [];
    arr.push(tok);
    phraseGroups.set(tok.phraseIndex, arr);
  }
  const phrases = [...phraseGroups.entries()].sort((a, b) => a[0] - b[0]);

  phrases.forEach(([, group], pPos) => {
    const isFirst = pPos === 0;
    const isLast = pPos === phrases.length - 1;
    const mLen = group.length;
    const pattern: number[] = [];

    for (let i = 0; i < mLen; i++) {
      if (isFirst && i < tpl.intonationOffsets.length) {
        pattern.push(tpl.intonationOffsets[i]);
      } else if (isLast && i >= mLen - tpl.finalCadence.length) {
        const ci = i - (mLen - tpl.finalCadence.length);
        pattern.push(tpl.finalCadence[Math.max(0, ci)]);
      } else if (!isLast && i >= mLen - tpl.medialCadence.length && mLen >= 3) {
        const ci = i - (mLen - tpl.medialCadence.length);
        pattern.push(tpl.medialCadence[Math.max(0, ci)]);
      } else if (i % 4 === 2 && mLen > 4) {
        pattern.push(tpl.riseOffsets[i % tpl.riseOffsets.length]);
      } else {
        pattern.push(tpl.recitingOffset);
      }
    }

    group.forEach((tok, i) => {
      const deg = baseDegree + pattern[i];
      const beats = tok.phraseEnd ? (isLast && i === mLen - 1 ? 3 : 2) : 1;
      notes.push({
        degree: deg,
        beats,
        syllable: tok.text,
        phraseIndex: pPos,
        accent: tok.phraseEnd
      });
    });
  });

  const withNeumes = attachNeumes(notes);
  const totalBeats = withNeumes.reduce((acc, n) => acc + n.beats, 0);

  // Build shifting Ison / Bass spans aligned with phrase contours
  const ison: IsonSpan[] = [];
  if (totalBeats > 0) {
    let beatCursor = 0;
    for (let pPos = 0; pPos < phrases.length; pPos++) {
      const pNotes = withNeumes.filter((n) => n.phraseIndex === pPos);
      const pBeats = pNotes.reduce((a, n) => a + n.beats, 0);
      const shiftHere =
        pPos > 0 && pPos % 2 === 1 && pBeats >= 3 && (genre !== 'psalm' || traditionId === 'georgian-galoba');
      const deg = shiftHere ? baseDegree + tpl.isonAltOffset : baseDegree;
      const safeDeg = Math.max(-3, Math.min(5, deg));
      ison.push({
        startBeat: beatCursor,
        durationBeats: pBeats,
        degree: safeDeg,
        label:
          traditionId === 'georgian-galoba'
            ? `Bani ${formatDegreeLabel(safeDeg, 'caucasian')}`
            : formatDegreeLabel(safeDeg, meta.family)
      });
      beatCursor += pBeats;
    }
  }

  // Authentic Georgian 3-voice middle harmony (Modzakhili) moving in parallel thirds/fourths above bass
  let middleVoice: HarmonyNote[] | undefined;
  if (meta.hasMiddleVoice) {
    let beatCursor = 0;
    middleVoice = withNeumes.map((n) => {
      const startBeat = beatCursor;
      beatCursor += n.beats;
      return {
        startBeat,
        durationBeats: n.beats,
        degree: Math.max(baseDegree, n.degree - 2)
      };
    });
  }

  const styleLabels: Record<TraditionId, string> = {
    'byzantine-greek': `Byzantine Echos ${tone} Formula`,
    'russian-obikhod': `Russian Obikhod Glas ${tone} Formula`,
    'antiochian-arabic': `Antiochian Lahn ${tone} Formula`,
    'romanian-psaltica': `Romanian Psaltică Glas ${tone} Formula`,
    'serbian-karlovci': `Serbian Karlovci Glas ${tone} Formula`,
    'bulgarian-eastern': `Bulgarian Zografou Glas ${tone} Formula`,
    'georgian-galoba': `Georgian Galoba Khma ${tone} (3-Voice)`,
    'ukrainian-kyivan': `Ukrainian Kyivan Hlas ${tone} Formula`
  };

  return {
    tuningSystem: meta.tuningSystem,
    genus,
    bpm,
    tone,
    baseDegree,
    notes: withNeumes,
    ison,
    middleVoice,
    styleLabel: styleLabels[traditionId],
    settingType: 'formula'
  };
}

/** Resolve the active TraditionSetting for a ChantScore (uses hand-scored setting if present, else formula). */
export function resolveChantSetting(
  chant: ChantScore,
  traditionId: TraditionId,
  displayText?: string
): TraditionSetting {
  const exact = chant.settings[traditionId];
  if (exact) return exact;

  // For Byzantine-family traditions, adapt the Greek hand-scored Byzantine melody directly if present!
  const meta = TRADITION_MAP[traditionId];
  const byzFallback = chant.settings['byzantine-greek'];
  if (meta.family === 'byzantine' && byzFallback) {
    return {
      ...byzFallback,
      styleLabel: `${meta.shortName} · ${byzFallback.styleLabel}`,
      tuningSystem: meta.tuningSystem
    };
  }
  const slavicFallback = chant.settings['russian-obikhod'];
  if (meta.family === 'slavic' && slavicFallback && traditionId !== 'georgian-galoba') {
    return {
      ...slavicFallback,
      styleLabel: `${meta.shortName} · ${slavicFallback.styleLabel}`,
      tuningSystem: meta.tuningSystem
    };
  }

  // Otherwise generate a genuine tradition-specific formula (e.g., Georgian 3-voice Galoba!)
  return buildFormulaSetting(displayText || chant.text.en, chant.tone, chant.genre, traditionId);
}

/** Convert an official compiled AGES CorpusEntry into a playable ChantScore. */
export function corpusEntryToChantScore(entry: CorpusEntry): ChantScore {
  return {
    id: `corpus:${entry.id}`,
    title: {
      en: entry.title,
      el: entry.gr ? { script: entry.gr.split(/\s+/).slice(0, 4).join(' '), translit: entry.grTranslit.split(/\s+/).slice(0, 4).join(' ') } : undefined,
      ...Object.fromEntries(
        Object.entries(entry.langs ?? {}).map(([k, v]) => [k, v ? { ...v, script: v.script.split(/\s+/).slice(0, 4).join(' ') } : undefined])
      )
    },
    book: entry.book,
    section: entry.section,
    genre: entry.genre,
    tone: entry.tone ?? 1,
    settingType: 'formula',
    text: {
      en: entry.en,
      el: entry.gr ? { script: entry.gr, translit: entry.grTranslit } : undefined,
      ...(entry.langs ?? {})
    },
    featuredTerms: [],
    settings: {},
    source: `Official Corpus · ${entry.source}`,
    melodyRef: entry.melodyRef
  };
}
