import type { GlossaryCategory, GlossaryEntry } from '../types/chant';

export const GLOSSARY_CATEGORIES: Array<{ id: GlossaryCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Terms' },
  { id: 'music', label: 'Chant & Music' },
  { id: 'books', label: 'Liturgical Books' },
  { id: 'genres', label: 'Hymn Genres' },
  { id: 'services', label: 'Services & Parts' },
  { id: 'acclamations', label: 'Sacred Words' }
];

const t = (script: string, translit: string, rtl = false) =>
  rtl ? { script, translit, rtl: true } : { script, translit };

export const GLOSSARY: GlossaryEntry[] = [
  // === CHANT & MUSIC (18) ===
  {
    id: 'ison',
    termEn: 'Ison (Drone)',
    category: 'music',
    shortMeaning: 'Sustained tonic or modal holding pitch supporting the melody.',
    explanation: 'The Ison anchors the melody in the active mode’s tonal gravity. Holding a steady, resonant Ison—and shifting cleanly on key cadences—is the foundation of Byzantine, Antiochian, Romanian, and Bulgarian chant.',
    etymology: 'From Greek ἴσος (isos, “equal”). Also designates the neume repeating the current pitch.',
    usageExample: 'The left choir holds the Ison on Pa while the protopsaltis chants the verse.',
    translations: {
      el: t('Ἴσον (Ισοκράτημα)', 'Ison / Isokratima'),
      ru: t('Исон / Бурдон', 'Ison / Burdon'),
      ar: t('إيسون (القرار)', 'Ison / Al-Qarar', true),
      ro: t('Ison (Isocratie)', 'Ison / Isocratie'),
      sr: t('Исон', 'Ison'),
      bg: t('Исон (Исократия)', 'Ison / Isokratiya'),
      ka: t('ბანი / ისონი', 'Bani / Isoni'),
      uk: t('Ісон (Бурдон)', 'Ison / Burdon')
    },
    matchTokens: ['ison', 'isokratima', 'drone', 'ἴσον', 'исон', 'إيسون']
  },
  {
    id: 'melos',
    termEn: 'Melos (Melody)',
    category: 'music',
    shortMeaning: 'The sung top melodic line carrying the sacred text.',
    explanation: 'In Eastern Orthodox chant the melody exists to illumine the words of Scripture and hymnography. Matching the Melos means following both interval micro-tuning and rhythmic flow.',
    etymology: 'From Greek μέλος (melos, “song, limb, melodic phrase”).',
    usageExample: 'Melos rises to Di at the climax of the phrase before returning to Pa.',
    translations: {
      el: t('Μέλος', 'Melos'),
      ru: t('Напев / Мелодия', 'Napev / Melodiya'),
      ar: t('لَحْن (تَرْتِيل)', 'Lahn / Tartil', true),
      ro: t('Melos (Melodie)', 'Melos'),
      sr: t('Мелодија / Појање', 'Melodija / Pojanje'),
      bg: t('Мелос / Напев', 'Melos / Napev'),
      ka: t('მთქმელი / ჰანგი', 'Mtkmeli / Hangi'),
      uk: t('Наспів / Мелодія', 'Naspiv / Melodiya')
    },
    matchTokens: ['melos', 'melody', 'μέλος', 'напев', 'لحن']
  },
  {
    id: 'echos',
    termEn: 'Tone / Mode',
    category: 'music',
    shortMeaning: 'One of the eight modal families governing scale, formulas, and mood.',
    explanation: 'The Octoechos arranges Orthodox hymnody into 4 Authentic and 4 Plagal modes. Each carries its own scale intervals, dominant pitches, intonation formula, and emotional ethos.',
    etymology: 'Greek ἦχος (echos, “sound”), translated into Slavic as глас (glas, “voice”), Arabic لحن (lahn), Georgian ხმა (khma).',
    usageExample: 'This Sunday’s Resurrectional hymns are sung in Tone 1 (Echos Protos).',
    translations: {
      el: t('Ἦχος', 'Echos'),
      ru: t('Глас', 'Glas'),
      ar: t('لَحْن', 'Lahn', true),
      ro: t('Glas / Ehos', 'Glas'),
      sr: t('Глас', 'Glas'),
      bg: t('Глас', 'Glas'),
      ka: t('ხმა', 'Khma'),
      uk: t('Глас', 'Hlas')
    },
    matchTokens: ['echos', 'tone', 'mode', 'glas', 'hlas', 'khma', 'ἦχος', 'глас', 'ხმა']
  },
  {
    id: 'apechema',
    termEn: 'Apechema (Intonation)',
    category: 'music',
    shortMeaning: 'Short vocal formula sung before a hymn to establish its mode and pitch.',
    explanation: 'Using traditional syllables like A-na-ne-es or Ne-a-gi-e, the protopsaltis plants the scale intervals and base pitch in the choir’s ear before the hymn begins.',
    etymology: 'Greek ἀπήχημα (apechema, “sounding forth / echo”).',
    usageExample: 'Give the apechema clearly before starting the Kekragaria.',
    translations: {
      el: t('Ἀπήχημα', 'Apechema'),
      ru: t('Попевка / Зачин', 'Popevka / Zachin'),
      ar: t('مطلع اللحن / أبيخيما', 'Matla‘ al-Lahn', true),
      ro: t('Apehemă (Început)', 'Apehemă'),
      sr: t('Интонација / Запев', 'Intonacija'),
      bg: t('Апихима / Запев', 'Apikhima'),
      ka: t('დაწყება / ინტონაცია', 'Datsqeba'),
      uk: t('Заспів / Поспівка', 'Zaspiv')
    },
    matchTokens: ['apechema', 'intonation', 'ἀπήχημα']
  },
  {
    id: 'martyria',
    termEn: 'Martyria (Modal Sign)',
    category: 'music',
    shortMeaning: 'Byzantine signature confirming the exact current pitch and mode.',
    explanation: 'Placed at the start of a chant and at phrase endings, a martyria pairs a pitch letter (Νη, Πα, Βου…) with a modal witness symbol so the chanter never loses orientation.',
    etymology: 'Greek μαρτυρία (martyria, “witness / testimony”).',
    usageExample: 'Check the martyria of Di before taking the breath.',
    translations: {
      el: t('Μαρτυρία', 'Martyria'),
      ru: t('Мартирия / Знак гласа', 'Martiriya'),
      ar: t('مارتيريا (شهادة اللحن)', 'Martiriya', true),
      ro: t('Mărturie', 'Mărturie'),
      sr: t('Мартирија (ознака гласа)', 'Martirija'),
      bg: t('Мартирия', 'Martiriya'),
      ka: t('ნიშანი (ხმის)', 'Nishani'),
      uk: t('Мартирія', 'Martyriya')
    },
    matchTokens: ['martyria', 'μαρτυρία']
  },
  {
    id: 'moria',
    termEn: 'Moria (Micro-Intervals)',
    category: 'music',
    shortMeaning: '1/72nd of an octave — the fine unit of Byzantine scale tuning.',
    explanation: 'The 1881 Patriarchal Commission divided the octave into 72 moria (1 morion ≈ 16.67 cents). A diatonic scale runs 12–10–8–12–12–10–8, giving Byzantine chant its warm, unmistakable color.',
    etymology: 'Greek μόριον (morion, “tiny particle / fraction”).',
    usageExample: 'Diatonic Vou lies 22 moria above Ni — slightly flatter than a piano major third.',
    translations: {
      el: t('Μόρια', 'Moria'),
      ru: t('Мории (интервалы)', 'Morii'),
      ar: t('موريا (وحدة السلم)', 'Moriya', true),
      ro: t('Morii', 'Morii'),
      sr: t('Морије', 'Morije'),
      bg: t('Мории', 'Morii'),
      ka: t('მორია (ინტერვალი)', 'Moria'),
      uk: t('Морії', 'Moriyi')
    },
    matchTokens: ['moria', 'morion', 'μόρια']
  },
  {
    id: 'neume',
    termEn: 'Neumes (Psaltiki)',
    category: 'music',
    shortMeaning: 'Relative step-based chant symbols reading interval motion, not fixed lines.',
    explanation: 'Instead of placing dots on a 5-line staff, Byzantine neumes tell the chanter how many steps to move up, down, or stay level from the previous note (Ison = 0, Oligon = +1, Apostrophos = -1).',
    etymology: 'Greek νεῦμα (neuma, “nod, gesture, hand-sign”).',
    usageExample: 'Early chanters learn the neumes paired with solfege (Parallagi) first.',
    translations: {
      el: t('Νεύματα (Ψαλτική)', 'Nevmata / Psaltiki'),
      ru: t('Невмы / Крюки (Знамя)', 'Nevmy / Kryuki'),
      ar: t('العلامات الموسيقية البيزنطية', 'Al-‘Alamat al-Bizantiyya', true),
      ro: t('Neume psaltice', 'Neume psaltice'),
      sr: t('Неуме', 'Neume'),
      bg: t('Невми (Псалтика)', 'Nevmi'),
      ka: t('ნევმები', 'Nevmebi'),
      uk: t('Невми / Крюки', 'Nevmy / Kryuky')
    },
    matchTokens: ['neume', 'neumes', 'psaltiki', 'kryuki', 'знамя', 'κρύκια']
  },
  {
    id: 'oligon',
    termEn: 'Oligon (+1 Step)',
    category: 'music',
    shortMeaning: 'Horizontal stroke commanding an ascent of one scale step.',
    explanation: 'The workhorse ascending neume of Psaltiki notation. Combined with Kentemata or Hypsili it builds upward leaps of 2, 3, or more steps.',
    etymology: 'Greek ὀλίγον (oligon, “a little”).',
    usageExample: 'An Oligon followed by Ison steps up once and repeats that note.',
    translations: {
      el: t('Ὀλίγον', 'Oligon'),
      ru: t('Олигон (+1 ступень)', 'Oligon'),
      ar: t('أوليغون (صعود درجة)', 'Ulighun', true),
      ro: t('Oligon', 'Oligon'),
      sr: t('Олигон', 'Oligon'),
      bg: t('Олигон', 'Oligon'),
      ka: t('ოლიგონი', 'Oligoni'),
      uk: t('Олігон', 'Olihon')
    },
    matchTokens: ['oligon', 'ὀλίγον']
  },
  {
    id: 'apostrophos',
    termEn: 'Apostrophos (-1 Step)',
    category: 'music',
    shortMeaning: 'Curved downward stroke commanding a descent of one scale step.',
    explanation: 'The primary descending neume in Byzantine chant, balanced by the Elaphron (-2) and Chamele (-4).',
    etymology: 'Greek ἀπόστροφος (apostrophos, “turning away / downward”).',
    usageExample: 'Read the pair of Apostrophoi as two gentle descending steps.',
    translations: {
      el: t('Ἀπόστροφος', 'Apostrophos'),
      ru: t('Апостроф (-1 ступень)', 'Apostrof'),
      ar: t('أبوستروفوس (نزول درجة)', 'Abustrufus', true),
      ro: t('Apostrof', 'Apostrof'),
      sr: t('Апостроф', 'Apostrof'),
      bg: t('Апостроф', 'Apostrof'),
      ka: t('აპოსტროფოსი', 'Apostrop’osi'),
      uk: t('Апостроф', 'Apostrof')
    },
    matchTokens: ['apostrophos', 'ἀπόστροφος']
  },
  {
    id: 'protopsaltis',
    termEn: 'Protopsaltis / Choir Director',
    category: 'music',
    shortMeaning: 'First chanter who leads the right choir and sets pitch and tempo.',
    explanation: 'On the analogion/kliros, the Protopsaltis leads the right choir, the Lampadarios leads the left, and the Regent directs Slavic choral ensembles.',
    etymology: 'Greek πρωτοψάλτης (protos “first” + psaltes “chanter/psalm-singer”).',
    usageExample: 'Listen to the protopsaltis’s breathing cue before entering.',
    translations: {
      el: t('Πρωτοψάλτης', 'Protopsaltis'),
      ru: t('Регент / Головщик', 'Regent / Golovshchik'),
      ar: t('المرتل الأول (بروتوبسالتيس)', 'Al-Murattil al-Awwal', true),
      ro: t('Protopsalt', 'Protopsalt'),
      sr: t('Појац / Хоровођа', 'Pojac / Horovođa'),
      bg: t('Протопсалт / Псалт', 'Protopsalt'),
      ka: t('ლოტბარი / მგალობელი', 'Lotbari / Mgalobeli'),
      uk: t('Регент / Дяк', 'Rehent / Dyak')
    },
    matchTokens: ['protopsaltis', 'psaltis', 'regent', 'chanter', 'πρωτοψάλτης']
  },
  {
    id: 'kliros',
    termEn: 'Kliros / Analogion',
    category: 'music',
    shortMeaning: 'Chanter’s stand and choir area on the sides of the solea.',
    explanation: 'Historically Orthodox churches sing antiphonally from two stands: the right kliros and left kliros, balancing prayerful dialogue.',
    etymology: 'Greek κλῆρος (kleros, “allotted portion”) and ἀναλόγιον (analogion, “reading desk”).',
    usageExample: 'Set the Horologion and Octoechos side by side on the analogion.',
    translations: {
      el: t('Ψαλτήριον / Ἀναλόγιον', 'Psaltirion / Analogion'),
      ru: t('Клирос / Аналой', 'Kliros / Analoy'),
      ar: t('المنشدة (الإكلييروس)', 'Al-Iklirus', true),
      ro: t('Strană', 'Strană'),
      sr: t('Певница', 'Pevnica'),
      bg: t('Клирос / Певница', 'Kliros'),
      ka: t('მგალობელთა დასი / ანალოგია', 'Mgalobelta Dasi'),
      uk: t('Крилос / Аналой', 'Krylos / Analoy')
    },
    matchTokens: ['kliros', 'analogion', 'analoy', 'strana', 'клирос', 'ἀναλόγιον']
  },
  {
    id: 'obikhod',
    termEn: 'Obikhod (Common Chant)',
    category: 'music',
    shortMeaning: 'Standard Russian 8-Glas melodic system used in everyday parish worship.',
    explanation: 'Codified in the Synodal Court Chapel tradition (Bakhmetev / Lvov), Obikhod uses memorable reciting tones and four-part harmonies accessible to whole parishes.',
    etymology: 'Russian обиход (obikhod, “daily custom / common usage”).',
    usageExample: 'Switch Melos to Russian Obikhod to practice the same Tone 1 hymn in 12-TET.',
    translations: {
      el: t('Τυπικὴ μελωδία (Ῥωσ.)', 'Typike melodia'),
      ru: t('Обиход', 'Obikhod'),
      ar: t('الأوبيخود (الترتيل الروسي الشائع)', 'Al-Ubikhud', true),
      ro: t('Obihod (Cântare rusească)', 'Obihod'),
      sr: t('Обиход', 'Obihod'),
      bg: t('Обиход', 'Obikhod'),
      ka: t('ობიხოდი', 'Obikhodi'),
      uk: t('Обиход (Звичайний наспів)', 'Obykhod')
    },
    matchTokens: ['obikhod', 'обиход']
  },
  {
    id: 'znamenny',
    termEn: 'Znamenny Chant',
    category: 'music',
    shortMeaning: 'Ancient Russian unison chant originally written in hook-like kryuki signs.',
    explanation: 'Descended from Byzantine roots into Medieval Rus, Znamenny is prayerful, flowing, unison music — ideal for matching pure vowel tone and phrase breath.',
    etymology: 'From Church Slavonic знамя (znamya, “sign / banner / neume”).',
    usageExample: 'Sing the Paschal Znamenny sticheron slowly with unified breath.',
    translations: {
      el: t('Ζναμένυ (Ἀρχαία ῥωσ. ψαλτική)', 'Znameny'),
      ru: t('Знаменный распев', 'Znamenny raspev'),
      ar: t('الترتيل الزناميني الروسي القديم', 'Al-Znamini', true),
      ro: t('Cântarea Znamenny', 'Znamenny'),
      sr: t('Знамено појање', 'Znameno pojanje'),
      bg: t('Знаменен разпев', 'Znamenen razpev'),
      ka: t('ზნამენური გალობა', 'Znamenuri'),
      uk: t('Знаменний розспів', 'Znamennyi rozspiv')
    },
    matchTokens: ['znamenny', 'знаменный']
  },
  {
    id: 'mtkmeli',
    termEn: 'Mtkmeli (Top Voice)',
    category: 'music',
    shortMeaning: 'Lead top melody voice in three-part Georgian Kartuli Galoba.',
    explanation: 'Traditional Georgian liturgical chant weaves three independent vocal lines: Mtkmeli (lead speaker/top melody), Modzakhili (middle harmonizer), and Bani (resonant bass foundation).',
    etymology: 'Georgian მთქმელი (mtkmeli, “the teller / narrator”).',
    usageExample: 'In Georgian Galoba mode, Melos gives you the Mtkmeli line over Bani.',
    translations: {
      el: t('Πρώτη φωνή (Γεωργ.)', 'Proti phoni'),
      ru: t('Мткмели (верхний голос)', 'Mtkmeli'),
      ar: t('متكميلي (الصوت الأعلى الجورجي)', 'Mtkmeli', true),
      ro: t('Mtkmeli (Vocea superioară)', 'Mtkmeli'),
      sr: t('Мткмели (горњи глас)', 'Mtkmeli'),
      bg: t('Мткмели (горен глас)', 'Mtkmeli'),
      ka: t('მთქმელი', 'Mtkmeli'),
      uk: t('Мткмелі (верхній голос)', 'Mtkmeli')
    },
    matchTokens: ['mtkmeli', 'მთქმელი']
  },
  {
    id: 'bani',
    termEn: 'Bani (Georgian Bass)',
    category: 'music',
    shortMeaning: 'Grounding bass voice of Georgian three-part sacred polyphony.',
    explanation: 'Unlike a static drone, the Bani moves rhythmically beneath the upper voices, forming resonant pure fifths and bold cadential unisons.',
    etymology: 'Georgian ბანი (bani, “roof / bass foundation”).',
    usageExample: 'Practice Match Ison/Bass in Georgian mode to lock onto the moving Bani.',
    translations: {
      el: t('Βάθος / Ἴσον (Γεωργ.)', 'Vathos'),
      ru: t('Бани (бас)', 'Bani'),
      ar: t('باني (صوت القرار الجورجي)', 'Bani', true),
      ro: t('Bani (Basul georgian)', 'Bani'),
      sr: t('Бани (бас)', 'Bani'),
      bg: t('Бани (бас)', 'Bani'),
      ka: t('ბანი', 'Bani'),
      uk: t('Бані (бас)', 'Bani')
    },
    matchTokens: ['bani', 'ბანი']
  },
  {
    id: 'diatonic',
    termEn: 'Diatonic Genus',
    category: 'music',
    shortMeaning: 'Balanced whole-and-half-step scale family (Tones 1, 4, Plagal 1, Plagal 4).',
    explanation: 'The primary scale genus of Byzantine chant using intervals 12–10–8–12–12–10–8 moria, producing open, luminous resonance.',
    etymology: 'Greek διατονικός (diatonikos, “moving through tones”).',
    usageExample: 'Echos Protos and Plagal 4th both belong to the Diatonic genus.',
    translations: {
      el: t('Διατονικὸν γένος', 'Diatonikon genos'),
      ru: t('Диатонический род', 'Diatonicheskiy rod'),
      ar: t('الجنس الدياتوني', 'Al-Jins al-Diyatuni', true),
      ro: t('Genul diatonic', 'Genul diatonic'),
      sr: t('Дијатонски род', 'Dijatonski rod'),
      bg: t('Диатоничен род', 'Diatonichen rod'),
      ka: t('დიატონური გვარი', 'Diatonuri gvari'),
      uk: t('Діатонічний рід', 'Diatonichnyi rid')
    },
    matchTokens: ['diatonic', 'διατονικό']
  },
  {
    id: 'chromatic',
    termEn: 'Chromatic Genus',
    category: 'music',
    shortMeaning: 'Expressive scale with augmented seconds (Tones 2 and Plagal 2nd).',
    explanation: 'Soft Chromatic (8–14–8) gives Tone 2 a radiant glow; Hard Chromatic (6–20–4) gives Plagal 2nd deep solemnity and longing.',
    etymology: 'Greek χρωματικός (chromatikos, “colored / shaded”).',
    usageExample: 'Listen carefully for the wide 20-morion step in Hard Chromatic Plagal 2nd.',
    translations: {
      el: t('Χρωματικὸν γένος', 'Chromatikon genos'),
      ru: t('Хроматический род', 'Khromaticheskiy rod'),
      ar: t('الجنس الكروماتي', 'Al-Jins al-Krumati', true),
      ro: t('Genul cromatic', 'Genul cromatic'),
      sr: t('Хроматски род', 'Hromatski rod'),
      bg: t('Хроматичен род', 'Khromatichen rod'),
      ka: t('ქრომატული გვარი', 'Kromatuli gvari'),
      uk: t('Хроматичний рід', 'Khromatychnyi rid')
    },
    matchTokens: ['chromatic', 'χρωματικό']
  },
  {
    id: 'parallagi',
    termEn: 'Parallagi (Solfege)',
    category: 'music',
    shortMeaning: 'Singing the note names (Ni–Pa–Vou–Ga–Di–Ke–Zo) before adding lyrics.',
    explanation: 'Chant masters always teach a new melody through Parallagi first so intervals are physically locked before words are layered on.',
    etymology: 'Greek παραλλαγή (parallage, “alternation / sequence of tones”).',
    usageExample: 'Use the Ison Pad and sing Ni–Pa–Vou–Ga–Di in Parallagi to warm up.',
    translations: {
      el: t('Παραλλαγή', 'Parallagi'),
      ru: t('Сольфеджио / Параллаги', 'Solfedzhio'),
      ar: t('بارالاجي (تسمية النغمات)', 'Baralaji', true),
      ro: t('Paralaghie', 'Paralaghie'),
      sr: t('Солфеђо / Паралаги', 'Solfeđo'),
      bg: t('Паралаги', 'Paralagi'),
      ka: t('სოლფეჯიო', 'Solpejio'),
      uk: t('Сольфеджіо', 'Solfedzhio')
    },
    matchTokens: ['parallagi', 'solfege', 'παραλλαγή']
  },

  // === LITURGICAL BOOKS (11) ===
  {
    id: 'horologion',
    termEn: 'Horologion',
    category: 'books',
    shortMeaning: 'Book of Hours holding the fixed prayers of the daily cycle.',
    explanation: 'Provides the backbone of Vespers, Compline, Midnight Office, Matins, and the First, Third, Sixth, and Ninth Hours — the unchanging frame into which movable hymns are inserted.',
    etymology: 'Greek Ὡρολόγιον (hora “hour” + logos “word/account”).',
    usageExample: 'Phos Hilaron and the Trisagion live in the Horologion.',
    translations: {
      el: t('Ὡρολόγιον', 'Horologion'),
      ru: t('Часослов', 'Chasoslov'),
      ar: t('السواعي', 'Al-Sawa‘i', true),
      ro: t('Ceaslov', 'Ceaslov'),
      sr: t('Часослов', 'Časoslov'),
      bg: t('Часослов', 'Chasoslov'),
      ka: t('ჟამნი', 'Zhamni'),
      uk: t('Часослов', 'Chasoslov')
    },
    matchTokens: ['horologion', 'chasoslov', 'ceaslov', 'ὡρολόγιον', 'часослов']
  },
  {
    id: 'octoechos',
    termEn: 'Octoechos',
    category: 'books',
    shortMeaning: 'Eight-Tone book cycling through one mode per week.',
    explanation: 'Begins on Thomas Sunday with Tone 1 and cycles through Tone 8, repeating throughout the year with rich theology of the Resurrection, Cross, Theotokos, and Saints.',
    etymology: 'Greek ὀκτώ (eight) + ἦχος (tone/sound).',
    usageExample: 'Check Today’s Tone banner to open this week’s Octoechos Resurrectional hymns.',
    translations: {
      el: t('Ὀκτώηχος', 'Octoechos'),
      ru: t('Октоих / Осмогласник', 'Oktoikh / Osmoglasnik'),
      ar: t('الأكتويخوس', 'Al-Uktuikhus', true),
      ro: t('Octoih', 'Octoih'),
      sr: t('Осмогласник', 'Osmoglasnik'),
      bg: t('Октоих', 'Oktoikh'),
      ka: t('ოქტოიხოსი', 'Oktoikhosi'),
      uk: t('Октоїх', 'Oktoikh')
    },
    matchTokens: ['octoechos', 'oktoikh', 'osmoglasnik', 'ὀκτώηχος', 'октоих']
  },
  {
    id: 'menaion',
    termEn: 'Menaion',
    category: 'books',
    shortMeaning: 'Twelve monthly volumes containing fixed feasts and daily saints.',
    explanation: 'Covers every calendar day from September 1 (Ecclesiastical New Year) through August 31, including Nativity, Theophany, Annunciation, Transfiguration, and Dormition.',
    etymology: 'Greek μηνιαῖον (meniaion, “monthly”).',
    usageExample: 'Browse December 25 in the Menaion for the Nativity Apolytikion.',
    translations: {
      el: t('Μηναῖον', 'Menaion'),
      ru: t('Минея', 'Mineya'),
      ar: t('المينائيون', 'Al-Mina’iyun', true),
      ro: t('Minei', 'Minei'),
      sr: t('Минеј', 'Minej'),
      bg: t('Миней', 'Miney'),
      ka: t('თვენი', 'Tveni'),
      uk: t('Мінея', 'Mineya')
    },
    matchTokens: ['menaion', 'mineya', 'minei', 'μηναῖον', 'минея']
  },
  {
    id: 'triodion',
    termEn: 'Triodion',
    category: 'books',
    shortMeaning: 'Liturgical book of Pre-Lent, Great Lent, and Holy Week.',
    explanation: 'Named for its three-ode canons on weekdays, the Triodion guides the Church from the Publican and Pharisee through the Passion and Burial of Christ.',
    etymology: 'Greek τριῴδιον (tri “three” + ode “song”).',
    usageExample: 'Open to Me the Doors of Repentance comes from the Lenten Triodion.',
    translations: {
      el: t('Τριῴδιον', 'Triodion'),
      ru: t('Триодь Постная', 'Triod Postnaya'),
      ar: t('التريودي', 'Al-Triudi', true),
      ro: t('Triod', 'Triod'),
      sr: t('Посни Триод', 'Posni Triod'),
      bg: t('Постен Триод', 'Posten Triod'),
      ka: t('მარხვანი', 'Markhvani'),
      uk: t('Постова Тріодь', 'Postova Triod')
    },
    matchTokens: ['triodion', 'triod', 'τριῴδιον', 'триодь']
  },
  {
    id: 'pentecostarion',
    termEn: 'Pentecostarion',
    category: 'books',
    shortMeaning: 'Book of Pascha through Ascension, Pentecost, and All Saints.',
    explanation: 'Also known as the Flowery Triodion in Slavic usage, radiating Paschal joy for fifty-six days from Resurrection midnight to All Saints Sunday.',
    etymology: 'Greek Πεντηκοστάριον (from πεντηκοστή, “fiftieth day”).',
    usageExample: 'Christ is Risen is the crowning hymn of the Pentecostarion.',
    translations: {
      el: t('Πεντηκοστάριον', 'Pentecostarion'),
      ru: t('Триодь Цветная', 'Triod Tsvetnaya'),
      ar: t('البندكستاري', 'Al-Bandakustari', true),
      ro: t('Penticostar', 'Penticostar'),
      sr: t('Цветни Триод', 'Cvetni Triod'),
      bg: t('Цветен Триод', 'Tsveten Triod'),
      ka: t('ზატიკნი', 'Zatikni'),
      uk: t('Цвітна Тріодь', 'Tsvitna Triod')
    },
    matchTokens: ['pentecostarion', 'penticostar', 'πεντηκοστάριον']
  },
  {
    id: 'heirmologion',
    termEn: 'Heirmologion',
    category: 'books',
    shortMeaning: 'Collection of model melodies (Heirmoi and Katavasias) for Canons.',
    explanation: 'Chanters learn the melodic patterns in the Heirmologion so they can effortlessly sing hundreds of troparia written in the same meter.',
    etymology: 'Greek εἱρμός (heirmos, “link / connecting chain”).',
    usageExample: 'Each canon ode opens with its model Heirmos from the Heirmologion.',
    translations: {
      el: t('Εἱρμολόγιον', 'Heirmologion'),
      ru: t('Ирмологий', 'Irmologiy'),
      ar: t('الأرمولوجيون', 'Al-Armulujiyun', true),
      ro: t('Irmologhion', 'Irmologhion'),
      sr: t('Ирмологион', 'Irmologion'),
      bg: t('Ирмологий', 'Irmologiy'),
      ka: t('ძლისპირნი', 'Dzlispirni'),
      uk: t('Ірмологіон', 'Irmolohion')
    },
    matchTokens: ['heirmologion', 'irmologion', 'irmologiy', 'εἱρμολόγιον']
  },
  {
    id: 'psalter',
    termEn: 'Psalter',
    category: 'books',
    shortMeaning: 'The 150 Psalms arranged into twenty Kathismata for liturgical reading.',
    explanation: 'The prayerbook of both Old and New Testaments, forming the core of Vespers (Ps. 103), Matins (Six Psalms), and the Polyeleos (Ps. 134–135).',
    etymology: 'Greek ψαλτήριον (psalterion, “stringed harp”).',
    usageExample: 'Follow Septuagint numbering (Ps. 103 = KJV Ps. 104) at Vespers.',
    translations: {
      el: t('Ψαλτήριον', 'Psalterion'),
      ru: t('Псалтирь', 'Psaltir'),
      ar: t('المزامير', 'Al-Mazamir', true),
      ro: t('Psaltirea', 'Psaltirea'),
      sr: t('Псалтир', 'Psaltir'),
      bg: t('Псалтир', 'Psaltir'),
      ka: t('ფსალმუნნი', 'Psalmunni'),
      uk: t('Псалтир', 'Psaltyr')
    },
    matchTokens: ['psalter', 'psalterion', 'psaltir', 'ψαλτήριον', 'псалтирь']
  },
  {
    id: 'euchologion',
    termEn: 'Euchologion',
    category: 'books',
    shortMeaning: 'Book of Sacraments, blessings, funerals, and occasional prayers.',
    explanation: 'Contains services beyond the daily office — Baptism, Marriage, Holy Unction, Paraklesis, Memorials, and the consecration of homes and icons.',
    etymology: 'Greek εὐχή (prayer) + λόγος (word).',
    usageExample: 'Memory Eternal is chanted from the Funeral and Memorial rite in the Euchologion.',
    translations: {
      el: t('Εὐχολόγιον', 'Euchologion'),
      ru: t('Требник', 'Trebnik'),
      ar: t('الإفخولوجيون', 'Al-Ifkhulujiyun', true),
      ro: t('Molitfelnic', 'Molitfelnic'),
      sr: t('Требник', 'Trebnik'),
      bg: t('Требник', 'Trebnik'),
      ka: t('კურთხევანი', 'Kurtkhevani'),
      uk: t('Требник', 'Trebnyk')
    },
    matchTokens: ['euchologion', 'trebnik', 'molitfelnic', 'εὐχολόγιον', 'требник']
  },
  {
    id: 'typikon',
    termEn: 'Typikon',
    category: 'books',
    shortMeaning: 'The rubric book explaining how all other books combine on any day.',
    explanation: 'When a Sunday, a Saint’s feast, and Great Lent overlap, the Typikon establishes exact precedence for readings, hymns, and dismissals.',
    etymology: 'Greek τύπος (typos, “pattern / rule”).',
    usageExample: 'Consult your parish Typikon when combining Octoechos and Menaion.',
    translations: {
      el: t('Τυπικόν', 'Typikon'),
      ru: t('Типикон / Устав', 'Tipikon / Ustav'),
      ar: t('التيبيكون', 'Al-Tibikun', true),
      ro: t('Tipicul', 'Tipicul'),
      sr: t('Типик', 'Tipik'),
      bg: t('Типик', 'Tipik'),
      ka: t('ტიპიკონი', 'Tipikoni'),
      uk: t('Типікон', 'Typikon')
    },
    matchTokens: ['typikon', 'tipikon', 'ustav', 'τυπικόν']
  },
  {
    id: 'anastasimatarion',
    termEn: 'Anastasimatarion',
    category: 'books',
    shortMeaning: 'Musical book containing Sunday Resurrectional chants across all 8 tones.',
    explanation: 'The first full musical book placed in a young chanter’s hands, holding Vespers and Matins Resurrectional settings plus the 11 Eothina.',
    etymology: 'Greek ἀνάστασις (anastasis, “resurrection”).',
    usageExample: 'Master the eight Resurrectional Apolytikia from the Anastasimatarion first.',
    translations: {
      el: t('Ἀναστασιματάριον', 'Anastasimatarion'),
      ru: t('Воскресник', 'Voskresnik'),
      ar: t('كتاب القياميات', 'Kitab al-Qiyamiyat', true),
      ro: t('Anastasimatariul', 'Anastasimatariul'),
      sr: t('Васкрсник', 'Vaskrsnik'),
      bg: t('Възкресник', 'Vazkresnik'),
      ka: t('აღდგომის გალობანი', 'Aghdgomis Galobani'),
      uk: t('Воскресник', 'Voskresnyk')
    },
    matchTokens: ['anastasimatarion', 'ἀναστασιματάριον']
  },
  {
    id: 'hieratikon',
    termEn: 'Hieratikon / Sluzhebnik',
    category: 'books',
    shortMeaning: 'Service book of the Divine Liturgies of Chrysostom, Basil, and Presanctified.',
    explanation: 'Pairs the priest’s prayers and litanies with the choir/chanter responses across the Eucharistic Liturgy.',
    etymology: 'Greek ἱερατικόν (hieratikon, “priestly book”).',
    usageExample: 'Great Litany responses and the Cherubic Hymn belong to the Divine Liturgy.',
    translations: {
      el: t('Ἱερατικόν', 'Hieratikon'),
      ru: t('Служебник', 'Sluzhebnik'),
      ar: t('كتاب القداس الإلهي', 'Kitab al-Quddas', true),
      ro: t('Liturghier', 'Liturghier'),
      sr: t('Служебник', 'Služebnik'),
      bg: t('Служебник', 'Sluzhebnik'),
      ka: t('კონდაკონი', 'Kondakoni'),
      uk: t('Служебник', 'Sluzhebnyk')
    },
    matchTokens: ['hieratikon', 'sluzhebnik', 'liturghier', 'ἱερατικόν']
  },

  // === HYMN GENRES (12) ===
  {
    id: 'apolytikion',
    termEn: 'Apolytikion / Troparion',
    category: 'genres',
    shortMeaning: 'Theme hymn summarizing a Sunday, Feast, or Saint.',
    explanation: 'Sung near the close of Vespers, early in Matins, and after the Small Entrance at Liturgy, the Apolytikion proclaims the theological heart of the day.',
    etymology: 'Greek ἀπολυτίκιον (“dismissal hymn”) / τροπάριον (“turning / stanza”).',
    usageExample: 'The Apolytikion of the Resurrection sets the tone for the entire week.',
    translations: {
      el: t('Ἀπολυτίκιον / Τροπάριον', 'Apolytikion / Troparion'),
      ru: t('Тропарь', 'Tropar'),
      ar: t('أبوليتيكيون / طروبارية', 'Abulitikiyun / Trubariya', true),
      ro: t('Tropar', 'Tropar'),
      sr: t('Тропар', 'Tropar'),
      bg: t('Тропар', 'Tropar'),
      ka: t('ტროპარი', 'Tropari'),
      uk: t('Тропар', 'Tropar')
    },
    matchTokens: ['apolytikion', 'troparion', 'tropar', 'ἀπολυτίκιον', 'тропарь']
  },
  {
    id: 'kontakion',
    termEn: 'Kontakion',
    category: 'genres',
    shortMeaning: 'Poetic sermon-hymn summarizing the feast’s spiritual meaning.',
    explanation: 'Once spanning twenty-four stanzas (as in St. Romanos the Melodist), today the opening Kontakion stanza is sung beside the Apolytikion and after Ode 6 of the Canon.',
    etymology: 'Greek κοντάκιον (kontos, “scroll rod”).',
    usageExample: 'To Thee the Champion Leader is the most famous Kontakion of the year.',
    translations: {
      el: t('Κοντάκιον', 'Kontakion'),
      ru: t('Кондак', 'Kondak'),
      ar: t('قنداق', 'Qundaq', true),
      ro: t('Condac', 'Condac'),
      sr: t('Кондак', 'Kondak'),
      bg: t('Кондак', 'Kondak'),
      ka: t('კონდაკი', 'Kondaki'),
      uk: t('Кондак', 'Kondak')
    },
    matchTokens: ['kontakion', 'kondak', 'condac', 'κοντάκιον', 'кондак']
  },
  {
    id: 'sticheron',
    termEn: 'Sticheron',
    category: 'genres',
    shortMeaning: 'Hymn sung immediately after a Psalm verse at Vespers or Matins.',
    explanation: 'Stichera weave poetry between verses of “Lord, I have cried” (Psalm 140) and “Let everything that breathes praise the Lord” (Psalms 148–150).',
    etymology: 'Greek στίχος (stichos, “line / verse”).',
    usageExample: 'Chant the ten stichera of Lord I Have Cried in the appointed mode.',
    translations: {
      el: t('Στιχηρόν', 'Sticheron'),
      ru: t('Стихира', 'Stikhira'),
      ar: t('ستيخيرة', 'Stikhira', true),
      ro: t('Stihiră', 'Stihiră'),
      sr: t('Стихира', 'Stihira'),
      bg: t('Стихира', 'Stikhira'),
      ka: t('დასდებელი / სტიქარონი', 'Dasdebeli'),
      uk: t('Стихира', 'Stykhyra')
    },
    matchTokens: ['sticheron', 'stichera', 'stikhira', 'στιχηρόν']
  },
  {
    id: 'theotokion',
    termEn: 'Theotokion',
    category: 'genres',
    shortMeaning: 'Hymn honoring the Virgin Mary, Mother of God.',
    explanation: 'Concludes almost every series of hymns after “Both now and ever,” anchoring every saint’s memory in the Incarnation.',
    etymology: 'From Θεοτόκος (Theotokos, “God-bearer”).',
    usageExample: 'After Both now, sing the Dogmatikon Theotokion in the weekly tone.',
    translations: {
      el: t('Θεοτοκίον', 'Theotokion'),
      ru: t('Богородичен', 'Bogorodichen'),
      ar: t('ثيؤطوكية (والدة الإله)', 'Thiyutukiya', true),
      ro: t('Născătoarea / Bogorodicina', 'Născătoarea'),
      sr: t('Богородичан', 'Bogorodičan'),
      bg: t('Богородичен', 'Bogorodichen'),
      ka: t('ღვთისმშობლისა', 'Ghvtismshoblisa'),
      uk: t('Богородичний', 'Bohorodychnyi')
    },
    matchTokens: ['theotokion', 'theotokos', 'bogorodichen', 'θεοτοκίον', 'богородичен', 'والدة']
  },
  {
    id: 'katavasia',
    termEn: 'Katavasia',
    category: 'genres',
    shortMeaning: 'Seasonal Heirmos sung jointly by both choirs descending to the center.',
    explanation: 'At Matins, after each Ode of the Canon, the choirs unite on the Katavasia of the current season (Christmas, Pascha, Elevation of the Cross, etc.).',
    etymology: 'Greek κατάβασις (katabasis, “going down / descending”).',
    usageExample: 'From November 21 to December 31 sing the Nativity Katavasias.',
    translations: {
      el: t('Καταβασία', 'Katavasia'),
      ru: t('Катавасия', 'Katavasiya'),
      ar: t('كاتافاسيا', 'Katafasiya', true),
      ro: t('Catavasie', 'Catavasie'),
      sr: t('Катавасија', 'Katavasija'),
      bg: t('Катавасия', 'Katavasiya'),
      ka: t('კატავასია', 'Katavasia'),
      uk: t('Катавасія', 'Katavasiya')
    },
    matchTokens: ['katavasia', 'catavasie', 'καταβασία']
  },
  {
    id: 'prokeimenon',
    termEn: 'Prokeimenon',
    category: 'genres',
    shortMeaning: 'Responsory Psalm refrain introducing Scripture readings.',
    explanation: 'Announced with its tone before the Epistle or Vespers readings, alternating between reader and choir.',
    etymology: 'Greek προκείμενον (prokeimenon, “that which lies before”).',
    usageExample: 'The Saturday evening Prokeimenon is always “The Lord is King” in Tone 6.',
    translations: {
      el: t('Προκείμενον', 'Prokeimenon'),
      ru: t('Прокимен', 'Prokimen'),
      ar: t('بروكيمنون (مقدمة الرسالة)', 'Brukiminun', true),
      ro: t('Prochimen', 'Prochimen'),
      sr: t('Прокимен', 'Prokimen'),
      bg: t('Прокимен', 'Prokimen'),
      ka: t('წარდგომა', 'Tsardgoma'),
      uk: t('Прокімен', 'Prokimen')
    },
    matchTokens: ['prokeimenon', 'prokimen', 'προκείμενον']
  },
  {
    id: 'akathist',
    termEn: 'Akathist Hymn',
    category: 'genres',
    shortMeaning: 'Devotional hymn chanted standing (“not sitting”), famously to the Theotokos.',
    explanation: 'Composed in 24 alphabetical oikoi and kontakia with the joyful refrain “Rejoice, O Bride Unwedded!” during the Salutations of Great Lent.',
    etymology: 'Greek ἀκάθιστος (a- “not” + kathistos “seated”).',
    usageExample: 'Stand during the Akathist Kontakion “To Thee the Champion Leader.”',
    translations: {
      el: t('Ἀκάθιστος Ὕμνος', 'Akathistos Ymnos'),
      ru: t('Акафист', 'Akafist'),
      ar: t('المديح (أكاثيستوس)', 'Al-Madih / Akathistus', true),
      ro: t('Acatist', 'Acatist'),
      sr: t('Акатист', 'Akatist'),
      bg: t('Акатист', 'Akatist'),
      ka: t('დაუჯდომელი', 'Daujdomeli'),
      uk: t('Акафіст', 'Akafist')
    },
    matchTokens: ['akathist', 'akathistos', 'akafist', 'ἀκάθιστος']
  },
  {
    id: 'polyeleos',
    termEn: 'Polyeleos',
    category: 'genres',
    shortMeaning: 'Festal Matins chanting of Psalms 134–135: “For His mercy endures forever.”',
    explanation: 'Called “much mercy” because the refrain echoes twenty-six times as the church lights are illuminated on Sundays and Great Feasts.',
    etymology: 'Greek πολύ (much) + ἔλεος (mercy).',
    usageExample: 'Hold a joyful steady Ison on the Polyeleos refrain.',
    translations: {
      el: t('Πολυέλεος', 'Polyeleos'),
      ru: t('Полиелей', 'Polieley'),
      ar: t('بولي إيلاوس (كثير الرحمة)', 'Buli-Ila’us', true),
      ro: t('Polieleu', 'Polieleu'),
      sr: t('Полијелеј', 'Polijelej'),
      bg: t('Полиелей', 'Polieley'),
      ka: t('მრავალმოწყალე', 'Mravalmotsqale'),
      uk: t('Полієлей', 'Poliyeley')
    },
    matchTokens: ['polyeleos', 'polieley', 'πολυέλεος']
  },
  {
    id: 'cheroubikon',
    termEn: 'Cherubic Hymn',
    category: 'genres',
    shortMeaning: 'Slow, solemn Great Entrance hymn mystically representing the Cherubim.',
    explanation: 'Invites the faithful to lay aside all earthly cares before receiving the King of All. Often the most melismatic chant in the Divine Liturgy.',
    etymology: 'From χερουβείμ (cherubim) — “We who mystically represent the Cherubim.”',
    usageExample: 'Pace the breath carefully during the long melismas of the Cherubic Hymn.',
    translations: {
      el: t('Χερουβικὸς Ὕμνος', 'Cherouvikos Ymnos'),
      ru: t('Херувимская песнь', 'Kheruvimskaya pesn'),
      ar: t('النشيد الشيروبيمي', 'Al-Nashid al-Shirubimi', true),
      ro: t('Heruvic', 'Heruvic'),
      sr: t('Херувимска песма', 'Heruvimska pesma'),
      bg: t('Херувимска песен', 'Kheruvimska pesen'),
      ka: t('ქერუბიმთა გალობა', 'Kerubimta Galoba'),
      uk: t('Херувимська пісня', 'Kheruvymska pisnya')
    },
    matchTokens: ['cherubic', 'cherouvikos', 'heruvic', 'χερουβικ']
  },
  {
    id: 'doxastikon',
    termEn: 'Doxastikon',
    category: 'genres',
    shortMeaning: 'Featured ornate hymn sung immediately after “Glory to the Father…”',
    explanation: 'Often written in slow sticheraric melody, crowning a set of stichera at Vespers or the Praises of Matins.',
    etymology: 'Greek δόξα (doxa, “glory”).',
    usageExample: 'The eleven Eothina are Matins Doxastika.',
    translations: {
      el: t('Δοξαστικόν', 'Doxastikon'),
      ru: t('Славник', 'Slavnik'),
      ar: t('ذوكصاستيكون (المجد)', 'Dhuksastikon', true),
      ro: t('Slava', 'Slava'),
      sr: t('Славник', 'Slavnik'),
      bg: t('Славник', 'Slavnik'),
      ka: t('დიდება (საგალობელი)', 'Dideba'),
      uk: t('Славник', 'Slavnyk')
    },
    matchTokens: ['doxastikon', 'slavnik', 'δοξαστικόν']
  },
  {
    id: 'megalynarion',
    termEn: 'Megalynarion',
    category: 'genres',
    shortMeaning: 'Magnifying hymn to the Theotokos sung after the Consecration (e.g., Axion Estin).',
    explanation: 'Replaces “It is truly meet” on Great Feasts with the Ninth Ode Heirmos celebrating Christ’s birth, baptism, transfiguration, or resurrection.',
    etymology: 'Greek μεγαλύνω (megalyno, “to magnify / extol”).',
    usageExample: 'During Pascha, “Shine, shine, O New Jerusalem” replaces Axion Estin.',
    translations: {
      el: t('Μεγαλυνάριον', 'Megalynarion'),
      ru: t('Задостойник / Величание', 'Zadostoynik / Velichanie'),
      ar: t('تعظيمية (ميغاليناريون)', 'Ta‘zimiya', true),
      ro: t('Axion / Mărimu-Te', 'Axion'),
      sr: t('Задостојник / Величаније', 'Zadostojnik'),
      bg: t('Задостойник / Величание', 'Zadostoynik'),
      ka: t('განდიდება / ღირს არს', 'Gandideba'),
      uk: t('Задостойник / Величання', 'Zadostoynyk')
    },
    matchTokens: ['megalynarion', 'axion', 'μεγαλυνάριον']
  },
  {
    id: 'trisagion',
    termEn: 'Trisagion (Thrice-Holy)',
    category: 'genres',
    shortMeaning: 'Ancient Trinitarian hymn: “Holy God, Holy Mighty, Holy Immortal.”',
    explanation: 'Sung three times plus “Glory / Both now” at almost every Orthodox service — replaced on Nativity, Theophany, and Pascha by “As many as have been baptized into Christ.”',
    etymology: 'Greek τρισάγιος (tris “thrice” + hagios “holy”).',
    usageExample: 'Learn the Trisagion in at least two traditions for Sunday Liturgy.',
    translations: {
      el: t('Τρισάγιος Ὕμνος', 'Trisagios Ymnos'),
      ru: t('Трисвятое', 'Trisvyatoe'),
      ar: t('التريصاجيون (قدوس الله)', 'Quddus Allah', true),
      ro: t('Trisaghion (Sfinte Dumnezeule)', 'Sfinte Dumnezeule'),
      sr: t('Трисвето', 'Trisveto'),
      bg: t('Трисвятое', 'Trisvyatoe'),
      ka: t('წმიდაო ღმერთო', 'Tsmidao Ghmerto'),
      uk: t('Трисвяте', 'Trysvyate')
    },
    matchTokens: ['trisagion', 'trisvyatoe', 'τρισάγιος', 'святый боже', 'قدوس الله']
  },

  // === SERVICES & PARTS (10) ===
  {
    id: 'vespers',
    termEn: 'Vespers',
    category: 'services',
    shortMeaning: 'Evening service opening the Orthodox liturgical day at sunset.',
    explanation: 'Moves from creation (Psalm 103) through penitence (Psalm 140) to the joy of Christ the Evening Light (Phos Hilaron) and Simeon’s song.',
    etymology: 'Greek Ἑσπερινός (hesperinos, “evening”).',
    usageExample: 'Great Vespers on Saturday evening introduces the new Weekly Tone.',
    translations: {
      el: t('Ἑσπερινός', 'Hesperinos'),
      ru: t('Вечерня', 'Vechernya'),
      ar: t('صلاة الغروب', 'Salat al-Ghurub', true),
      ro: t('Vecernie', 'Vecernie'),
      sr: t('Вечерње', 'Večernje'),
      bg: t('Вечерня', 'Vechernya'),
      ka: t('მწუხრი', 'Mtsukhri'),
      uk: t('Вечірня', 'Vechirnya')
    },
    matchTokens: ['vespers', 'hesperinos', 'vechernya', 'vecernie', 'ἑσπερινός']
  },
  {
    id: 'matins',
    termEn: 'Matins (Orthros)',
    category: 'services',
    shortMeaning: 'Morning service heralding the dawn of the Resurrection.',
    explanation: 'Includes the Six Psalms, God is the Lord, Kathismata, Polyeleos, the Canon, Praises, and Great Doxology.',
    etymology: 'Greek Ὄρθρος (orthros, “early dawn”).',
    usageExample: 'The 11 Eothina are chanted at the close of Sunday Matins.',
    translations: {
      el: t('Ὄρθρος', 'Orthros'),
      ru: t('Утреня', 'Utrenya'),
      ar: t('صلاة السحر', 'Salat al-Sahar', true),
      ro: t('Utrenie', 'Utrenie'),
      sr: t('Јутрење', 'Jutrenje'),
      bg: t('Утреня', 'Utrenya'),
      ka: t('ცისკარი', 'Tsiskari'),
      uk: t('Утреня', 'Utrenya')
    },
    matchTokens: ['matins', 'orthros', 'utrenya', 'ὄρθρος']
  },
  {
    id: 'liturgy',
    termEn: 'Divine Liturgy',
    category: 'services',
    shortMeaning: 'The Eucharistic gathering uniting heaven and earth in Christ.',
    explanation: 'Structured into the Liturgy of the Catechumens (litanies, antiphons, readings) and Liturgy of the Faithful (Cherubic Hymn, Anaphora, Communion).',
    etymology: 'Greek λειτουργία (leitourgia, “public work / corporate service”).',
    usageExample: 'The Trisagion precedes the Epistle reading at Divine Liturgy.',
    translations: {
      el: t('Θεία Λειτουργία', 'Theia Leitourgia'),
      ru: t('Божественная Литургия', 'Bozhestvennaya Liturgiya'),
      ar: t('القداس الإلهي', 'Al-Quddas al-Ilahi', true),
      ro: t('Sfânta Liturghie', 'Sfânta Liturghie'),
      sr: t('Света Литургија', 'Sveta Liturgija'),
      bg: t('Света Литургия', 'Sveta Liturgiya'),
      ka: t('საღმრთო ლიტურგია', 'Saghmrto Liturgia'),
      uk: t('Божественна Літургія', 'Bozhestvenna Liturhiya')
    },
    matchTokens: ['liturgy', 'leitourgia', 'λειτουργία', 'литургия']
  },
  {
    id: 'compline',
    termEn: 'Compline',
    category: 'services',
    shortMeaning: 'Nighttime prayer committing soul and body to God before sleep.',
    explanation: 'Small Compline is prayed on ordinary evenings; Great Compline shines during Great Lent with “God is with us” (Is. 8–9).',
    etymology: 'Greek ἀπόδειπνον (apodeipnon, “after supper”).',
    usageExample: 'Great Compline opens with solemn Isaiah verses in Plagal 2nd.',
    translations: {
      el: t('Ἀπόδειπνον', 'Apodeipnon'),
      ru: t('Повечерие', 'Povecherie'),
      ar: t('صلاة النوم', 'Salat al-Nawm', true),
      ro: t('Pavecerniță', 'Pavecerniță'),
      sr: t('Повечерје', 'Povečerje'),
      bg: t('Повечерие', 'Povecherie'),
      ka: t('სერობა', 'Seroba'),
      uk: t('Повечір’я', 'Povechirya')
    },
    matchTokens: ['compline', 'apodeipnon', 'povecherie']
  },
  {
    id: 'litany',
    termEn: 'Litany (Ektenia)',
    category: 'services',
    shortMeaning: 'Responsive series of petitions led by the deacon or priest.',
    explanation: 'The chanter responds gently and prayerfully (“Lord, have mercy,” “Grant this, O Lord,” “To Thee, O Lord”) without rushing the cadence.',
    etymology: 'Greek ἐκτενής (ektes / ektenes, “fervent, stretched out”).',
    usageExample: 'Vary the melody gently across the petitions of the Great Litany.',
    translations: {
      el: t('Συναπτή / Αἴτησις', 'Synapti / Aitisis'),
      ru: t('Ектения', 'Ekteniya'),
      ar: t('طلبة السلامة (إكتينيا)', 'Tilbat al-Salam', true),
      ro: t('Ectenie', 'Ectenie'),
      sr: t('Јектенија', 'Jektenija'),
      bg: t('Ектения', 'Ekteniya'),
      ka: t('კვერექსი', 'Kvereksi'),
      uk: t('Єктенія', 'Yekteniya')
    },
    matchTokens: ['litany', 'ektenia', 'synapti', 'ектения']
  },
  {
    id: 'phos_hilaron',
    termEn: 'Phos Hilaron',
    category: 'services',
    shortMeaning: 'Ancient 3rd-century evening hymn: “O Gladsome Light.”',
    explanation: 'Quoted already by St. Basil the Great as ancient, Phos Hilaron welcomes the sunset lamp as an icon of Christ the Unfading Light.',
    etymology: 'Greek φῶς ἱλαρόν (phos “light” + hilaron “joyful/gladsome”).',
    usageExample: 'Chant Phos Hilaron at the entrance of Great Vespers.',
    translations: {
      el: t('Φῶς ἱλαρόν', 'Phos Hilaron'),
      ru: t('Свете тихий', 'Svete tikhiy'),
      ar: t('يا نوراً بهياً', 'Ya Nuran Bahiyyan', true),
      ro: t('Lumină lină', 'Lumină lină'),
      sr: t('Свјете тихи', 'Svjete tihi'),
      bg: t('Свете тихий', 'Svete tikhiy'),
      ka: t('ნათელო მხიარულო', 'Natelo Mkhiarulo'),
      uk: t('Світе тихий', 'Svite tykhyi')
    },
    matchTokens: ['phos hilaron', 'gladsome light', 'svete tikhiy', 'φῶς ἱλαρόν']
  },
  {
    id: 'anaphora',
    termEn: 'Anaphora',
    category: 'services',
    shortMeaning: 'Central Eucharistic prayer (“A mercy of peace, a sacrifice of praise”).',
    explanation: 'The dialogue between clergy and chanters (“Lift up your hearts,” “We lift them up unto the Lord”) ascends into the Sanctus (“Holy, Holy, Holy”).',
    etymology: 'Greek ἀναφορά (anaphora, “lifting up / offering”).',
    usageExample: 'Respond warmly in unison to begin the Anaphora dialogue.',
    translations: {
      el: t('Ἁγία Ἀναφορά', 'Hagia Anaphora'),
      ru: t('Анафора / Евхаристический канон', 'Anafora'),
      ar: t('الأنافورا (الرفع الإلهي)', 'Al-Anafura', true),
      ro: t('Anafora', 'Anafora'),
      sr: t('Анафора', 'Anafora'),
      bg: t('Анафора', 'Anafora'),
      ka: t('ანაფორა', 'Anapora'),
      uk: t('Анафора', 'Anafora')
    },
    matchTokens: ['anaphora', 'ἀναφορά']
  },
  {
    id: 'doxology',
    termEn: 'Great Doxology',
    category: 'services',
    shortMeaning: 'Festal climax of Matins: “Glory to God in the highest.”',
    explanation: 'Sung slowly before the Sunday Divine Liturgy and on Great Feasts, culminating in the Trisagion Procession.',
    etymology: 'Greek δοξολογία (doxa “glory” + logos “word”).',
    usageExample: 'Every chanter learns at least one Great Doxology in the Tone of the Feast.',
    translations: {
      el: t('Μεγάλη Δοξολογία', 'Megali Doxologia'),
      ru: t('Великое славословие', 'Velikoe slavoslovie'),
      ar: t('الذوكصولوجيا الكبرى', 'Al-Dhuksulujiya al-Kubra', true),
      ro: t('Doxologia Mare', 'Doxologia Mare'),
      sr: t('Велико славословље', 'Veliko slavoslovlje'),
      bg: t('Велико славословие', 'Veliko slavoslovie'),
      ka: t('დიდებამაღალი', 'Didebamaghali'),
      uk: t('Велике славослов’я', 'Velyke slavoslovya')
    },
    matchTokens: ['doxology', 'doxologia', 'δοξολογία']
  },
  {
    id: 'kathisma',
    termEn: 'Kathisma',
    category: 'services',
    shortMeaning: 'One of twenty seated Psalter divisions (also a poetic hymn between them).',
    explanation: 'During long monastic services the faithful sit briefly while listening to Psalms divided into twenty Kathismata.',
    etymology: 'Greek κάθισμα (kathisma, “a sitting / seat”).',
    usageExample: 'On Saturday Vespers, chant “Blessed is the man” from Kathisma 1.',
    translations: {
      el: t('Κάθισμα', 'Kathisma'),
      ru: t('Кафизма', 'Kafizma'),
      ar: t('كاثيسما (جلوس)', 'Kathisma', true),
      ro: t('Catismă', 'Catismă'),
      sr: t('Катизма', 'Katizma'),
      bg: t('Катизма', 'Katizma'),
      ka: t('კათიზმა', 'Katizma'),
      uk: t('Кафізма', 'Kafizma')
    },
    matchTokens: ['kathisma', 'kafizma', 'κάθισμα']
  },
  {
    id: 'paraklesis',
    termEn: 'Paraklesis (Supplication)',
    category: 'services',
    shortMeaning: 'Intercessory chant service to the Theotokos or a Saint.',
    explanation: 'Chanted widely during the Dormition Fast (August 1–14) and in times of personal or parish need, marked by heartfelt refrains.',
    etymology: 'Greek παράκλησις (paraklesis, “consolation, urgent entreaty”).',
    usageExample: 'Practice the Small Paraklesis refrains in Plagal 4th.',
    translations: {
      el: t('Παράκλησις', 'Paraklesis'),
      ru: t('Молебен', 'Moleben'),
      ar: t('صلاة البراكليسي (الابتهال)', 'Al-Baraklisi', true),
      ro: t('Paraclis', 'Paraclis'),
      sr: t('Молебан', 'Moleban'),
      bg: t('Молебен канон', 'Moleben kanon'),
      ka: t('პარაკლისი', 'Paraklisi'),
      uk: t('Молебень', 'Moleben')
    },
    matchTokens: ['paraklesis', 'moleben', 'παράκλησις']
  },

  // === SACRED WORDS & ACCLAMATIONS (15) ===
  {
    id: 'kyrie_eleison',
    termEn: 'Lord, have mercy',
    category: 'acclamations',
    shortMeaning: 'The foundational Orthodox plea for God’s healing, compassionate grace.',
    explanation: 'Rather than a courtroom beg, “eleos” shares a root with olive oil (elaion) — asking Christ to pour healing balm over our lives.',
    etymology: 'Greek Κύριε ἐλέησον (Kyrie eleison); Church Slavonic Господи помилуй.',
    usageExample: 'Match the gentle downward cadence of each Kyrie eleison.',
    translations: {
      el: t('Κύριε, ἐλέησον', 'Kyrie, eleison'),
      ru: t('Господи, помилуй', 'Gospodi, pomiluy'),
      ar: t('يا ربُّ ارحَم', 'Ya Rabb irham', true),
      ro: t('Doamne miluiește', 'Doamne miluiește'),
      sr: t('Господе, помилуј', 'Gospode, pomiluj'),
      bg: t('Господи, помилуй', 'Gospodi, pomiluy'),
      ka: t('უფალო, შეგვიწყალენ', 'Upalo, shegvitsqalen'),
      uk: t('Господи, помилуй', 'Hospody, pomyluy')
    },
    matchTokens: ['lord, have mercy', 'kyrie eleison', 'gospodi pomiluy', 'κύριε', 'ἐλέησον', 'господи', 'помилуй', 'يا رب']
  },
  {
    id: 'alleluia',
    termEn: 'Alleluia',
    category: 'acclamations',
    shortMeaning: 'Hebrew acclamation meaning “Praise the Lord!”',
    explanation: 'Chanted joyfully before the Gospel, at the conclusion of Kathismata, and throughout Paschal and Lenten worship.',
    etymology: 'Hebrew הַלְּלוּ־יָהּ (Halleluyah) via Greek ἀλληλούια.',
    usageExample: 'Sing the triple Alleluia slowly before the Gospel reading.',
    translations: {
      el: t('Ἀλληλούια', 'Allilouia'),
      ru: t('Аллилуия', 'Alliluiya'),
      ar: t('هللويا', 'Halliluya', true),
      ro: t('Aliluia', 'Aliluia'),
      sr: t('Алилуја', 'Aliluja'),
      bg: t('Алилуя', 'Aliluya'),
      ka: t('ალილუია', 'Aliluia'),
      uk: t('Алилуя', 'Alyluya')
    },
    matchTokens: ['alleluia', 'allilouia', 'ἀλληλούια', 'аллилуия', 'هللويا']
  },
  {
    id: 'amen',
    termEn: 'Amen',
    category: 'acclamations',
    shortMeaning: '“Truly, so be it” — the congregation’s seal of consent.',
    explanation: 'Every liturgical prayer closes with the choir or people sealing it in Amen, making the prayer belong to the whole Body of Christ.',
    etymology: 'Hebrew אָמֵן (amen, “firm, faithful, true”) via Greek ἀμήν.',
    usageExample: 'Hold the Amen cleanly on the tonic after the priest’s blessing.',
    translations: {
      el: t('Ἀμήν', 'Amin'),
      ru: t('Аминь', 'Amin'),
      ar: t('آمين', 'Amin', true),
      ro: t('Amin', 'Amin'),
      sr: t('Амин', 'Amin'),
      bg: t('Амин', 'Amin'),
      ka: t('ამინ', 'Amin'),
      uk: t('Амінь', 'Amin')
    },
    matchTokens: ['amen', 'ἀμήν', 'аминь', 'آمين']
  },
  {
    id: 'doxa',
    termEn: 'Glory (Doxa)',
    category: 'acclamations',
    shortMeaning: 'Radiant divine splendor and honor — opens the Trinitarian doxology.',
    explanation: 'Appears in “Glory to the Father and to the Son and to the Holy Spirit,” dividing psalm verses from featured concluding hymns.',
    etymology: 'Greek δόξα (doxa); Slavonic слава (slava); Arabic مجد (majd); Georgian დიდება (dideba).',
    usageExample: 'Chant “Glory…” slightly lifted to signal the final featured hymn.',
    translations: {
      el: t('Δόξα', 'Doxa'),
      ru: t('Слава', 'Slava'),
      ar: t('المَجْدُ', 'Al-Majd', true),
      ro: t('Slavă / Mărire', 'Slavă'),
      sr: t('Слава', 'Slava'),
      bg: t('Слава', 'Slava'),
      ka: t('დიდება', 'Dideba'),
      uk: t('Слава', 'Slava')
    },
    matchTokens: ['glory', 'doxa', 'slava', 'δόξα', 'слава', 'المجد', 'დიდება']
  },
  {
    id: 'hagios',
    termEn: 'Holy (Hagios)',
    category: 'acclamations',
    shortMeaning: 'Set apart in divine purity, light, and transcendence.',
    explanation: 'Core word of the Trisagion and Sanctus echoing the vision of the Prophet Isaiah (Is. 6:3).',
    etymology: 'Greek ἅγιος (hagios); Slavonic святый (svyatyy); Arabic قدوس (quddus); Georgian წმიდა (tsmida).',
    usageExample: '“Holy God, Holy Mighty, Holy Immortal…”',
    translations: {
      el: t('Ἅγιος', 'Agios'),
      ru: t('Святый', 'Svyatyy'),
      ar: t('قُدُّوسٌ', 'Quddus', true),
      ro: t('Sfânt', 'Sfânt'),
      sr: t('Свети', 'Sveti'),
      bg: t('Свети', 'Sveti'),
      ka: t('წმიდა', 'Tsmida'),
      uk: t('Святий', 'Svyatyi')
    },
    matchTokens: ['holy', 'agios', 'hagios', 'ἅγιος', 'святый', 'قدوس', 'წმიდა']
  },
  {
    id: 'theotokos',
    termEn: 'Theotokos',
    category: 'acclamations',
    shortMeaning: '“Birth-giver of God” — Christological title affirmed at Ephesus (431).',
    explanation: 'Because the child born of Mary is truly God incarnate, the Church calls her Theotokos in every liturgy and prayer.',
    etymology: 'Greek Θεός (God) + τόκος (bearing/birth).',
    usageExample: '“Through the intercessions of the Theotokos, Savior, save us.”',
    translations: {
      el: t('Θεοτόκος', 'Theotokos'),
      ru: t('Богородица', 'Bogoroditsa'),
      ar: t('والدة الإله', 'Walidat al-Ilah', true),
      ro: t('Născătoare de Dumnezeu', 'Născătoare de Dumnezeu'),
      sr: t('Богородица', 'Bogorodica'),
      bg: t('Богородица', 'Bogoroditsa'),
      ka: t('ღვთისმშობელი', 'Ghvtismshobeli'),
      uk: t('Богородиця', 'Bohorodytsya')
    },
    matchTokens: ['theotokos', 'θεοτόκος', 'богородиц', 'mother of god', 'născătoare']
  },
  {
    id: 'christos_anesti',
    termEn: 'Christ is Risen!',
    category: 'acclamations',
    shortMeaning: 'The central Paschal proclamation of victory over death.',
    explanation: 'Sung hundreds of times during Bright Week and the forty days to Ascension, across every Orthodox language on earth.',
    etymology: 'Greek Χριστὸς ἀνέστη (Christos anesti).',
    usageExample: 'Practice Christ is Risen in Greek, Russian, Arabic, Romanian, Serbian, Bulgarian, Georgian, and Ukrainian!',
    translations: {
      el: t('Χριστὸς ἀνέστη', 'Christos anesti'),
      ru: t('Христос воскресе', 'Khristos voskrese'),
      ar: t('المسيحُ قام', 'Al-Masihu qam', true),
      ro: t('Hristos a înviat', 'Hristos a înviat'),
      sr: t('Христос васкрсе', 'Hristos vaskrse'),
      bg: t('Христос воскресе', 'Khristos voskrese'),
      ka: t('ქრისტე აღსდგა', 'Kriste aghsdga'),
      uk: t('Христос воскрес', 'Khrystos voskres')
    },
    matchTokens: ['christ is risen', 'christos anesti', 'voskrese', 'χριστὸς ἀνέστη', 'христос воскресе', 'المسيح']
  },
  {
    id: 'soson',
    termEn: 'Save us (Soson)',
    category: 'acclamations',
    shortMeaning: 'Plea to Christ for wholeness, rescue, and eternal life.',
    explanation: 'In biblical Greek, “save” (sozo) means both heal and deliver from death and brokenness.',
    etymology: 'Greek σῶσον (soson, from σῴζω); Slavonic спаси (spasi).',
    usageExample: '“O Son of God, Who arose from the dead, save us who sing to Thee.”',
    translations: {
      el: t('Σῶσον ἡμᾶς', 'Soson imas'),
      ru: t('Спаси нас', 'Spasi nas'),
      ar: t('خَلِّصنا', 'Khallisna', true),
      ro: t('Mântuiește-ne', 'Mântuiește-ne'),
      sr: t('Спаси нас', 'Spasi nas'),
      bg: t('Спаси ни', 'Spasi ni'),
      ka: t('გვაცხოვნენ ჩუენ', 'Gvatskhovnen chuen'),
      uk: t('Спаси нас', 'Spasy nas')
    },
    matchTokens: ['save us', 'save, o lord', 'soson', 'σῶσον', 'спаси']
  },
  {
    id: 'anastasis',
    termEn: 'Resurrection',
    category: 'acclamations',
    shortMeaning: 'Rising from death — the beating heart of every Orthodox Sunday.',
    explanation: 'Every Sunday is a “Little Pascha,” celebrated with Resurrectional hymns across all eight tones.',
    etymology: 'Greek ἀνάστασις (ana “up” + stasis “standing”).',
    usageExample: '“By Your Resurrection, grant us great mercy.”',
    translations: {
      el: t('Ἀνάστασις', 'Anastasis'),
      ru: t('Воскресение', 'Voskresenie'),
      ar: t('القيامة', 'Al-Qiyama', true),
      ro: t('Înviere', 'Înviere'),
      sr: t('Васкрсење', 'Vaskrsenje'),
      bg: t('Възкресение', 'Vazkresenie'),
      ka: t('აღდგომა', 'Aghdgoma'),
      uk: t('Воскресіння', 'Voskresinnya')
    },
    matchTokens: ['resurrection', 'anastasis', 'ἀνάστασις', 'воскресен']
  },
  {
    id: 'eonia',
    termEn: 'Memory Eternal',
    category: 'acclamations',
    shortMeaning: 'Prayer that the departed rest forever in God’s living remembrance.',
    explanation: 'Closed with three swelling repetitions at the end of funerals and memorials — not mere nostalgia, but eternal life in God.',
    etymology: 'Greek αἰωνία ἡ μνήμη (aionia i mnimi); Slavonic вечная память.',
    usageExample: 'Maintain a calm, reverent crescendo across the three repetitions.',
    translations: {
      el: t('Αἰωνία ἡ μνήμη', 'Eonia i mnimi'),
      ru: t('Вечная память', 'Vechnaya pamyat'),
      ar: t('ليكن ذكرُهُ مؤبداً', 'Liyakun dhikruhu mu’abbadan', true),
      ro: t('Veșnică pomenire', 'Veșnică pomenire'),
      sr: t('Вечнаја памјат', 'Večnaja pamjat'),
      bg: t('Вечна памет', 'Vechna pamet'),
      ka: t('საუკუნო ხსენება', 'Saukuno khseneba'),
      uk: t('Вічная пам’ять', 'Vichnaya pamyat')
    },
    matchTokens: ['memory eternal', 'eternal memory', 'αἰωνία', 'вечная память']
  },
  {
    id: 'axion',
    termEn: 'It Is Truly Meet',
    category: 'acclamations',
    shortMeaning: 'Beloved Marian hymn revealed, by tradition, to a monk on Mount Athos.',
    explanation: 'Chanted after the Eucharistic Consecration in St. John Chrysostom’s Liturgy, magnifying the Theotokos as “more honorable than the Cherubim.”',
    etymology: 'Greek ἄξιόν ἐστιν (axion estin, “worthy / fitting it is”).',
    usageExample: 'Tone 8 Axion Estin is one of the first chants learned by every parish choir.',
    translations: {
      el: t('Ἄξιόν ἐστιν', 'Axion estin'),
      ru: t('Достойно есть', 'Dostoyno yest'),
      ar: t('بِواجبِ الاستئِهال', 'Bi-wajib al-isti’hal', true),
      ro: t('Cuvine-se cu adevărat', 'Cuvine-se cu adevărat'),
      sr: t('Достојно јест', 'Dostojno jest'),
      bg: t('Достойно ест', 'Dostoyno est'),
      ka: t('ღირს არს ჭეშმარიტად', 'Ghirs ars cheshmaritad'),
      uk: t('Достойно є', 'Dostoyno ye')
    },
    matchTokens: ['truly meet', 'axion estin', 'dostoyno', 'ἄξιόν', 'достойно']
  },
  {
    id: 'parakletos',
    termEn: 'Comforter (Paraclete)',
    category: 'acclamations',
    shortMeaning: 'Title of the Holy Spirit: “Advocate, Consoler, called alongside.”',
    explanation: 'Opens “O Heavenly King,” chanted from Pentecost through the following Pascha to invoke the Spirit before every prayer.',
    etymology: 'Greek Παράκλητος (parakletos, “one called to stand beside”).',
    usageExample: '“O Heavenly King, the Comforter, the Spirit of Truth…”',
    translations: {
      el: t('Παράκλητος', 'Paraklitos'),
      ru: t('Утешитель', 'Uteshitel'),
      ar: t('المُعَزّي', 'Al-Mu‘azzi', true),
      ro: t('Mângâietorul', 'Mângâietorul'),
      sr: t('Утешитељ', 'Utešitelj'),
      bg: t('Утешител', 'Uteshitel'),
      ka: t('ნუგეშინისმცემელი', 'Nugeshinismtsemeli'),
      uk: t('Утішитель', 'Utishytel')
    },
    matchTokens: ['comforter', 'paraklitos', 'heavenly king', 'παράκλητε', 'утешителю']
  },
  {
    id: 'soter',
    termEn: 'Savior / Deliverer',
    category: 'acclamations',
    shortMeaning: 'Christ as healer and rescuer of humanity from sin and death.',
    explanation: 'Echoes through almost every troparion and litany across the Church year.',
    etymology: 'Greek Σωτήρ (Soter); Slavonic Спаситель (Spasitel).',
    usageExample: '“O Savior, save us” closes the Antiphons of the Divine Liturgy.',
    translations: {
      el: t('Σωτήρ', 'Sotir'),
      ru: t('Спаситель', 'Spasitel'),
      ar: t('المُخَلِّص', 'Al-Mukhallis', true),
      ro: t('Mântuitorul', 'Mântuitorul'),
      sr: t('Спаситељ', 'Spasitelj'),
      bg: t('Спасител', 'Spasitel'),
      ka: t('მაცხოვარი', 'Matskhovari'),
      uk: t('Спаситель', 'Spasytel')
    },
    matchTokens: ['savior', 'saviour', 'σωτήρ', 'спаситель']
  },
  {
    id: 'philanthropos',
    termEn: 'Lover of Mankind',
    category: 'acclamations',
    shortMeaning: 'Classic Orthodox closing title of God: deep, tender love for humanity.',
    explanation: 'Because God is “good and loves mankind” (philanthropos), Orthodox liturgy frames repentance as homecoming rather than fear.',
    etymology: 'Greek φίλος (love/friend) + ἄνθρωπος (humanity).',
    usageExample: 'Priestly exclamations continually conclude “…for Thou art a good God Who lovest mankind.”',
    translations: {
      el: t('Φιλάνθρωπος', 'Philanthropos'),
      ru: t('Человеколюбец', 'Chelovekolyubets'),
      ar: t('المُحِبُّ البَشَر', 'Al-Muhibb al-Bashar', true),
      ro: t('Iubitorule de oameni', 'Iubitorule de oameni'),
      sr: t('Човекољубац', 'Čovekoljubac'),
      bg: t('Човеколюбец', 'Chovekolyubets'),
      ka: t('კაცთმოყვარე', 'Katstmoqvare'),
      uk: t('Чоловіколюбець', 'Cholovikolyubets')
    },
    matchTokens: ['lover of mankind', 'philanthropos', 'φιλάνθρωπ', 'человеколюбец']
  },
  {
    id: 'mercy',
    termEn: 'Mercy (Eleos)',
    category: 'acclamations',
    shortMeaning: 'Warm, steadfast loving-kindness and healing compassion.',
    explanation: 'Used in “great mercy,” “A mercy of peace,” and Psalm 135 — always carrying hope and healing.',
    etymology: 'Greek ἔλεος (eleos); Slavonic милость (milost); Arabic رحمة (rahma); Georgian წყალობა (tsqaloba).',
    usageExample: '“For His mercy endures forever.”',
    translations: {
      el: t('Ἔλεος', 'Eleos'),
      ru: t('Милость', 'Milost'),
      ar: t('رَحْمَة', 'Rahma', true),
      ro: t('Milă', 'Milă'),
      sr: t('Милост', 'Milost'),
      bg: t('Милост', 'Milost'),
      ka: t('წყალობა', 'Tsqaloba'),
      uk: t('Милість', 'Mylist')
    },
    matchTokens: ['mercy', 'eleos', 'ἔλεος', 'милость', 'رحمة']
  },
  {
    id: 'pax',
    termEn: 'Peace (Eirene)',
    category: 'acclamations',
    shortMeaning: 'Wholeness and reconciliation in Christ — “In peace let us pray.”',
    explanation: 'Opens the Great Litany and the Anaphora (“A mercy of peace”) and echoes in the priest’s greeting “Peace be to all.”',
    etymology: 'Greek εἰρήνη (eirene); Slavonic мир (mir); Arabic سلام (salam); Georgian მშვიდობა (mshvidoba).',
    usageExample: '“In peace, let us pray to the Lord.”',
    translations: {
      el: t('Εἰρήνη', 'Irini'),
      ru: t('Мир', 'Mir'),
      ar: t('سَلَام', 'Salam', true),
      ro: t('Pace', 'Pace'),
      sr: t('Мир', 'Mir'),
      bg: t('Мир', 'Mir'),
      ka: t('მშვიდობა', 'Mshvidoba'),
      uk: t('Мир', 'Myr')
    },
    matchTokens: ['peace', 'eirene', 'εἰρήνη', 'мир', 'سلام']
  }
];

export const GLOSSARY_MAP: Record<string, GlossaryEntry> = Object.fromEntries(
  GLOSSARY.map((g) => [g.id, g])
);

export interface TextSegment {
  text: string;
  glossaryId?: string;
}

const MATCH_PAIRS: Array<{ token: string; id: string }> = GLOSSARY.flatMap((entry) =>
  entry.matchTokens.map((tok) => ({ token: tok.toLowerCase(), id: entry.id }))
).sort((a, b) => b.token.length - a.token.length);

/**
 * Scan any English, Greek, Russian, Arabic, Romanian, Serbian, Bulgarian, Georgian, or Ukrainian
 * text and split into plain segments + tappable glossary-linked segments.
 */
export function annotateTextWithGlossary(text: string): TextSegment[] {
  if (!text) return [];
  const lower = text.toLowerCase();
  const hits: Array<{ start: number; end: number; id: string }> = [];

  for (const { token, id } of MATCH_PAIRS) {
    if (token.length < 3) continue;
    let from = 0;
    while (from < lower.length) {
      const idx = lower.indexOf(token, from);
      if (idx === -1) break;
      const end = idx + token.length;
      // Avoid matching mid-ASCII word
      const before = idx > 0 ? lower[idx - 1] : ' ';
      const after = end < lower.length ? lower[end] : ' ';
      const isAsciiWord = /^[a-z0-9]+$/.test(token);
      if (isAsciiWord && (/[a-z0-9]/.test(before) || /[a-z0-9]/.test(after))) {
        from = idx + 1;
        continue;
      }
      if (!hits.some((h) => idx < h.end && end > h.start)) {
        hits.push({ start: idx, end, id });
      }
      from = end;
    }
  }

  if (hits.length === 0) return [{ text }];
  hits.sort((a, b) => a.start - b.start);

  const out: TextSegment[] = [];
  let cursor = 0;
  for (const h of hits) {
    if (h.start > cursor) out.push({ text: text.slice(cursor, h.start) });
    out.push({ text: text.slice(h.start, h.end), glossaryId: h.id });
    cursor = h.end;
  }
  if (cursor < text.length) out.push({ text: text.slice(cursor) });
  return out;
}
