import type { LanguageId, TraditionFamily, TraditionId, TuningSystem } from '../types/chant';

export interface TraditionMeta {
  id: TraditionId;
  name: string;
  shortName: string;
  nativeName: string;
  family: TraditionFamily;
  languageId: LanguageId;
  tuningSystem: TuningSystem;
  supportsNeumes: boolean;
  hasMiddleVoice?: boolean;
  melodyPartLabel: string;
  supportPartLabel: string;
  middlePartLabel?: string;
  toneTerm: string;
  tonePlural: string;
  chantBookName: string;
  summary: string;
  rtl?: boolean;
}

export interface LanguageMeta {
  id: LanguageId;
  name: string;
  nativeName: string;
  shortCode: string;
  scriptLabel: string;
  rtl?: boolean;
  defaultTradition: TraditionId;
}

export interface LanguagePreset {
  id: string;
  label: string;
  languages: LanguageId[];
}

export const TRADITIONS: TraditionMeta[] = [
  {
    id: 'byzantine-greek',
    name: 'Greek / Byzantine',
    shortName: 'Byzantine',
    nativeName: 'Ψαλτική (Ελληνικά)',
    family: 'byzantine',
    languageId: 'el',
    tuningSystem: 'moria72',
    supportsNeumes: true,
    melodyPartLabel: 'Melos (Μέλος)',
    supportPartLabel: 'Ison (Ἴσον)',
    toneTerm: 'Echos',
    tonePlural: 'Echoi',
    chantBookName: 'Anastasimatarion',
    summary: 'Classic 1881 Patriarchal Commission 72-moria microtonal chant with shifting Ison drone and Psaltiki neumes.'
  },
  {
    id: 'russian-obikhod',
    name: 'Russian / Church Slavonic',
    shortName: 'Russian',
    nativeName: 'Обиход и Знаменный',
    family: 'slavic',
    languageId: 'ru',
    tuningSystem: 'equal12',
    supportsNeumes: false,
    melodyPartLabel: 'Melody (Напев)',
    supportPartLabel: 'Bass (Бас)',
    toneTerm: 'Glas',
    tonePlural: 'Glasy',
    chantBookName: 'Obikhod',
    summary: 'Common Russian Obikhod and ancient Znamenny 8-Glas chanting with reciting tones, cadences, and bass pedal support.'
  },
  {
    id: 'antiochian-arabic',
    name: 'Arabic / Antiochian',
    shortName: 'Arabic',
    nativeName: 'ترتيل أنطاكي (العربية)',
    family: 'byzantine',
    languageId: 'ar',
    tuningSystem: 'moria72',
    supportsNeumes: true,
    melodyPartLabel: 'Lahn (لحن)',
    supportPartLabel: 'Ison (إيسون)',
    toneTerm: 'Lahn',
    tonePlural: 'Alhan',
    chantBookName: 'Anastasimatarion / Octoechos',
    summary: 'Patriarchate of Antioch Byzantine chant in 72-moria tuning with Levantine phrasing and shifting Ison.',
    rtl: true
  },
  {
    id: 'romanian-psaltica',
    name: 'Romanian / Psaltică',
    shortName: 'Romanian',
    nativeName: 'Psaltică Românească',
    family: 'byzantine',
    languageId: 'ro',
    tuningSystem: 'moria72',
    supportsNeumes: true,
    melodyPartLabel: 'Melos (Glas)',
    supportPartLabel: 'Ison (Isocrat)',
    toneTerm: 'Glas',
    tonePlural: 'Glasuri',
    chantBookName: 'Anastasimatariul / Catavasier',
    summary: 'Romanian Orthodox Psaltic tradition uniting 72-moria Byzantine intervals, Anton Pann heritage, and vernacular poetry.'
  },
  {
    id: 'serbian-karlovci',
    name: 'Serbian / Karlovci',
    shortName: 'Serbian',
    nativeName: 'Карловачко појање',
    family: 'slavic',
    languageId: 'sr',
    tuningSystem: 'equal12',
    supportsNeumes: false,
    melodyPartLabel: 'Pojanje (Мелодија)',
    supportPartLabel: 'Bass / Ison (Исон)',
    toneTerm: 'Glas',
    tonePlural: 'Glasovi',
    chantBookName: 'Osmoglasnik',
    summary: 'Distinctive Serbian Karlovci 8-Glas oral and notated chant known for expressive melodic turns and clear text cadence.'
  },
  {
    id: 'bulgarian-eastern',
    name: 'Bulgarian / Eastern',
    shortName: 'Bulgarian',
    nativeName: 'Източно църковно пеене',
    family: 'byzantine',
    languageId: 'bg',
    tuningSystem: 'moria72',
    supportsNeumes: true,
    melodyPartLabel: 'Melos (Мелос)',
    supportPartLabel: 'Ison (Исон)',
    toneTerm: 'Glas',
    tonePlural: 'Glasove',
    chantBookName: 'Osmoglasnik / Psaltikiya',
    summary: 'Bulgarian Zografou Byzantine and historic Bolgarsky Rospev using 72-moria intonation and resonant Ison.'
  },
  {
    id: 'georgian-galoba',
    name: 'Georgian / Kartuli Galoba',
    shortName: 'Georgian',
    nativeName: 'ქართული გალობა',
    family: 'caucasian',
    languageId: 'ka',
    tuningSystem: 'georgianJust',
    supportsNeumes: false,
    hasMiddleVoice: true,
    melodyPartLabel: 'Mtkmeli (მთქმელი)',
    middlePartLabel: 'Modzakhili (მოძახილი)',
    supportPartLabel: 'Bani (ბანი)',
    toneTerm: 'Khma',
    tonePlural: 'Khmebi',
    chantBookName: 'Dzlispirni / Oktoikhos',
    summary: 'Ancient Georgian three-voice polyphonic chant (top Mtkmeli, middle Modzakhili, bass Bani) tuned with pure fifths and neutral steps.'
  },
  {
    id: 'ukrainian-kyivan',
    name: 'Ukrainian / Kyivan',
    shortName: 'Ukrainian',
    nativeName: 'Київський розспів',
    family: 'slavic',
    languageId: 'uk',
    tuningSystem: 'equal12',
    supportsNeumes: false,
    melodyPartLabel: 'Voice (Наспів)',
    supportPartLabel: 'Bass (Бас)',
    toneTerm: 'Hlas',
    tonePlural: 'Hlasy',
    chantBookName: 'Irmologion / Oktoikh',
    summary: 'Kyivan-Pechersk and Galician 8-Hlas modal chant bridging ancient Irmologion melodies and resonant bass support.'
  }
];

export const TRADITION_MAP: Record<TraditionId, TraditionMeta> = Object.fromEntries(
  TRADITIONS.map((t) => [t.id, t])
) as Record<TraditionId, TraditionMeta>;

export const LANGUAGES: LanguageMeta[] = [
  { id: 'el', name: 'Greek', nativeName: 'Ελληνικά', shortCode: 'GR', scriptLabel: 'Greek', defaultTradition: 'byzantine-greek' },
  { id: 'ru', name: 'Russian / Slavonic', nativeName: 'Церковнослав.', shortCode: 'RU', scriptLabel: 'Cyrillic', defaultTradition: 'russian-obikhod' },
  { id: 'ar', name: 'Arabic', nativeName: 'العربية', shortCode: 'AR', scriptLabel: 'Arabic (RTL)', rtl: true, defaultTradition: 'antiochian-arabic' },
  { id: 'ro', name: 'Romanian', nativeName: 'Română', shortCode: 'RO', scriptLabel: 'Latin', defaultTradition: 'romanian-psaltica' },
  { id: 'sr', name: 'Serbian', nativeName: 'Српски', shortCode: 'SR', scriptLabel: 'Cyrillic', defaultTradition: 'serbian-karlovci' },
  { id: 'bg', name: 'Bulgarian', nativeName: 'Български', shortCode: 'BG', scriptLabel: 'Cyrillic', defaultTradition: 'bulgarian-eastern' },
  { id: 'ka', name: 'Georgian', nativeName: 'ქართული', shortCode: 'KA', scriptLabel: 'Mkhedruli', defaultTradition: 'georgian-galoba' },
  { id: 'uk', name: 'Ukrainian', nativeName: 'Українська', shortCode: 'UK', scriptLabel: 'Cyrillic', defaultTradition: 'ukrainian-kyivan' }
];

export const LANGUAGE_MAP: Record<LanguageId, LanguageMeta> = Object.fromEntries(
  LANGUAGES.map((l) => [l.id, l])
) as Record<LanguageId, LanguageMeta>;

export const LANGUAGE_PRESETS: LanguagePreset[] = [
  { id: 'greek-russian', label: 'Greek & Russian', languages: ['el', 'ru'] },
  { id: 'byzantine-family', label: 'Byzantine Family', languages: ['el', 'ar', 'ro', 'bg'] },
  { id: 'slavic-family', label: 'Slavic Family', languages: ['ru', 'sr', 'bg', 'uk'] },
  { id: 'pan-orthodox-all', label: 'All 8 Pan-Orthodox', languages: ['el', 'ru', 'ar', 'ro', 'sr', 'bg', 'ka', 'uk'] }
];

export const ALL_LANGUAGE_IDS: LanguageId[] = LANGUAGES.map((l) => l.id);
