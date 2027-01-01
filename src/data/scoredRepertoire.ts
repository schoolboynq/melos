import { attachNeumes } from '../music/formulaEngine';
import type { ChantNote, ChantScore, HarmonyNote, IsonSpan, LocalizedText, TraditionSetting } from '../types/chant';

const L = (script: string, translit?: string, rtl = false): LocalizedText =>
  rtl ? { script, translit, rtl: true } : { script, translit };

type RawPhrase = Array<[degree: number, beats: number, syllable: string, accent?: boolean]>;

function makeNotes(phrases: RawPhrase[]): ChantNote[] {
  const out: ChantNote[] = [];
  phrases.forEach((p, phraseIndex) => {
    p.forEach(([degree, beats, syllable, accent]) => {
      out.push({ degree, beats, syllable, phraseIndex, accent });
    });
  });
  return attachNeumes(out);
}

function makeByz(
  tone: number,
  genus: TraditionSetting['genus'],
  baseDegree: number,
  bpm: number,
  styleLabel: string,
  phrases: RawPhrase[],
  ison: IsonSpan[]
): TraditionSetting {
  return {
    tuningSystem: 'moria72',
    genus,
    bpm,
    tone,
    baseDegree,
    notes: makeNotes(phrases),
    ison,
    styleLabel,
    settingType: 'scored'
  };
}

function makeSlav(
  tone: number,
  bpm: number,
  styleLabel: string,
  phrases: RawPhrase[],
  ison: IsonSpan[]
): TraditionSetting {
  return {
    tuningSystem: 'equal12',
    genus: 'equal12',
    bpm,
    tone,
    baseDegree: 0,
    notes: makeNotes(phrases),
    ison,
    styleLabel,
    settingType: 'scored'
  };
}

function makeGeorgian(
  tone: number,
  bpm: number,
  styleLabel: string,
  phrases: RawPhrase[],
  bass: IsonSpan[],
  midOffsets: number[] = [-2]
): TraditionSetting {
  const notes = makeNotes(phrases);
  let cursor = 0;
  const middleVoice: HarmonyNote[] = notes.map((n, i) => {
    const startBeat = cursor;
    cursor += n.beats;
    const off = midOffsets[i % midOffsets.length];
    return { startBeat, durationBeats: n.beats, degree: Math.max(0, n.degree + off) };
  });
  return {
    tuningSystem: 'georgianJust',
    genus: 'georgianJust',
    bpm,
    tone,
    baseDegree: 0,
    notes,
    ison: bass,
    middleVoice,
    styleLabel,
    settingType: 'scored'
  };
}

export const SCORED_REPERTOIRE: ChantScore[] = [
  // 1. CHRIST IS RISEN (Pentecostarion, Tone 5 / Plagal 1st — FULL 8-LANGUAGE SHOWCASE!)
  {
    id: 'christ-is-risen',
    title: {
      en: 'Christ is Risen (Paschal Troparion)',
      el: L('Χριστὸς ἀνέστη', 'Christos anesti'),
      ru: L('Христос воскресе', 'Khristos voskrese'),
      ar: L('المسيحُ قام', 'Al-Masihu qam', true),
      ro: L('Hristos a înviat', 'Hristos a înviat'),
      sr: L('Христос васкрсе', 'Hristos vaskrse'),
      bg: L('Христос воскресе', 'Khristos voskrese'),
      ka: L('ქრისტე აღსდგა', 'Kriste aghsdga'),
      uk: L('Христос воскрес', 'Khrystos voskres')
    },
    book: 'pentecostarion',
    section: 'Pascha · Bright Week',
    genre: 'troparion',
    tone: 5,
    settingType: 'scored',
    text: {
      en: 'Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life!',
      el: L(
        'Χριστὸς ἀνέστη ἐκ νεκρῶν, θανάτῳ θάνατον πατήσας, καὶ τοῖς ἐν τοῖς μνήμασι ζωὴν χαρισάμενος.',
        'Christos anesti ek nekron, thanato thanaton patisas, kai tis en tis mnimasi zoin charisamenos.'
      ),
      ru: L(
        'Христос воскресе из мертвых, смертию смерть поправ, и сущим во гробех живот даровав.',
        'Khristos voskrese iz mertvykh, smertiyu smert poprav, i sushchim vo grobekh zhivot darovav.'
      ),
      ar: L(
        'المسيحُ قامَ من بين الأموات، ووطئَ الموتَ بالموت، ووهبَ الحياةَ للذين في القبور.',
        'Al-Masihu qama min bayn al-amwat, wa wati’a al-mawta bil-mawt, wa wahaba al-hayata lil-ladhina fil-qubur.',
        true
      ),
      ro: L(
        'Hristos a înviat din morți, cu moartea pe moarte călcând, și celor din morminte viață dăruindu-le.',
        'Hristos a înviat din morți, cu moartea pe moarte călcând, și celor din morminte viață dăruindu-le.'
      ),
      sr: L(
        'Христос васкрсе из мртвих, смрћу смрт уништи, и свима у гробовима живот дарова.',
        'Hristos vaskrse iz mrtvih, smrću smrt uništi, i svima u grobovima život darova.'
      ),
      bg: L(
        'Христос воскресе от мъртвите, със смъртта Си смъртта победи и на тия, които са в гробовете, живот дарува.',
        'Khristos voskrese ot martvite, sas smartta Si smartta pobedi i na tiya, koito sa v grobovete, zhivot daruva.'
      ),
      ka: L(
        'ქრისტე აღსდგა მკვდრეთით, სიკვდილითა სიკვდილისა დამთრგუნველი, და საფლავების შინათა ცხოვრების მიმნიჭებელი.',
        'Kriste aghsdga mkvdretit, sikvdilita sikvdilisa damtrgunveli, da saplavebis shinata tskhovrebis mimnichebeli.'
      ),
      uk: L(
        'Христос воскрес із мертвих, смертю смерть подолав, і тим, що в гробах, життя дарував.',
        'Khrystos voskres iz mertvykh, smertyu smert podolav, i tym, shcho v hrobakh, zhyttya daruvav.'
      )
    },
    featuredTerms: ['christos_anesti', 'pentecostarion', 'anastasis', 'ison'],
    source: 'Traditional Paschal Setting (8 Pan-Orthodox Languages)',
    settings: {
      'byzantine-greek': makeByz(5, 'diatonic', 1, 102, 'Byzantine Plagal 1st (Classic)', [
        [[1, 1, 'Chri-'], [2, 1, 'stos'], [3, 2, 'a-', true], [4, 2, 'ne-', true], [3, 1, 'sti'], [2, 1, 'ek'], [1, 2, 'ne-'], [1, 2, 'kron', true]],
        [[1, 1, 'tha-'], [2, 1, 'na-'], [3, 1, 'to'], [4, 2, 'tha-', true], [3, 1, 'na-'], [2, 1, 'ton'], [3, 1, 'pa-'], [2, 1, 'ti-'], [1, 2, 'sas', true]],
        [[1, 1, 'kai'], [2, 1, 'tis'], [3, 1, 'en'], [4, 1, 'tis'], [5, 2, 'mni-', true], [4, 1, 'ma-'], [3, 1, 'si']],
        [[2, 1, 'zo-'], [3, 1, 'in'], [4, 1, 'cha-'], [3, 1, 'ri-'], [2, 1, 'sa-'], [1, 1, 'me-'], [1, 3, 'nos.', true]]
      ], [
        { startBeat: 0, durationBeats: 12, degree: 1, label: 'Pa' },
        { startBeat: 12, durationBeats: 11, degree: 1, label: 'Pa' },
        { startBeat: 23, durationBeats: 8, degree: 4, label: 'Di' },
        { startBeat: 31, durationBeats: 9, degree: 1, label: 'Pa' }
      ]),
      'russian-obikhod': makeSlav(5, 104, 'Russian Znamenny / Obikhod', [
        [[0, 1, 'Khri-'], [2, 1, 'stos'], [4, 2, 'vos-', true], [3, 1, 'kre-'], [2, 1, 'se'], [0, 1, 'iz'], [2, 1, 'mert-'], [2, 2, 'vykh', true]],
        [[2, 1, 'smer-'], [3, 1, 'ti-'], [4, 2, 'yu', true], [3, 1, 'smert'], [2, 1, 'po-'], [1, 2, 'prav', true]],
        [[0, 1, 'i'], [2, 1, 'sush-'], [3, 1, 'chim'], [4, 2, 'vo', true], [5, 1, 'gro-'], [4, 1, 'bekh']],
        [[3, 1, 'zhi-'], [2, 1, 'vot'], [1, 1, 'da-'], [0, 1, 'ro-'], [0, 3, 'vav.', true]]
      ], [
        { startBeat: 0, durationBeats: 10, degree: 0, label: 'Do' },
        { startBeat: 10, durationBeats: 8, degree: -3, label: 'Sol,' },
        { startBeat: 18, durationBeats: 7, degree: 0, label: 'Do' },
        { startBeat: 25, durationBeats: 7, degree: 0, label: 'Do' }
      ]),
      'georgian-galoba': makeGeorgian(5, 86, 'Georgian Kartuli Galoba (3-Voice)', [
        [[0, 1, 'Kri-'], [2, 1, 'ste'], [4, 2, 'agh-', true], [4, 1, 'sdga'], [3, 1, 'mkvd-'], [2, 2, 're-', true], [2, 2, 'tit']],
        [[2, 1, 'sikv-'], [3, 1, 'di-'], [4, 2, 'li-', true], [3, 1, 'ta'], [2, 1, 'dam-'], [1, 1, 'trgun-'], [0, 2, 've-li']],
        [[2, 1, 'tskhov-'], [3, 1, 're-'], [4, 1, 'bis'], [3, 1, 'mim-'], [2, 1, 'ni-'], [1, 1, 'che-'], [0, 3, 'be-li.', true]]
      ], [
        { startBeat: 0, durationBeats: 10, degree: 0, label: 'Bani Do' },
        { startBeat: 10, durationBeats: 9, degree: -2, label: 'Bani La,' },
        { startBeat: 19, durationBeats: 9, degree: 0, label: 'Bani Do' }
      ], [-2, -2, -3])
    }
  },

  // 2. TRISAGION (Horologion — Tone 2 / Obikhod — 8 Languages!)
  {
    id: 'trisagion',
    title: {
      en: 'Trisagion (Holy God)',
      el: L('Τρισάγιος Ὕμνος', 'Trisagios Ymnos'),
      ru: L('Трисвятое', 'Trisvyatoe'),
      ar: L('قدوس الله', 'Quddus Allah', true),
      ro: L('Sfinte Dumnezeule', 'Sfinte Dumnezeule'),
      sr: L('Трисвето', 'Trisveto'),
      bg: L('Трисвятое', 'Trisvyatoe'),
      ka: L('წმიდაო ღმერთო', 'Tsmidao Ghmerto'),
      uk: L('Трисвяте', 'Trysvyate')
    },
    book: 'horologion',
    section: 'Daily Offices & Divine Liturgy',
    genre: 'hymn',
    tone: 2,
    settingType: 'scored',
    text: {
      en: 'Holy God, Holy Mighty, Holy Immortal, have mercy on us.',
      el: L('Ἅγιος ὁ Θεός, Ἅγιος Ἰσχυρός, Ἅγιος Ἀθάνατος, ἐλέησον ἡμᾶς.', 'Agios o Theos, Agios Ischyros, Agios Athanatos, eleison imas.'),
      ru: L('Святый Боже, Святый Крепкий, Святый Безсмертный, помилуй нас.', 'Svyatyy Bozhe, Svyatyy Krepkiy, Svyatyy Bezsmertnyy, pomiluy nas.'),
      ar: L('قدوسٌ الله، قدوسٌ القويّ، قدوسٌ الذي لا يموت، ارحمنا.', 'Quddusun Allah, Quddusun al-Qawi, Quddusun alladhi la yamut, irhamna.', true),
      ro: L('Sfinte Dumnezeule, Sfinte tare, Sfinte fără de moarte, miluiește-ne pe noi.', 'Sfinte Dumnezeule, Sfinte tare, Sfinte fără de moarte, miluiește-ne pe noi.'),
      sr: L('Свети Боже, Свети Крепки, Свети Бесмртни, помилуј нас.', 'Sveti Bože, Sveti Krepki, Sveti Besmrtni, pomiluj nas.'),
      bg: L('Светий Боже, Светий Крепкий, Светий Безсмъртний, помилуй нас.', 'Svetiy Bozhe, Svetiy Krepkiy, Svetiy Bezsmartniy, pomiluy nas.'),
      ka: L('წმიდაო ღმერთო, წმიდაო ძლიერო, წმიდაო უკვდავო, შეგვიწყალენ ჩუენ.', 'Tsmidao Ghmerto, Tsmidao Dzliero, Tsmidao Ukvdavo, shegvitsqalen chuen.'),
      uk: L('Святий Боже, Святий Кріпкий, Святий Безсмертний, помилуй нас.', 'Svyatyi Bozhe, Svyatyi Kripkyi, Svyatyi Bezsmertnyi, pomyluy nas.')
    },
    featuredTerms: ['trisagion', 'hagios', 'kyrie_eleison', 'horologion'],
    source: 'Traditional Pan-Orthodox Trisagion',
    settings: {
      'byzantine-greek': makeByz(2, 'softChromatic', 4, 88, 'Byzantine Tone 2 (Soft Chromatic)', [
        [[4, 1, 'Ho-'], [5, 1, 'ly'], [4, 2, 'God,', true]],
        [[4, 1, 'Ho-'], [5, 1, 'ly'], [6, 1, 'Migh-'], [5, 1, 'ty,']],
        [[4, 1, 'Ho-'], [5, 1, 'ly'], [4, 1, 'Im-'], [3, 1, 'mor-'], [2, 2, 'tal,', true]],
        [[3, 1, 'have'], [4, 1, 'mer-'], [3, 1, 'cy'], [2, 1, 'on'], [4, 3, 'us.', true]]
      ], [
        { startBeat: 0, durationBeats: 8, degree: 4, label: 'Di' },
        { startBeat: 8, durationBeats: 6, degree: 2, label: 'Vou' },
        { startBeat: 14, durationBeats: 7, degree: 4, label: 'Di' }
      ]),
      'russian-obikhod': makeSlav(2, 86, 'Russian Liturgical Trisagion', [
        [[0, 1, 'Svya-'], [2, 1, 'tyy'], [4, 2, 'Bo-zhe,', true]],
        [[4, 1, 'Svya-'], [5, 1, 'tyy'], [4, 1, 'Krep-'], [2, 1, 'kiy,']],
        [[2, 1, 'Svya-'], [3, 1, 'tyy'], [2, 1, 'Bez-'], [1, 1, 'smert-'], [0, 2, 'nyy,', true]],
        [[1, 1, 'po-'], [2, 1, 'mi-'], [1, 1, 'luy'], [0, 3, 'nas.', true]]
      ], [
        { startBeat: 0, durationBeats: 8, degree: 0, label: 'Do' },
        { startBeat: 8, durationBeats: 6, degree: -3, label: 'Sol,' },
        { startBeat: 14, durationBeats: 6, degree: 0, label: 'Do' }
      ]),
      'georgian-galoba': makeGeorgian(2, 78, 'Georgian Tsmidao Ghmerto (3-Voice)', [
        [[2, 1, 'Tsmi-'], [3, 1, 'dao'], [4, 2, 'Ghmer-to,', true]],
        [[4, 1, 'Tsmi-'], [5, 1, 'dao'], [4, 1, 'Dzlie-'], [2, 1, 'ro,']],
        [[2, 1, 'Tsmi-'], [3, 1, 'dao'], [2, 1, 'Ukv-'], [1, 2, 'da-vo,', true]],
        [[1, 1, 'sheg-'], [2, 1, 'vi-'], [1, 1, 'tsqa-'], [0, 3, 'len.', true]]
      ], [
        { startBeat: 0, durationBeats: 8, degree: 0, label: 'Bani Do' },
        { startBeat: 8, durationBeats: 5, degree: -2, label: 'Bani La,' },
        { startBeat: 13, durationBeats: 6, degree: 0, label: 'Bani Do' }
      ])
    }
  },

  // 3. PHOS HILARON (Horologion — Vespers)
  {
    id: 'phos-hilaron',
    title: {
      en: 'Phos Hilaron (O Gladsome Light)',
      el: L('Φῶς ἱλαρόν', 'Phos Hilaron'),
      ru: L('Свете тихий', 'Svete tikhiy'),
      ar: L('يا نوراً بهياً', 'Ya Nuran Bahiyyan', true),
      ro: L('Lumină lină', 'Lumină lină'),
      sr: L('Свјете тихи', 'Svjete tihi'),
      bg: L('Свете тихий', 'Svete tikhiy'),
      ka: L('ნათელო მხიარულო', 'Natelo Mkhiarulo'),
      uk: L('Світе тихий', 'Svite tykhyi')
    },
    book: 'horologion',
    section: 'Great Vespers · Entrance',
    genre: 'hymn',
    tone: 1,
    settingType: 'scored',
    text: {
      en: 'O Gladsome Light of the holy glory of the immortal Father, heavenly, holy, blessed, Jesus Christ.',
      el: L('Φῶς ἱλαρὸν ἁγίας δόξης, ἀθανάτου Πατρός, οὐρανίου, ἁγίου, μάκαρος, Ἰησοῦ Χριστέ.', 'Phos hilaron agias doxis, athanatou Patros, ouraniou, agiou, makaros, Iisou Christe.'),
      ru: L('Свете тихий святыя славы, Безсмертнаго Отца Небеснаго, Святаго, Блаженнаго, Иисусе Христе.', 'Svete tikhiy svyatyya slavy, Bezsmertnago Ottsa Nebesnago, Svyatago, Blazhennago, Iisuse Khriste.'),
      ar: L('يا نوراً بهياً لقدس مجد الآب الذي لا يموت، السماوي، القدوس، المغبوط، يا يسوع المسيح.', 'Ya nuran bahiyyan li-quds majd al-Ab alladhi la yamut, al-samawi, al-quddus, al-maghbut, ya Yasu‘ al-Masih.', true),
      ro: L('Lumină lină a sfintei slave a Tatălui ceresc, Celui fără de moarte, a Sfântului, Fericitului, Iisuse Hristoase.', 'Lumină lină a sfintei slave...'),
      sr: L('Свјете тихи свете славе бесмртнога Оца небескога, Светога, Блаженога, Исусе Христе.', 'Svjete tihi svete slave...'),
      bg: L('Свете тихий на светата слава на Безсмъртния Отец Небесен, Светия, Блажения, Иисусе Христе.', 'Svete tikhiy na svetata slava...'),
      ka: L('ნათელო მხიარულო, წმიდისა დიდებისა უკუდავისა მამისა ზეცათასა, წმიდისა, ნეტარისა, იესუ ქრისტე.', 'Natelo mkhiarulo, tsmidisa didebisa...'),
      uk: L('Світе тихий святої слави Безсмертного Отця Небесного, Святого, Блаженного, Ісусе Христе.', 'Svite tykhyi svyatoyi slavy...')
    },
    featuredTerms: ['phos_hilaron', 'vespers', 'doxa', 'hagios'],
    source: 'Traditional Ancient Evening Hymn',
    settings: {
      'byzantine-greek': makeByz(1, 'diatonic', 1, 90, 'Byzantine Ancient Mode 1', [
        [[1, 2, 'O', true], [2, 1, 'glad-'], [3, 1, 'some'], [4, 2, 'Light', true]],
        [[4, 1, 'of'], [4, 1, 'the'], [5, 1, 'ho-'], [4, 1, 'ly'], [3, 1, 'glo-'], [2, 2, 'ry', true]],
        [[2, 1, 'of'], [3, 1, 'the'], [4, 1, 'im-'], [3, 1, 'mor-'], [2, 1, 'tal'], [1, 2, 'Fa-ther', true]],
        [[1, 1, 'Je-'], [2, 1, 'sus'], [1, 3, 'Christ.', true]]
      ], [
        { startBeat: 0, durationBeats: 13, degree: 1, label: 'Pa' },
        { startBeat: 13, durationBeats: 7, degree: 1, label: 'Pa' },
        { startBeat: 20, durationBeats: 5, degree: 1, label: 'Pa' }
      ]),
      'russian-obikhod': makeSlav(1, 92, 'Kyivan / Obikhod Evening Melody', [
        [[0, 1, 'Sve-'], [2, 1, 'te'], [3, 1, 'ti-'], [2, 2, 'khiy', true]],
        [[2, 1, 'svya-'], [3, 1, 'ty-ya'], [4, 2, 'sla-vy,', true]],
        [[3, 1, 'Bez-'], [2, 1, 'smert-'], [1, 1, 'na-go'], [0, 2, 'Ot-tsa,', true]],
        [[1, 1, 'Ii-'], [2, 1, 'su-'], [1, 1, 'se'], [0, 3, 'Khri-ste.', true]]
      ], [
        { startBeat: 0, durationBeats: 9, degree: 0, label: 'Do' },
        { startBeat: 9, durationBeats: 5, degree: -3, label: 'Sol,' },
        { startBeat: 14, durationBeats: 6, degree: 0, label: 'Do' }
      ])
    }
  },

  // 4. GREAT LITANY — LORD HAVE MERCY (Divine Liturgy — 8 Languages!)
  {
    id: 'great-litany',
    title: {
      en: 'Great Litany Responses (Lord, Have Mercy)',
      el: L('Κύριε, ἐλέησον', 'Kyrie, eleison'),
      ru: L('Господи, помилуй', 'Gospodi, pomiluy'),
      ar: L('يا ربُّ ارحَم', 'Ya Rabb irham', true),
      ro: L('Doamne miluiește', 'Doamne miluiește'),
      sr: L('Господе, помилуј', 'Gospode, pomiluj'),
      bg: L('Господи, помилуй', 'Gospodi, pomiluy'),
      ka: L('უფალო, შეგვიწყალენ', 'Upalo, shegvitsqalen'),
      uk: L('Господи, помилуй', 'Hospody, pomyluy')
    },
    book: 'hieratikon',
    section: 'Divine Liturgy · Litany of Peace',
    genre: 'litany',
    tone: 4,
    settingType: 'scored',
    text: {
      en: 'Lord, have mercy. Lord, have mercy. Grant this, O Lord. To Thee, O Lord. Amen.',
      el: L('Κύριε, ἐλέησον. Παράσχου, Κύριε. Σοί, Κύριε. Ἀμήν.', 'Kyrie, eleison. Paraschou, Kyrie. Si, Kyrie. Amin.'),
      ru: L('Господи, помилуй. Подай, Господи. Тебе, Господи. Аминь.', 'Gospodi, pomiluy. Poday, Gospodi. Tebe, Gospodi. Amin.'),
      ar: L('يا ربُّ ارحَم. استجِب يا ربّ. لكَ يا ربّ. آمين.', 'Ya Rabb irham. Istajib ya Rabb. Laka ya Rabb. Amin.', true),
      ro: L('Doamne miluiește. Dă, Doamne. Ție, Doamne. Amin.', 'Doamne miluiește. Dă, Doamne. Ție, Doamne. Amin.'),
      sr: L('Господе, помилуј. Подај, Господе. Теби, Господе. Амин.', 'Gospode, pomiluj. Podaj, Gospode. Tebi, Gospode. Amin.'),
      bg: L('Господи, помилуй. Подай, Господи. Тебе, Господи. Амин.', 'Gospodi, pomiluy. Poday, Gospodi. Tebe, Gospodi. Amin.'),
      ka: L('უფალო, შეგვიწყალენ. მოგვმადლენ, უფალო. შენ, უფალო. ამინ.', 'Upalo, shegvitsqalen. Mogvmadlen, Upalo. Shen, Upalo. Amin.'),
      uk: L('Господи, помилуй. Подай, Господи. Тобі, Господи. Амінь.', 'Hospody, pomyluy. Poday, Hospody. Tobi, Hospody. Amin.')
    },
    featuredTerms: ['kyrie_eleison', 'litany', 'amen', 'mercy'],
    source: 'Traditional Pan-Orthodox Responses',
    settings: {
      'byzantine-greek': makeByz(4, 'diatonic', 2, 92, 'Byzantine Legetos (Vou)', [
        [[2, 1, 'Lord,'], [3, 1, 'have'], [4, 1, 'mer-'], [2, 2, 'cy.', true]],
        [[4, 1, 'Lord,'], [3, 1, 'have'], [2, 1, 'mer-'], [1, 2, 'cy.', true]],
        [[2, 1, 'Grant'], [3, 1, 'this,'], [4, 1, 'O'], [2, 2, 'Lord.', true]],
        [[3, 1, 'To'], [4, 1, 'Thee,'], [2, 1, 'O'], [2, 3, 'Lord.', true]]
      ], [
        { startBeat: 0, durationBeats: 10, degree: 2, label: 'Vou' },
        { startBeat: 10, durationBeats: 11, degree: 2, label: 'Vou' }
      ]),
      'russian-obikhod': makeSlav(4, 96, 'Russian Litany Cadences', [
        [[2, 1, 'Gos-'], [3, 1, 'po-di'], [2, 1, 'po-'], [0, 2, 'mi-luy.', true]],
        [[2, 1, 'Gos-'], [4, 1, 'po-di'], [3, 1, 'po-'], [2, 2, 'mi-luy.', true]],
        [[2, 1, 'Po-'], [3, 1, 'day,'], [2, 1, 'Gos-'], [0, 2, 'po-di.', true]],
        [[2, 1, 'Te-'], [1, 1, 'be,'], [0, 1, 'Gos-'], [0, 3, 'po-di.', true]]
      ], [
        { startBeat: 0, durationBeats: 10, degree: 0, label: 'Do' },
        { startBeat: 10, durationBeats: 11, degree: 0, label: 'Do' }
      ])
    }
  },

  // 5. IT IS TRULY MEET / AXION ESTIN (Horologion / Liturgy — Tone 8)
  {
    id: 'axion-estin',
    title: {
      en: 'It Is Truly Meet (Axion Estin)',
      el: L('Ἄξιόν ἐστιν', 'Axion estin'),
      ru: L('Достойно есть', 'Dostoyno yest'),
      ar: L('بواجب الاستئِهال', 'Bi-wajib al-isti’hal', true),
      ro: L('Cuvine-se cu adevărat', 'Cuvine-se cu adevărat'),
      sr: L('Достојно јест', 'Dostojno jest'),
      bg: L('Достойно ест', 'Dostoyno est'),
      ka: L('ღირს არს ჭეშმარიტად', 'Ghirs ars cheshmaritad'),
      uk: L('Достойно є', 'Dostoyno ye')
    },
    book: 'hieratikon',
    section: 'Divine Liturgy · Megalynarion',
    genre: 'hymn',
    tone: 8,
    settingType: 'scored',
    text: {
      en: 'It is truly meet to bless thee, O Theotokos, ever-blessed and most pure, and the Mother of our God.',
      el: L('Ἄξιόν ἐστιν ὡς ἀληθῶς μακαρίζειν σε τὴν Θεοτόκον, τὴν ἀειμακάριστον καὶ παναμώμητον καὶ μητέρα τοῦ Θεοῦ ἡμῶν.', 'Axion estin os alithos makarizein se tin Theotokon...'),
      ru: L('Достойно есть яко воистинну блажити Тя Богородицу, Присноблаженную и Пренепорочную, и Матерь Бога нашего.', 'Dostoyno yest yako voistinnu blazhiti Tya Bogoroditsu...'),
      ar: L('بواجب الاستئِهال حقاً نغبِّطُكِ يا والدةَ الإله، الدائمةَ الطوبى والبريئةَ من كلِّ عيبٍ، وأمَّ إلهِنا.', 'Bi-wajib al-isti’hal haqqan nughabbituki ya Walidat al-Ilah...', true),
      ro: L('Cuvine-se cu adevărat să te fericim, Născătoare de Dumnezeu, cea pururea fericită și prea nevinovată...', 'Cuvine-se cu adevărat...'),
      sr: L('Достојно јест јако воистину блажити Тја Богородицу...', 'Dostojno jest jako voistinnu...'),
      bg: L('Достойно ест яко воистину блажити Тя Богородицу...', 'Dostoyno est yako voistinnu...'),
      ka: L('ღირს არს ჭეშმარიტად, რათა გადიდებდეთ შენ, ღვთისმშობელო...', 'Ghirs ars cheshmaritad...'),
      uk: L('Достойно є воістину блажити Тебе, Богородицю...', 'Dostoyno ye voistynu...')
    },
    featuredTerms: ['axion', 'theotokos', 'megalynarion', 'liturgy'],
    source: 'Traditional Tone 8 / Plagal 4th',
    settings: {
      'byzantine-greek': makeByz(8, 'diatonic', 0, 86, 'Byzantine Plagal 4th (Athonite)', [
        [[0, 1, 'It'], [2, 1, 'is'], [3, 1, 'tru-'], [4, 2, 'ly'], [4, 2, 'meet', true]],
        [[4, 1, 'to'], [5, 1, 'bless'], [4, 1, 'thee,'], [3, 1, 'O'], [2, 1, 'The-'], [3, 1, 'o-'], [4, 2, 'to-kos,', true]],
        [[3, 1, 'ev-er'], [2, 1, 'bles-sed'], [1, 1, 'and'], [2, 1, 'most'], [0, 3, 'pure.', true]]
      ], [
        { startBeat: 0, durationBeats: 7, degree: 0, label: 'Ni' },
        { startBeat: 7, durationBeats: 8, degree: 4, label: 'Di' },
        { startBeat: 15, durationBeats: 7, degree: 0, label: 'Ni' }
      ]),
      'russian-obikhod': makeSlav(8, 88, 'Russian Tone 8 (Obikhod)', [
        [[0, 1, 'Dos-'], [2, 1, 'toy-'], [2, 1, 'no'], [4, 2, 'yest', true]],
        [[4, 1, 'ya-ko'], [3, 1, 'vo-'], [2, 1, 'is-'], [3, 1, 'tin-'], [2, 2, 'nu,', true]],
        [[2, 1, 'bla-'], [1, 1, 'zhi-ti'], [0, 1, 'Tya'], [0, 3, 'Bo-go-ro-di-tsu.', true]]
      ], [
        { startBeat: 0, durationBeats: 11, degree: 0, label: 'Do' },
        { startBeat: 11, durationBeats: 6, degree: 0, label: 'Do' }
      ])
    }
  },

  // 6. O HEAVENLY KING (Pentecostarion — Tone 6 / Plagal 2nd)
  {
    id: 'heavenly-king',
    title: {
      en: 'O Heavenly King (Vasiliev Ouranie)',
      el: L('Βασιλεῦ οὐράνιε', 'Vasilev Ouranie'),
      ru: L('Царю Небесный', 'Tsaryu Nebesnyy'),
      ar: L('أيها الملك السماوي', 'Ayyuha al-Malik al-Samawi', true),
      ro: L('Împărate Ceresc', 'Împărate Ceresc'),
      sr: L('Царе Небесни', 'Care Nebesni'),
      bg: L('Царю Небесний', 'Tsaryu Nebesniy'),
      ka: L('მეუფეო ზეცათაო', 'Meupeo Zetsatao'),
      uk: L('Царю Небесний', 'Tsaryu Nebesnyi')
    },
    book: 'pentecostarion',
    section: 'Pentecost · Opening Prayers',
    genre: 'troparion',
    tone: 6,
    settingType: 'scored',
    text: {
      en: 'O Heavenly King, the Comforter, the Spirit of Truth, Who art everywhere present and fillest all things, come and abide in us.',
      el: L('Βασιλεῦ οὐράνιε, Παράκλητε, τὸ Πνεῦμα τῆς ἀληθείας, ὁ πανταχοῦ παρὼν καὶ τὰ πάντα πληρῶν...', 'Vasilev ouranie, Paraklite, to Pnevma tis alitheias...'),
      ru: L('Царю Небесный, Утешителю, Душе истины, Иже везде сый и вся исполняяй...', 'Tsaryu Nebesnyy, Uteshitelyu, Dushe istiny...'),
      ar: L('أيها الملكُ السماوي، المُعزّي، روحُ الحق، الحاضرُ في كلِّ مكان والمالئُ الكل...', 'Ayyuha al-Malik al-Samawi, al-Mu‘azzi, Ruh al-Haqq...', true),
      ro: L('Împărate ceresc, Mângâietorule, Duhul adevărului...', 'Împărate ceresc...'),
      sr: L('Царе небесни, Утешитељу, Душе истине...', 'Care nebesni...'),
      bg: L('Царю небесний, Утешителю, Душе на истината...', 'Tsaryu nebesniy...'),
      ka: L('მეუფეო ზეცათაო, ნუგეშინისმცემელო, სულო ჭეშმარიტებისაო...', 'Meupeo zetsatao...'),
      uk: L('Царю небесний, Утішителю, Душе істини...', 'Tsaryu nebesnyi...')
    },
    featuredTerms: ['parakletos', 'pentecostarion', 'chromatic'],
    source: 'Traditional Pentecostal Opening Prayer',
    settings: {
      'byzantine-greek': makeByz(6, 'hardChromatic', 1, 90, 'Byzantine Plagal 2nd (Hard Chromatic)', [
        [[1, 1, 'O'], [2, 1, 'Heav-'], [3, 1, 'en-ly'], [4, 2, 'King,', true]],
        [[4, 1, 'the'], [3, 1, 'Com-'], [2, 1, 'for-'], [1, 2, 'ter,', true]],
        [[1, 1, 'the'], [2, 1, 'Spi-'], [3, 1, 'rit'], [4, 1, 'of'], [3, 2, 'Truth,', true]],
        [[2, 1, 'come'], [1, 1, 'and'], [2, 1, 'a-'], [1, 1, 'bide'], [1, 2, 'in us.', true]]
      ], [
        { startBeat: 0, durationBeats: 10, degree: 1, label: 'Pa' },
        { startBeat: 10, durationBeats: 6, degree: 4, label: 'Di' },
        { startBeat: 16, durationBeats: 6, degree: 1, label: 'Pa' }
      ]),
      'russian-obikhod': makeSlav(6, 94, 'Russian Glas 6', [
        [[0, 1, 'Tsa-'], [2, 1, 'ryu'], [3, 1, 'Ne-'], [2, 2, 'bes-nyy,', true]],
        [[2, 1, 'U-'], [3, 1, 'te-'], [2, 1, 'shi-'], [1, 2, 'te-lyu,', true]],
        [[1, 1, 'Du-'], [2, 1, 'she'], [1, 1, 'i-'], [0, 2, 'sti-ny,', true]],
        [[1, 1, 'prii-'], [2, 1, 'di'], [1, 1, 'i'], [0, 3, 'vse-li-sya.', true]]
      ], [
        { startBeat: 0, durationBeats: 10, degree: 0, label: 'Do' },
        { startBeat: 10, durationBeats: 11, degree: 0, label: 'Do' }
      ])
    }
  },

  // 7–14: ALL 8 RESURRECTIONAL APOLYTIKIA (OCTOECHOS / ANASTASIMATARION)
  ...[
    {
      tone: 1,
      id: 'resurrectional-t1',
      enTitle: 'Tone 1 · When the Stone Had Been Sealed',
      elTitle: 'Τοῦ λίθου σφραγισθέντος',
      elText: 'Τοῦ λίθου σφραγισθέντος ὑπὸ τῶν Ἰουδαίων, καὶ στρατιωτῶν φυλασσόντων τὸ ἄχραντόν σου σῶμα...',
      enText: 'When the stone had been sealed by the Jews, and while the soldiers were guarding Thy most pure body, Thou didst rise on the third day, O Savior, granting life to the world.',
      ruText: 'Камени запечатану от иудей, и воином стрегущим пречистое тело Твое, воскресл еси тридневный Спасе...',
      genus: 'diatonic' as const,
      base: 1,
      notes: [[[1, 1, 'When'], [2, 1, 'the'], [3, 1, 'stone'], [4, 2, 'sealed', true]], [[4, 1, 'Thou'], [5, 1, 'didst'], [4, 1, 'rise'], [3, 1, 'on'], [2, 1, 'the'], [1, 2, 'third day,', true]], [[2, 1, 'O'], [3, 1, 'Sa-'], [2, 1, 'vior,'], [1, 1, 'grant-ing'], [1, 3, 'life.', true]]],
      ison: [{ startBeat: 0, durationBeats: 5, degree: 1, label: 'Pa' }, { startBeat: 5, durationBeats: 7, degree: 4, label: 'Di' }, { startBeat: 12, durationBeats: 7, degree: 1, label: 'Pa' }]
    },
    {
      tone: 2,
      id: 'resurrectional-t2',
      enTitle: 'Tone 2 · When Thou Didst Descend to Death',
      elTitle: 'Ὅτε κατῆλθες πρὸς τὸν θάνατον',
      elText: 'Ὅτε κατῆλθες πρὸς τὸν θάνατον, ἡ ζωὴ ἡ ἀθάνατος, τότε τὸν ᾍδην ἐνέκρωσας...',
      enText: 'When Thou didst descend to death, O Life immortal, then didst Thou slay Hades with the lightning of Thy divinity.',
      ruText: 'Егда снизшел еси к смерти, Животе безсмертный, тогда ад умертвил еси блистанием Божества...',
      genus: 'softChromatic' as const,
      base: 4,
      notes: [[[4, 1, 'When'], [5, 1, 'Thou'], [4, 1, 'didst'], [3, 1, 'go'], [2, 2, 'down', true]], [[2, 1, 'to'], [3, 1, 'death,'], [4, 1, 'O'], [5, 2, 'Life,', true]], [[4, 1, 'slay-'], [3, 1, 'ing'], [2, 1, 'Ha-'], [4, 3, 'des.', true]]],
      ison: [{ startBeat: 0, durationBeats: 6, degree: 4, label: 'Di' }, { startBeat: 6, durationBeats: 5, degree: 2, label: 'Vou' }, { startBeat: 11, durationBeats: 6, degree: 4, label: 'Di' }]
    },
    {
      tone: 3,
      id: 'resurrectional-t3',
      enTitle: 'Tone 3 · Let the Heavens Rejoice',
      elTitle: 'Εὐφραινέσθω τὰ οὐράνια',
      elText: 'Εὐφραινέσθω τὰ οὐράνια, ἀγαλλιάσθω τὰ ἐπίγεια, ὅτι ἐποίησε κράτος ἐν βραχίονι αὐτοῦ ὁ Κύριος...',
      enText: 'Let the heavens rejoice and let the earth be glad, for the Lord hath shown strength with His arm; He hath trampled down death by death.',
      ruText: 'Да веселятся небесная, да радуются земная, яко сотвори державу мышцею Своею Господь...',
      genus: 'enharmonic' as const,
      base: 3,
      notes: [[[3, 1, 'Let'], [4, 1, 'the'], [5, 2, 'heav-ens', true], [4, 1, 're-'], [3, 2, 'joice,', true]], [[3, 1, 'and'], [4, 1, 'let'], [5, 1, 'the'], [6, 1, 'earth'], [5, 1, 'be'], [4, 2, 'glad,', true]], [[4, 1, 'for'], [3, 1, 'the'], [2, 1, 'Lord'], [3, 3, 'reigns.', true]]],
      ison: [{ startBeat: 0, durationBeats: 7, degree: 3, label: 'Ga' }, { startBeat: 7, durationBeats: 7, degree: 3, label: 'Ga' }, { startBeat: 14, durationBeats: 6, degree: 3, label: 'Ga' }]
    },
    {
      tone: 4,
      id: 'resurrectional-t4',
      enTitle: 'Tone 4 · The Women Disciples Learned',
      elTitle: 'Τὸ φαιδρὸν τῆς Ἀναστάσεως κήρυγμα',
      elText: 'Τὸ φαιδρὸν τῆς Ἀναστάσεως κήρυγμα ἐκ τοῦ Ἀγγέλου μαθοῦσαι αἱ τοῦ Κυρίου Μαθήτριαι...',
      enText: 'When the women disciples of the Lord had learned from the angel the joyous message of the Resurrection, they cried aloud to the apostles: Despoiled is death!',
      ruText: 'Светлую Воскресения проповедь от ангела уведевша Господни ученицы...',
      genus: 'diatonic' as const,
      base: 2,
      notes: [[[2, 1, 'The'], [3, 1, 'wo-'], [4, 2, 'men', true], [3, 1, 'heard'], [2, 2, 'joy,', true]], [[2, 1, 'cried'], [3, 1, 'out'], [4, 1, 'to'], [5, 1, 'all:'], [4, 2, 'Death', true]], [[3, 1, 'is'], [2, 1, 'de-'], [1, 1, 'spoiled,'], [2, 3, 'rise!', true]]],
      ison: [{ startBeat: 0, durationBeats: 7, degree: 2, label: 'Vou' }, { startBeat: 7, durationBeats: 6, degree: 4, label: 'Di' }, { startBeat: 13, durationBeats: 6, degree: 2, label: 'Vou' }]
    },
    {
      tone: 5,
      id: 'resurrectional-t5',
      enTitle: 'Tone 5 · Let Us Praise the Word Co-Eternal',
      elTitle: 'Τὸν συνάναρχον Λόγον',
      elText: 'Τὸν συνάναρχον Λόγον Πατρὶ καὶ Πνεύματι, τὸν ἐκ Παρθένου τεχθέντα εἰς σωτηρίαν ἡμῶν...',
      enText: 'Let us, the faithful, praise and worship the Word, co-eternal with the Father and the Spirit, born for our salvation from the Virgin.',
      ruText: 'Собезначальное Слово Отцу и Духови, от Девы рождшееся на спасение наше...',
      genus: 'diatonic' as const,
      base: 1,
      notes: [[[1, 1, 'Praise'], [2, 1, 'the'], [3, 1, 'Word'], [4, 2, 'born', true], [3, 1, 'for'], [2, 1, 'us,']], [[2, 1, 'from'], [3, 1, 'the'], [4, 2, 'Vir-gin,', true], [3, 1, 'who'], [2, 1, 'bore']], [[2, 1, 'the'], [1, 1, 'Cross'], [1, 3, 'in love.', true]]],
      ison: [{ startBeat: 0, durationBeats: 7, degree: 1, label: 'Pa' }, { startBeat: 7, durationBeats: 6, degree: 4, label: 'Di' }, { startBeat: 13, durationBeats: 5, degree: 1, label: 'Pa' }]
    },
    {
      tone: 6,
      id: 'resurrectional-t6',
      enTitle: 'Tone 6 · Angelic Powers Were at Thy Tomb',
      elTitle: 'Ἀγγελικαὶ δυνάμεις ἐπὶ τὸ μνῆμά σου',
      elText: 'Ἀγγελικαὶ δυνάμεις ἐπὶ τὸ μνῆμά σου, καὶ οἱ φυλάσσοντες ἀπενεκρώθησαν...',
      enText: 'The angelic powers were at Thy tomb; the guards became as dead men. Mary stood by Thy grave, seeking Thy most pure body.',
      ruText: 'Ангельския силы на гробе Твоем, и стрегущии омертвеша...',
      genus: 'hardChromatic' as const,
      base: 1,
      notes: [[[1, 1, 'An-'], [2, 1, 'gel-'], [3, 1, 'ic'], [4, 2, 'powers', true], [3, 1, 'stood']], [[2, 1, 'at'], [3, 1, 'Thy'], [4, 2, 'tomb,', true], [2, 1, 'O'], [1, 1, 'Lord,']], [[2, 1, 'giv-'], [1, 1, 'ing'], [0, 1, 'us'], [1, 3, 'life.', true]]],
      ison: [{ startBeat: 0, durationBeats: 6, degree: 1, label: 'Pa' }, { startBeat: 6, durationBeats: 6, degree: 4, label: 'Di' }, { startBeat: 12, durationBeats: 6, degree: 1, label: 'Pa' }]
    },
    {
      tone: 7,
      id: 'resurrectional-t7',
      enTitle: 'Tone 7 · By Thy Cross Thou Didst Destroy Death',
      elTitle: 'Κατέλυσας τῷ Σταυρῷ σου τὸν θάνατον',
      elText: 'Κατέλυσας τῷ Σταυρῷ σου τὸν θάνατον, ἠνέῳξας τῷ Λῃστῇ τὸν Παράδεισον...',
      enText: 'By Thy Cross Thou didst destroy death; to the thief Thou didst open Paradise; for the myrrh-bearers Thou didst change weeping into joy.',
      ruText: 'Разрушил еси крестом Твоим смерть, отверзл еси разбойнику рай...',
      genus: 'enharmonic' as const,
      base: 3,
      notes: [[[3, 1, 'By'], [4, 1, 'Thy'], [5, 2, 'Cross,', true], [4, 1, 'O'], [3, 1, 'Lord,']], [[3, 1, 'Thou'], [2, 1, 'de-'], [1, 1, 'stroyed'], [0, 2, 'death,', true]], [[1, 1, 'o-'], [2, 1, 'pened'], [3, 3, 'Par-a-dise.', true]]],
      ison: [{ startBeat: 0, durationBeats: 6, degree: 3, label: 'Ga' }, { startBeat: 6, durationBeats: 5, degree: 0, label: 'Ni' }, { startBeat: 11, durationBeats: 5, degree: 3, label: 'Ga' }]
    },
    {
      tone: 8,
      id: 'resurrectional-t8',
      enTitle: 'Tone 8 · Thou Didst Descend From on High',
      elTitle: 'Ἐξ ὕψους κατῆλθες',
      elText: 'Ἐξ ὕψους κατῆλθες, ὁ Εὔσπλαγχνος, ταφὴν κατεδέξω τριήμερον...',
      enText: 'Thou didst descend from on high, O Merciful One! Thou didst accept the three-day burial to free us from our passions.',
      ruText: 'С высоты снизшел еси, Благоутробне, погребение приял еси тридневное...',
      genus: 'diatonic' as const,
      base: 0,
      notes: [[[0, 1, 'From'], [2, 1, 'on'], [3, 1, 'high'], [4, 2, 'came', true], [3, 1, 'the']], [[2, 1, 'Mer-'], [3, 1, 'ci-'], [4, 2, 'ful', true], [3, 1, 'One,']], [[2, 1, 'to'], [1, 1, 'free'], [0, 3, 'us all.', true]]],
      ison: [{ startBeat: 0, durationBeats: 6, degree: 0, label: 'Ni' }, { startBeat: 6, durationBeats: 5, degree: 3, label: 'Ga' }, { startBeat: 11, durationBeats: 5, degree: 0, label: 'Ni' }]
    }
  ].map((item): ChantScore => ({
    id: item.id,
    title: {
      en: item.enTitle,
      el: L(item.elTitle),
      ru: L(`Воскресный тропарь · Глас ${item.tone}`, `Voskresnyy tropar · Glas ${item.tone}`),
      ar: L(`طروبارية القيامة · اللحن ${item.tone}`, `Trubariya al-Qiyama · Lahn ${item.tone}`, true),
      ro: L(`Troparul Învierii · Glasul ${item.tone}`, `Troparul Învierii · Glasul ${item.tone}`),
      sr: L(`Васкрсни тропар · Глас ${item.tone}`, `Vaskrsni tropar · Glas ${item.tone}`),
      bg: L(`Възкресен тропар · Глас ${item.tone}`, `Vazkresen tropar · Glas ${item.tone}`),
      ka: L(`აღდგომის ტროპარი · ხმა ${item.tone}`, `Aghdgomis tropari · Khma ${item.tone}`),
      uk: L(`Воскресний тропар · Глас ${item.tone}`, `Voskresnyi tropar · Hlas ${item.tone}`)
    },
    book: 'octoechos',
    section: `Tone ${item.tone} · Sunday Apolytikion`,
    genre: 'apolytikion',
    tone: item.tone,
    settingType: 'scored',
    text: {
      en: item.enText,
      el: L(item.elText),
      ru: L(item.ruText)
    },
    featuredTerms: ['octoechos', 'anastasimatarion', 'apolytikion', 'echos', 'anastasis'],
    source: 'Octoechos / Anastasimatarion (Practice Excerpt)',
    settings: {
      'byzantine-greek': makeByz(item.tone, item.genus, item.base, 96, `Byzantine Echos ${item.tone}`, item.notes as RawPhrase[], item.ison)
    }
  })),

  // 15. SAVE, O LORD, THY PEOPLE (Horologion — Tone 1)
  {
    id: 'save-o-lord',
    title: {
      en: 'Save, O Lord, Thy People',
      el: L('Σῶσον, Κύριε, τὸν λαόν σου', 'Soson, Kyrie, ton laon sou'),
      ru: L('Спаси, Господи, люди Твоя', 'Spasi, Gospodi, lyudi Tvoya'),
      ar: L('خلّص يا ربُّ شعبَكَ', 'Khallis ya Rabb sha‘baka', true),
      ro: L('Mântuiește, Doamne, poporul Tău', 'Mântuiește, Doamne, poporul Tău'),
      sr: L('Спаси, Господе, људе Твоје', 'Spasi, Gospode, ljude Tvoje'),
      bg: L('Спаси, Господи, Твоя народ', 'Spasi, Gospodi, Tvoya narod'),
      ka: L('აცხოვნე, უფალო, ერი შენი', 'Atskhovne, Upalo, eri sheni'),
      uk: L('Спаси, Господи, людей Твоїх', 'Spasy, Hospody, lyudey Tvoyikh')
    },
    book: 'horologion',
    section: 'Apolytikion of the Cross',
    genre: 'apolytikion',
    tone: 1,
    settingType: 'scored',
    text: {
      en: 'Save, O Lord, Thy people, and bless Thine inheritance. Grant victories to the Orthodox Christians over their adversaries, and by virtue of Thy Cross, preserve Thy habitation.',
      el: L('Σῶσον, Κύριε, τὸν λαόν σου καὶ εὐλόγησον τὴν κληρονομίαν σου...', 'Soson, Kyrie, ton laon sou kai evlogison tin klironomian sou...'),
      ru: L('Спаси, Господи, люди Твоя и благослови достояние Твое...', 'Spasi, Gospodi, lyudi Tvoya i blagoslovi dostoyanie Tvoe...')
    },
    featuredTerms: ['soson', 'horologion', 'apolytikion'],
    source: 'Exaltation of the Cross · Tone 1',
    settings: {
      'byzantine-greek': makeByz(1, 'diatonic', 1, 98, 'Byzantine Tone 1 (Di–Pa)', [
        [[1, 1, 'Save,'], [2, 1, 'O'], [3, 1, 'Lord,'], [4, 2, 'Thy', true], [3, 1, 'peo-'], [2, 2, 'ple,', true]],
        [[2, 1, 'and'], [3, 1, 'bless'], [4, 1, 'Thine'], [3, 1, 'in-'], [2, 1, 'her-i-'], [1, 3, 'tance.', true]]
      ], [
        { startBeat: 0, durationBeats: 8, degree: 1, label: 'Pa' },
        { startBeat: 8, durationBeats: 8, degree: 1, label: 'Pa' }
      ])
    }
  },

  // 16. ONLY-BEGOTTEN SON (Divine Liturgy — Tone 2)
  {
    id: 'only-begotten',
    title: {
      en: 'Only-Begotten Son',
      el: L('Ὁ Μονογενὴς Υἱός', 'O Monogenis Yios'),
      ru: L('Единородный Сыне', 'Yedinorodnyy Syne'),
      ar: L('يا كلمةَ الله الابن الوحيد', 'Ya Kalimat Allah al-Ibn al-Wahid', true),
      ro: L('Unule-Născut', 'Unule-Născut'),
      sr: L('Јединородни Сине', 'Jedinorodni Sine'),
      bg: L('Единородни Сине', 'Edinorodni Sine'),
      ka: L('მხოლოდშობილო ძეო', 'Mkholodshobilo Dzeo'),
      uk: L('Єдинородний Сину', 'Yedynorodnyi Synu')
    },
    book: 'hieratikon',
    section: 'Divine Liturgy · Second Antiphon',
    genre: 'hymn',
    tone: 2,
    settingType: 'scored',
    text: {
      en: 'O Only-Begotten Son and Immortal Word of God, Who for our salvation didst will to be incarnate of the holy Theotokos and ever-virgin Mary.',
      el: L('Ὁ Μονογενὴς Υἱὸς καὶ Λόγος τοῦ Θεοῦ, ἀθάνατος ὑπάρχων...', 'O Monogenis Yios kai Logos tou Theou...'),
      ru: L('Единородный Сыне и Слове Божий, Безсмертен Сый...', 'Yedinorodnyy Syne i Slove Bozhiy...')
    },
    featuredTerms: ['theotokos', 'liturgy', 'hieratikon'],
    source: 'St. Justinian · Divine Liturgy',
    settings: {
      'byzantine-greek': makeByz(2, 'softChromatic', 4, 96, 'Byzantine Tone 2', [
        [[4, 1, 'On-'], [5, 1, 'ly-'], [4, 1, 'be-'], [3, 1, 'got-ten'], [2, 2, 'Son,', true]],
        [[3, 1, 'and'], [4, 1, 'Word'], [5, 1, 'of'], [4, 3, 'God.', true]]
      ], [
        { startBeat: 0, durationBeats: 12, degree: 4, label: 'Di' }
      ])
    }
  },

  // 17. CHERUBIC HYMN (Divine Liturgy — Tone 4)
  {
    id: 'cherubic-hymn',
    title: {
      en: 'Cherubic Hymn (Opening Phrase)',
      el: L('Χερουβικὸς Ὕμνος', 'Cherouvikos Ymnos'),
      ru: L('Херувимская песнь', 'Kheruvimskaya pesn'),
      ar: L('النشيد الشيروبيمي', 'Al-Nashid al-Shirubimi', true),
      ro: L('Heruvic', 'Heruvic'),
      sr: L('Херувимска песма', 'Heruvimska pesma'),
      bg: L('Херувимска песен', 'Kheruvimska pesen'),
      ka: L('ქერუბიმთა გალობა', 'Kerubimta Galoba'),
      uk: L('Херувимська пісня', 'Kheruvymska pisnya')
    },
    book: 'hieratikon',
    section: 'Divine Liturgy · Great Entrance',
    genre: 'hymn',
    tone: 4,
    settingType: 'scored',
    text: {
      en: 'Let us who mystically represent the Cherubim, and who sing the thrice-holy hymn to the life-creating Trinity, now lay aside all earthly cares.',
      el: L('Οἱ τὰ Χερουβεὶμ μυστικῶς εἰκονίζοντες...', 'Oi ta Cherouvim mystikos eikonizontes...'),
      ru: L('Иже херувимы тайно образующе...', 'Izhe kheruvimy tayno obrazuyushche...')
    },
    featuredTerms: ['cheroubikon', 'trisagion', 'liturgy'],
    source: 'Traditional Slow Great Entrance Chant',
    settings: {
      'byzantine-greek': makeByz(4, 'diatonic', 4, 72, 'Slow Papadikon Cherubic', [
        [[4, 2, 'Let', true], [5, 2, 'us'], [4, 1, 'who'], [3, 1, 'mys-'], [4, 2, 'ti-cal-ly', true]],
        [[4, 1, 're-'], [5, 1, 'pre-'], [6, 2, 'sent', true], [5, 1, 'the'], [4, 1, 'Che-'], [3, 1, 'ru-'], [2, 3, 'bim.', true]]
      ], [
        { startBeat: 0, durationBeats: 8, degree: 4, label: 'Di' },
        { startBeat: 8, durationBeats: 10, degree: 2, label: 'Vou' }
      ])
    }
  },

  // 18. A MERCY OF PEACE (Anaphora — Divine Liturgy)
  {
    id: 'mercy-of-peace',
    title: {
      en: 'A Mercy of Peace (Anaphora)',
      el: L('Ἔλεον εἰρήνης', 'Eleon eirinis'),
      ru: L('Милость мира', 'Milost mira'),
      ar: L('رحمةَ سلام', 'Rahmata salam', true),
      ro: L('Mila păcii', 'Mila păcii'),
      sr: L('Милост мира', 'Milost mira'),
      bg: L('Милост на мира', 'Milost na mira'),
      ka: L('წყალობა მშვიდობისა', 'Tsqaloba mshvidobisa'),
      uk: L('Милість миру', 'Mylist myru')
    },
    book: 'hieratikon',
    section: 'Divine Liturgy · Anaphora',
    genre: 'hymn',
    tone: 8,
    settingType: 'scored',
    text: {
      en: 'A mercy of peace, a sacrifice of praise.',
      el: L('Ἔλεον εἰρήνης, θυσίαν αἰνέσεως.', 'Eleon eirinis, thysian aineseos.'),
      ru: L('Милость мира, жертву хваления.', 'Milost mira, zhertvu khvaleniya.')
    },
    featuredTerms: ['anaphora', 'mercy', 'pax'],
    source: 'Traditional Anaphora Response',
    settings: {
      'byzantine-greek': makeByz(8, 'diatonic', 0, 82, 'Byzantine Plagal 4th', [
        [[0, 1, 'A'], [2, 1, 'mer-'], [3, 1, 'cy'], [4, 2, 'of'], [2, 2, 'peace,', true]],
        [[3, 1, 'a'], [4, 1, 'sac-'], [3, 1, 'ri-'], [2, 1, 'fice'], [1, 1, 'of'], [0, 3, 'praise.', true]]
      ], [{ startBeat: 0, durationBeats: 15, degree: 0, label: 'Ni' }]),
      'russian-obikhod': makeSlav(8, 84, 'Russian Obikhod Anaphora', [
        [[0, 1, 'Mi-'], [2, 1, 'lost'], [3, 2, 'mi-ra,', true]],
        [[3, 1, 'zhert-'], [2, 1, 'vu'], [1, 1, 'khva-'], [0, 1, 'le-'], [0, 3, 'ni-ya.', true]]
      ], [{ startBeat: 0, durationBeats: 11, degree: 0, label: 'Do' }])
    }
  },

  // 19. NATIVITY OF CHRIST (Menaion — Dec 25, Tone 4)
  {
    id: 'nativity',
    title: {
      en: 'Nativity of Christ (Dec 25)',
      el: L('Ἡ Γέννησίς σου, Χριστέ', 'I Gennisis sou, Christe'),
      ru: L('Рождество Твое, Христе', 'Rozhdestvo Tvoe, Khriste'),
      ar: L('ميلادُكَ أيها المسيح', 'Miladuka ayyuha al-Masih', true),
      ro: L('Nașterea Ta, Hristoase', 'Nașterea Ta, Hristoase'),
      sr: L('Рођење Твоје, Христе', 'Rođenje Tvoje, Hriste'),
      bg: L('Рождество Твое, Христе', 'Rozhdestvo Tvoe, Khriste'),
      ka: L('შობამან შენმან', 'Shobaman shenman'),
      uk: L('Різдво Твоє, Христе', 'Rizdvo Tvoye, Khryste')
    },
    book: 'menaion',
    section: 'Dec 25 · Great Feast',
    genre: 'apolytikion',
    tone: 4,
    settingType: 'scored',
    text: {
      en: 'Thy Nativity, O Christ our God, has shone to the world the light of wisdom! O Lord, glory to Thee!',
      el: L('Ἡ γέννησίς σου Χριστὲ ὁ Θεὸς ἡμῶν, ἀνέτειλε τῷ κόσμῳ τὸ φῶς τὸ τῆς γνώσεως...', 'I gennisis sou Christe o Theos imon...'),
      ru: L('Рождество Твое, Христе Боже наш, возсия мирови свет разума...', 'Rozhdestvo Tvoe, Khriste Bozhe nash...')
    },
    featuredTerms: ['menaion', 'apolytikion', 'doxa'],
    source: 'Menaion · December 25',
    settings: {
      'byzantine-greek': makeByz(4, 'diatonic', 4, 96, 'Byzantine Tone 4 (Hagia)', [
        [[4, 1, 'Thy'], [5, 1, 'Na-'], [6, 1, 'tiv-i-'], [5, 1, 'ty,'], [4, 2, 'O Christ,', true]],
        [[3, 1, 'shone'], [4, 1, 'the'], [5, 1, 'light'], [4, 1, 'of'], [3, 1, 'wis-'], [2, 2, 'dom.', true]],
        [[3, 1, 'Glo-'], [4, 1, 'ry'], [2, 1, 'to'], [4, 3, 'Thee!', true]]
      ], [{ startBeat: 0, durationBeats: 13, degree: 4, label: 'Di' }, { startBeat: 13, durationBeats: 6, degree: 4, label: 'Di' }])
    }
  },

  // 20. THEOPHANY (Menaion — Jan 6, Tone 1)
  {
    id: 'theophany',
    title: {
      en: 'Theophany (Jan 6 · Jordan)',
      el: L('Ἐν Ἰορδάνῃ', 'En Iordani'),
      ru: L('Во Иордане', 'Vo Iordane'),
      ar: L('عند اعتِمادِكَ يا ربّ', '‘Inda i‘timadika ya Rabb', true),
      ro: L('În Iordan', 'În Iordan'),
      sr: L('У Јордану', 'U Jordanu'),
      bg: L('В Йордан', 'V Yordan'),
      ka: L('იორდანესა შინა', 'Iordanesa shina'),
      uk: L('В Йордані', 'V Yordani')
    },
    book: 'menaion',
    section: 'Jan 6 · Great Feast',
    genre: 'apolytikion',
    tone: 1,
    settingType: 'scored',
    text: {
      en: 'When Thou, O Lord, wast baptized in the Jordan, the worship of the Trinity was made manifest.',
      el: L('Ἐν Ἰορδάνῃ βαπτιζομένου σου, Κύριε, ἡ τῆς Τριάδος ἐφανερώθη προσκύνησις...', 'En Iordani vaptizomenou sou, Kyrie...'),
      ru: L('Во Иордане крещающуся Тебе, Господи, Троическое явися поклонение...', 'Vo Iordane kreshchayushchusya Tebe, Gospodi...')
    },
    featuredTerms: ['menaion', 'apolytikion'],
    source: 'Menaion · January 6',
    settings: {
      'byzantine-greek': makeByz(1, 'diatonic', 1, 96, 'Byzantine Tone 1', [
        [[1, 1, 'In'], [2, 1, 'the'], [3, 1, 'Jor-'], [4, 2, 'dan', true], [3, 1, 'bap-'], [2, 1, 'tized,']],
        [[1, 1, 'the'], [2, 1, 'Tri-'], [3, 1, 'ni-ty'], [2, 1, 'was'], [1, 3, 'shown.', true]]
      ], [{ startBeat: 0, durationBeats: 14, degree: 1, label: 'Pa' }])
    }
  },

  // 21. OPEN TO ME THE DOORS OF REPENTANCE (Triodion — Tone 8)
  {
    id: 'doors-of-repentance',
    title: {
      en: 'Open to Me the Doors of Repentance',
      el: L('Τῆς μετανοίας ἄνοιξόν μοι πύλας', 'Tis metanoias anixon mi pylas'),
      ru: L('Покаяния отверзи ми двери', 'Pokayaniya otverzi mi dveri'),
      ar: L('افتح لي أبوابَ التوبة', 'Iftah li abwab al-tawba', true),
      ro: L('Ușile pocăinței deschide-mi mie', 'Ușile pocăinței'),
      sr: L('Покајања отвори ми двери', 'Pokajanja otvori mi dveri'),
      bg: L('Покаянието ми отвори вратите', 'Pokayanieto'),
      ka: L('სინანულისა ბჭენი განმიხვენ', 'Sinanulis bcheni'),
      uk: L('Покаяння відкрий мені двері', 'Pokayannya vidkryy meni dveri')
    },
    book: 'triodion',
    section: 'Pre-Lent · Publican & Pharisee',
    genre: 'sticheron',
    tone: 8,
    settingType: 'scored',
    text: {
      en: 'Open to me the doors of repentance, O Life-giver, for my spirit rises early to pray towards Thy holy temple.',
      el: L('Τῆς μετανοίας ἄνοιξόν μοι πύλας, Ζωοδότα...', 'Tis metanoias anixon mi pylas, Zoodota...'),
      ru: L('Покаяния отверзи ми двери, Жизнодавче...', 'Pokayaniya otverzi mi dveri, Zhiznodavche...')
    },
    featuredTerms: ['triodion', 'sticheron', 'mercy'],
    source: 'Lenten Triodion · Plagal 4th',
    settings: {
      'byzantine-greek': makeByz(8, 'diatonic', 0, 82, 'Byzantine Lenten Plagal 4th', [
        [[0, 1, 'O-'], [2, 1, 'pen'], [3, 1, 'the'], [4, 2, 'doors', true], [3, 1, 'of'], [2, 2, 'grace,', true]],
        [[3, 1, 'O'], [4, 1, 'Life-'], [3, 1, 'gi-'], [2, 1, 'ver,'], [1, 1, 'save'], [0, 3, 'me.', true]]
      ], [{ startBeat: 0, durationBeats: 8, degree: 0, label: 'Ni' }, { startBeat: 8, durationBeats: 8, degree: 0, label: 'Ni' }])
    }
  },

  // 22. BEHOLD THE BRIDEGROOM (Triodion — Holy Week, Tone 8)
  {
    id: 'behold-the-bridegroom',
    title: {
      en: 'Behold, the Bridegroom (Holy Week)',
      el: L('Ἰδοὺ ὁ Νυμφίος', 'Idou o Nymphios'),
      ru: L('Се, Жених грядет', 'Se, Zhenikh gryadet'),
      ar: L('هوذا العروس يأتي', 'Huwa-dha al-‘Arus ya’ti', true),
      ro: L('Iată, Mirele vine', 'Iată, Mirele vine'),
      sr: L('Ево, Женик долази', 'Evo, Ženik dolazi'),
      bg: L('Ето, Женихът иде', 'Eto, Zhenikhat ide'),
      ka: L('აჰა სიძე მოვალს', 'Aha sidze movals'),
      uk: L('Ось, Жених іде', 'Os, Zhenikh ide')
    },
    book: 'triodion',
    section: 'Great & Holy Week · Bridegroom Matins',
    genre: 'troparion',
    tone: 8,
    settingType: 'scored',
    text: {
      en: 'Behold, the Bridegroom comes at midnight, and blessed is the servant whom He shall find watching.',
      el: L('Ἰδοὺ ὁ Νυμφίος ἔρχεται ἐν τῷ μέσῳ τῆς νυκτός...', 'Idou o Nymphios erchetai en to meso tis nyktos...'),
      ru: L('Се, Жених грядет в полунощи, и блажен раб, егоже обрящет бдяща...', 'Se, Zhenikh gryadet v polunoshchi...')
    },
    featuredTerms: ['triodion', 'matins', 'echos'],
    source: 'Holy Week · Plagal 4th',
    settings: {
      'byzantine-greek': makeByz(8, 'diatonic', 0, 78, 'Solemn Holy Week Plagal 4th', [
        [[0, 1, 'Be-'], [2, 1, 'hold,'], [3, 1, 'the'], [4, 2, 'Bride-groom', true], [3, 1, 'comes']],
        [[2, 1, 'at'], [3, 1, 'mid-'], [2, 1, 'night,'], [1, 1, 'keep'], [0, 3, 'watch.', true]]
      ], [{ startBeat: 0, durationBeats: 13, degree: 0, label: 'Ni' }])
    }
  },

  // 23. PSALM 103 & POLYELEOS (Psalter)
  {
    id: 'psalm-103',
    title: {
      en: 'Psalm 103 · Bless the Lord, O My Soul',
      el: L('Εὐλόγει, ἡ ψυχή μου, τὸν Κύριον', 'Evlogi, i psychi mou, ton Kyrion'),
      ru: L('Благослови, душе моя, Господа', 'Blagoslovi, dushe moya, Gospoda'),
      ar: L('باركي يا نفسي الرب', 'Bariki ya nafsi al-Rabb', true),
      ro: L('Binecuvintează, suflete al meu, pe Domnul', 'Binecuvintează, suflete'),
      sr: L('Благосиљај, душо моја, Господа', 'Blagosiljaj, dušo moja, Gospoda'),
      bg: L('Благославяй, душо моя, Господа', 'Blagoslavyay, dusho moya'),
      ka: L('აკურთხევს სული ჩემი უფალსა', 'Akurtkhevs suli chemi upalsa'),
      uk: L('Благослови, душе моя, Господа', 'Blahoslovy, dushe moya, Hospoda')
    },
    book: 'psalter',
    section: 'Great Vespers · Opening Psalm',
    genre: 'psalm',
    tone: 8,
    settingType: 'scored',
    text: {
      en: 'Bless the Lord, O my soul! Blessed art Thou, O Lord. O Lord my God, Thou art very great; wondrous are Thy works, O Lord.',
      el: L('Εὐλόγει, ἡ ψυχή μου, τὸν Κύριον. Εὐλογητὸς εἶ, Κύριε...', 'Evlogi, i psychi mou, ton Kyrion...'),
      ru: L('Благослови, душе моя, Господа. Благословен еси, Господи...', 'Blagoslovi, dushe moya, Gospoda...')
    },
    featuredTerms: ['psalter', 'vespers', 'polyeleos'],
    source: 'Psalter (LXX) · Vespers Anoixantaria',
    settings: {
      'byzantine-greek': makeByz(8, 'diatonic', 0, 96, 'Anoixantaria Refrain', [
        [[0, 1, 'Bless'], [2, 1, 'the'], [3, 1, 'Lord,'], [4, 2, 'O my', true], [3, 1, 'soul;']],
        [[2, 1, 'bles-sed'], [3, 1, 'art'], [2, 1, 'Thou,'], [1, 1, 'O'], [0, 3, 'Lord.', true]]
      ], [{ startBeat: 0, durationBeats: 13, degree: 0, label: 'Ni' }]),
      'russian-obikhod': makeSlav(8, 98, 'Russian Vespers Refrain', [
        [[0, 1, 'Bla-'], [2, 1, 'go-slo-'], [3, 1, 'vi,'], [4, 2, 'du-she,', true]],
        [[3, 1, 'mo-ya,'], [2, 1, 'Gos-'], [1, 1, 'po-'], [0, 3, 'da.', true]]
      ], [{ startBeat: 0, durationBeats: 11, degree: 0, label: 'Do' }])
    }
  },

  // 24. MEMORY ETERNAL (Euchologion) + CHAMPION LEADER (Akathist)
  {
    id: 'memory-eternal',
    title: {
      en: 'Memory Eternal (Eonia i Mnimi)',
      el: L('Αἰωνία ἡ μνήμη', 'Eonia i mnimi'),
      ru: L('Вечная память', 'Vechnaya pamyat'),
      ar: L('ليكن ذكرُهُ مؤبداً', 'Liyakun dhikruhu mu’abbadan', true),
      ro: L('Veșnică pomenire', 'Veșnică pomenire'),
      sr: L('Вечнаја памјат', 'Večnaja pamjat'),
      bg: L('Вечна памет', 'Vechna pamet'),
      ka: L('საუკუნო ხსენება', 'Saukuno khseneba'),
      uk: L('Вічная пам’ять', 'Vichnaya pamyat')
    },
    book: 'euchologion',
    section: 'Funeral & Memorial Service',
    genre: 'hymn',
    tone: 5,
    settingType: 'scored',
    text: {
      en: 'Memory eternal! Memory eternal! May their memory be eternal!',
      el: L('Αἰωνία ἡ μνήμη. Αἰωνία ἡ μνήμη.', 'Eonia i mnimi. Eonia i mnimi.'),
      ru: L('Вечная память. Вечная память.', 'Vechnaya pamyat. Vechnaya pamyat.')
    },
    featuredTerms: ['eonia', 'euchologion'],
    source: 'Euchologion · Memorial Rite',
    settings: {
      'byzantine-greek': makeByz(5, 'diatonic', 1, 74, 'Byzantine Plagal 1st (Memorial)', [
        [[1, 2, 'Mem-'], [2, 1, 'o-'], [3, 1, 'ry'], [4, 2, 'e-'], [3, 1, 'ter-'], [2, 1, 'nal.', true]],
        [[2, 1, 'Mem-'], [3, 1, 'o-'], [4, 2, 'ry'], [2, 1, 'e-'], [1, 1, 'ter-'], [1, 3, 'nal.', true]]
      ], [{ startBeat: 0, durationBeats: 17, degree: 1, label: 'Pa' }]),
      'russian-obikhod': makeSlav(5, 76, 'Russian Vechnaya Pamyat', [
        [[0, 2, 'Vech-'], [2, 1, 'na-ya'], [4, 2, 'pa-'], [2, 2, 'myat,', true]],
        [[3, 1, 'vech-'], [2, 1, 'na-ya'], [1, 1, 'pa-'], [0, 3, 'myat.', true]]
      ], [{ startBeat: 0, durationBeats: 13, degree: 0, label: 'Do' }])
    }
  },
  {
    id: 'champion-leader',
    title: {
      en: 'To Thee the Champion Leader (Akathist)',
      el: L('Τῇ ὑπερμάχῳ Στρατηγῷ', 'Ti ypermacho Stratigo'),
      ru: L('Взбранной Воеводе', 'Vzbrannoy Voevode'),
      ar: L('إني أنا مدينتكِ', 'Inni ana madinatuki', true),
      ro: L('Apărătoare Doamnă', 'Apărătoare Doamnă'),
      sr: L('Взбраној Војводи', 'Vzbranoj Vojvodi'),
      bg: L('На Тебе, Поборнице', 'Na Tebe, Pobornitse'),
      ka: L('ზესთამბრძოლსა ჩუენსა', 'Zestambrdzolsa chuensa'),
      uk: L('Непереможній Воєводі', 'Neperemozhniy Voyevodi')
    },
    book: 'chantbooks',
    section: 'Akathist Hymn · Kontakion',
    genre: 'kontakion',
    tone: 8,
    settingType: 'scored',
    text: {
      en: 'To thee, the Champion Leader, we thy servants dedicate a feast of victory and of thanksgiving as ones rescued out of sufferings, O Theotokos.',
      el: L('Τῇ ὑπερμάχῳ στρατηγῷ τὰ νικητήρια, ὡς λυτρωθεῖσα τῶν δεινῶν εὐχαριστήρια...', 'Ti ypermacho stratigo ta nikitiria...'),
      ru: L('Взбранной Воеводе победительная, яко избавльшеся от злых, благодарственная...', 'Vzbrannoy Voevode pobeditelnaya...')
    },
    featuredTerms: ['akathist', 'kontakion', 'theotokos'],
    source: 'Non-Liturgical / Akathist · Plagal 4th',
    settings: {
      'byzantine-greek': makeByz(8, 'diatonic', 0, 96, 'Byzantine Plagal 4th (Akathist)', [
        [[0, 1, 'To'], [2, 1, 'thee,'], [3, 1, 'the'], [4, 2, 'Cham-', true], [5, 1, 'pi-on'], [4, 2, 'Lead-er,', true]],
        [[3, 1, 'we'], [4, 1, 'thy'], [3, 1, 'ser-'], [2, 1, 'vants'], [1, 1, 'sing'], [0, 3, 'praise.', true]]
      ], [{ startBeat: 0, durationBeats: 8, degree: 0, label: 'Ni' }, { startBeat: 8, durationBeats: 8, degree: 0, label: 'Ni' }]),
      'russian-obikhod': makeSlav(8, 98, 'Russian Akathist Kontakion', [
        [[0, 1, 'Vzbran-'], [2, 1, 'noy'], [3, 1, 'Vo-e-'], [4, 2, 'vo-de,', true]],
        [[3, 1, 'po-be-'], [2, 1, 'di-tel-'], [1, 1, 'na-ya'], [0, 3, 'te-be.', true]]
      ], [{ startBeat: 0, durationBeats: 11, degree: 0, label: 'Do' }])
    }
  }
];
