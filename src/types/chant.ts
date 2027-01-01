export type TraditionId =
  | 'byzantine-greek'
  | 'russian-obikhod'
  | 'antiochian-arabic'
  | 'romanian-psaltica'
  | 'serbian-karlovci'
  | 'bulgarian-eastern'
  | 'georgian-galoba'
  | 'ukrainian-kyivan';

export type LanguageId = 'el' | 'ru' | 'ar' | 'ro' | 'sr' | 'bg' | 'ka' | 'uk';

export type TraditionFamily = 'byzantine' | 'slavic' | 'caucasian';

export type TuningSystem = 'moria72' | 'equal12' | 'georgianJust';

export type ScaleGenus =
  | 'diatonic'
  | 'softChromatic'
  | 'hardChromatic'
  | 'enharmonic'
  | 'equal12'
  | 'georgianJust';

export type PracticeRole = 'melos' | 'ison' | 'listen';

export type VoiceRangeId = 'bass' | 'baritone' | 'tenor' | 'alto' | 'soprano';

export type TimbreId = 'choir' | 'organ' | 'sine';

export type ThemeId = 'parchment' | 'light' | 'dark';

export type CalendarMode = 'new' | 'old';

export type NotationLayer = 'ribbon' | 'neumes' | 'staff';

export type BookId =
  | 'horologion'
  | 'octoechos'
  | 'menaion'
  | 'triodion'
  | 'pentecostarion'
  | 'hieratikon'
  | 'psalter'
  | 'euchologion'
  | 'heirmologion'
  | 'anastasimatarion'
  | 'eothina'
  | 'chantbooks';

export type ChantGenre =
  | 'apolytikion'
  | 'kontakion'
  | 'sticheron'
  | 'heirmos'
  | 'troparion'
  | 'litany'
  | 'psalm'
  | 'hymn'
  | 'katavasia';

export interface LocalizedText {
  script: string;
  translit?: string;
  rtl?: boolean;
}

export interface MultilingualText {
  en: string;
  el?: LocalizedText;
  ru?: LocalizedText;
  ar?: LocalizedText;
  ro?: LocalizedText;
  sr?: LocalizedText;
  bg?: LocalizedText;
  ka?: LocalizedText;
  uk?: LocalizedText;
}

export type ByzantineNeume =
  | 'ison'
  | 'oligon'
  | 'petaste'
  | 'kentema'
  | 'oligon_kentema'
  | 'hypsili'
  | 'apostrophos'
  | 'elaphron'
  | 'chamele'
  | 'klasma'
  | 'gorgon';

export interface ChantNote {
  /** Scale step offset relative to Ni / tonic (0 = Ni, 1 = Pa, -1 = Zo', etc.) */
  degree: number;
  /** Exact moria offset relative to base Ni (overrides degree when set, e.g., chromatic attraction) */
  moria?: number;
  /** Duration in beats */
  beats: number;
  /** Sung syllable (aligned with active display language or English) */
  syllable: string;
  /** Optional authentic Byzantine neume symbol */
  neume?: ByzantineNeume;
  /** True when a longer sustained note (klasma / breath mark) */
  accent?: boolean;
  /** Phrase index for phrase-looping */
  phraseIndex: number;
}

export interface IsonSpan {
  startBeat: number;
  durationBeats: number;
  /** Scale degree of the drone / bass note (0 = Ni, -2 = Ke low, 3 = Ga, 4 = Di, etc.) */
  degree: number;
  /** Optional exact moria override */
  moria?: number;
  /** Label shown on Ison lane (e.g., "Ni", "Pa", "Di", "C", "G", "Bani") */
  label?: string;
}

export interface HarmonyNote {
  startBeat: number;
  durationBeats: number;
  degree: number;
  moria?: number;
}

export interface TraditionSetting {
  tuningSystem: TuningSystem;
  genus: ScaleGenus;
  /** Tempo in beats per minute */
  bpm: number;
  /** Base tone (1..8) */
  tone: number;
  /** Reference scale degree for the modal center (0 = Ni, 1 = Pa, 2 = Vou, 3 = Ga, 4 = Di) */
  baseDegree: number;
  /** Primary melody / top part */
  notes: ChantNote[];
  /** Shifting Ison / Bass line */
  ison: IsonSpan[];
  /** Optional middle voice (used for Georgian 3-voice Kartuli Galoba: Modzakhili) */
  middleVoice?: HarmonyNote[];
  /** Distinct label for the score style */
  styleLabel: string;
  /** Setting provenance: hand-scored vs formula-projected */
  settingType: 'scored' | 'formula';
}

export interface ChantScore {
  id: string;
  title: MultilingualText;
  book: BookId;
  section: string;
  genre: ChantGenre;
  tone: number; // 1..8
  settingType: 'scored' | 'formula';
  text: MultilingualText;
  /** Optional glossary term IDs highlighted as key vocabulary for this chant */
  featuredTerms: string[];
  /** Explicit tradition settings (falls back cleanly through family or formulaEngine if omitted) */
  settings: Partial<Record<TraditionId, TraditionSetting>>;
  /** Attribution note */
  source: string;
  /** Optional melody model / prosomoion reference */
  melodyRef?: string | null;
}

export interface CorpusEntry {
  id: string;
  book: BookId;
  section: string;
  title: string;
  tone: number | null;
  melodyRef: string | null;
  genre: ChantGenre;
  en: string;
  gr: string;
  grTranslit: string;
  langs?: Partial<Record<LanguageId, LocalizedText>>;
  source: string;
}

export interface CorpusManifestBook {
  id: BookId;
  file: string;
  count: number;
  bytes: number;
  tones: Record<string, number>;
}

export interface CorpusManifest {
  version: string;
  builtAt: string;
  totalEntries: number;
  license: string;
  sources: Record<string, string>;
  books: CorpusManifestBook[];
}

export type GlossaryCategory = 'music' | 'books' | 'genres' | 'services' | 'acclamations';

export interface GlossaryEntry {
  id: string;
  termEn: string;
  category: GlossaryCategory;
  shortMeaning: string;
  explanation: string;
  etymology: string;
  usageExample: string;
  translations: Record<LanguageId, LocalizedText>;
  /** Extra lowercase search / inline-text tokens */
  matchTokens: string[];
  relatedIds?: string[];
}

export interface PracticeRecord {
  chantId: string;
  traditionId: TraditionId;
  role: PracticeRole;
  accuracyPct: number;
  meanAbsCents: number;
  meanAbsMoria: number;
  isonShiftScore: number;
  completedAt: number;
}

export interface PitchDetectionResult {
  hz: number | null;
  confidence: number;
  rms: number;
  droneSuppressed: boolean;
}

export interface PitchComparison {
  cents: number;
  moria: number;
  absCents: number;
  direction: 'locked' | 'sharp' | 'flat';
  rating: 'perfect' | 'good' | 'close' | 'off';
}
