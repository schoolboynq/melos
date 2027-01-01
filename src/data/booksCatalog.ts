import type { BookId, MultilingualText } from '../types/chant';

export interface BookMeta {
  id: BookId;
  title: MultilingualText;
  roleSummary: string;
  corpusFile?: string;
  isMenaion?: boolean;
  isNonLiturgical?: boolean;
  familyHint: string;
}

export const BOOKS_CATALOG: BookMeta[] = [
  {
    id: 'horologion',
    title: {
      en: 'Horologion (Book of Hours)',
      el: { script: 'Ὡρολόγιον', translit: 'Horologion' },
      ru: { script: 'Часослов', translit: 'Chasoslov' },
      ar: { script: 'السواعي', translit: 'Al-Sawa‘i', rtl: true },
      ro: { script: 'Ceaslov', translit: 'Ceaslov' },
      sr: { script: 'Часослов', translit: 'Časoslov' },
      bg: { script: 'Часослов', translit: 'Chasoslov' },
      ka: { script: 'ჟამნი', translit: 'Zhamni' },
      uk: { script: 'Часослов', translit: 'Chasoslov' }
    },
    roleSummary: 'Fixed daily cycle of prayer: Midnight Office, Matins, Hours, Vespers, and Compline.',
    corpusFile: 'corpus/horologion.json',
    familyHint: 'Daily Offices'
  },
  {
    id: 'octoechos',
    title: {
      en: 'Octoechos (Parakletike)',
      el: { script: 'Ὀκτώηχος / Παρακλητική', translit: 'Octoechos / Parakletike' },
      ru: { script: 'Октоих (Осмогласник)', translit: 'Oktoikh (Osmoglasnik)' },
      ar: { script: 'الأكتويخوس (المعزي)', translit: 'Al-Uktuikhus', rtl: true },
      ro: { script: 'Octoihul Mare', translit: 'Octoihul Mare' },
      sr: { script: 'Осмогласник / Октоих', translit: 'Osmoglasnik / Oktoih' },
      bg: { script: 'Октоих (Осмогласник)', translit: 'Oktoikh' },
      ka: { script: 'ოქტოიხოსი / პარაკლიტონი', translit: 'Oktoikhosi' },
      uk: { script: 'Октоїх (Осмогласник)', translit: 'Oktoikh' }
    },
    roleSummary: 'Eight-week cycle of Resurrectional and weekday hymns in all Eight Tones.',
    corpusFile: 'corpus/octoechos.json',
    familyHint: '8-Tone Cycle'
  },
  {
    id: 'menaion',
    title: {
      en: 'Menaion (Fixed Calendar)',
      el: { script: 'Μηναῖον', translit: 'Menaion' },
      ru: { script: 'Минея', translit: 'Mineya' },
      ar: { script: 'المينائيون', translit: 'Al-Mina’iyun', rtl: true },
      ro: { script: 'Mineiul', translit: 'Mineiul' },
      sr: { script: 'Минеј', translit: 'Minej' },
      bg: { script: 'Миней', translit: 'Miney' },
      ka: { script: 'თვენი', translit: 'Tveni' },
      uk: { script: 'Мінея', translit: 'Mineya' }
    },
    roleSummary: 'Twelve monthly volumes of fixed feasts and daily saints (Sept 1 – Aug 31).',
    isMenaion: true,
    familyHint: 'Fixed Feasts'
  },
  {
    id: 'triodion',
    title: {
      en: 'Lenten Triodion',
      el: { script: 'Τριῴδιον', translit: 'Triodion' },
      ru: { script: 'Триодь Постная', translit: 'Triod Postnaya' },
      ar: { script: 'التريودي', translit: 'Al-Triudi', rtl: true },
      ro: { script: 'Triodul', translit: 'Triodul' },
      sr: { script: 'Посни Триод', translit: 'Posni Triod' },
      bg: { script: 'Постен Триод', translit: 'Posten Triod' },
      ka: { script: 'მარხვანი', translit: 'Markhvani' },
      uk: { script: 'Постова Тріодь', translit: 'Postova Triod' }
    },
    roleSummary: 'Pre-Lent, Great Lent, and Great & Holy Week services leading to Pascha.',
    corpusFile: 'corpus/triodion.json',
    familyHint: 'Movable · Lent'
  },
  {
    id: 'pentecostarion',
    title: {
      en: 'Pentecostarion',
      el: { script: 'Πεντηκοστάριον', translit: 'Pentecostarion' },
      ru: { script: 'Триодь Цветная', translit: 'Triod Tsvetnaya' },
      ar: { script: 'البندكستاري', translit: 'Al-Bandakustari', rtl: true },
      ro: { script: 'Penticostarul', translit: 'Penticostarul' },
      sr: { script: 'Цветни Триод', translit: 'Cvetni Triod' },
      bg: { script: 'Цветен Триод', translit: 'Tsveten Triod' },
      ka: { script: 'ზატიკნი', translit: 'Zatikni' },
      uk: { script: 'Цвітна Тріодь', translit: 'Tsvitna Triod' }
    },
    roleSummary: 'Pascha through Ascension, Pentecost, and the Sunday of All Saints.',
    corpusFile: 'corpus/pentecostarion.json',
    familyHint: 'Movable · Pascha'
  },
  {
    id: 'hieratikon',
    title: {
      en: 'Divine Liturgy & Hieratikon',
      el: { script: 'Θεία Λειτουργία / Ἱερατικόν', translit: 'Theia Leitourgia / Hieratikon' },
      ru: { script: 'Служебник / Божеств. Литургия', translit: 'Sluzhebnik / Liturgiya' },
      ar: { script: 'القداس الإلهي / الإفخولوجيون', translit: 'Al-Quddas al-Ilahi', rtl: true },
      ro: { script: 'Liturghierul', translit: 'Liturghierul' },
      sr: { script: 'Служебник', translit: 'Služebnik' },
      bg: { script: 'Служебник', translit: 'Sluzhebnik' },
      ka: { script: 'ჟამისწირვა / კონდაკონი', translit: 'Zhamistsirva' },
      uk: { script: 'Служебник / Літургія', translit: 'Sluzhebnyk' }
    },
    roleSummary: 'Litanies, antiphons, Cherubic Hymn, Anaphora, and daily responses.',
    corpusFile: 'corpus/hieratikon.json',
    familyHint: 'Eucharist'
  },
  {
    id: 'psalter',
    title: {
      en: 'Psalter (Septuagint)',
      el: { script: 'Ψαλτήριον', translit: 'Psalterion' },
      ru: { script: 'Псалтирь', translit: 'Psaltir' },
      ar: { script: 'المزامير', translit: 'Al-Mazamir', rtl: true },
      ro: { script: 'Psaltirea', translit: 'Psaltirea' },
      sr: { script: 'Псалтир', translit: 'Psaltir' },
      bg: { script: 'Псалтир', translit: 'Psaltir' },
      ka: { script: 'ფსალმუნნი', translit: 'Psalmunni' },
      uk: { script: 'Псалтир', translit: 'Psaltyr' }
    },
    roleSummary: 'The 150 Psalms arranged in 20 Kathismata — heartbeat of Orthodox psalmody.',
    familyHint: 'Biblical Chant'
  },
  {
    id: 'euchologion',
    title: {
      en: 'Euchologion (Book of Needs)',
      el: { script: 'Εὐχολόγιον', translit: 'Euchologion' },
      ru: { script: 'Требник', translit: 'Trebnik' },
      ar: { script: 'الإفخولوجيون الصغير', translit: 'Al-Ifkhulujiyun', rtl: true },
      ro: { script: 'Molitfelnicul', translit: 'Molitfelnicul' },
      sr: { script: 'Требник', translit: 'Trebnik' },
      bg: { script: 'Требник', translit: 'Trebnik' },
      ka: { script: 'კურთხევანი', translit: 'Kurtkhevani' },
      uk: { script: 'Требник', translit: 'Trebnyk' }
    },
    roleSummary: 'Sacraments and occasional services: Baptism, Marriage, Unction, Funeral, Memorial.',
    corpusFile: 'corpus/euchologion.json',
    familyHint: 'Sacraments'
  },
  {
    id: 'heirmologion',
    title: {
      en: 'Heirmologion & Katavasias',
      el: { script: 'Εἱρμολόγιον', translit: 'Heirmologion' },
      ru: { script: 'Ирмологий', translit: 'Irmologiy' },
      ar: { script: 'الأرمولوجيون', translit: 'Al-Armulujiyun', rtl: true },
      ro: { script: 'Irmologhion / Catavasier', translit: 'Irmologhion' },
      sr: { script: 'Ирмологион', translit: 'Irmologion' },
      bg: { script: 'Ирмологий', translit: 'Irmologiy' },
      ka: { script: 'ძლისპირნი', translit: 'Dzlispirni' },
      uk: { script: 'Ірмологіон', translit: 'Irmolohion' }
    },
    roleSummary: 'Model melodies (Heirmoi, Automela, Prosomoia) and seasonal Katavasias.',
    corpusFile: 'corpus/heirmologion.json',
    familyHint: 'Model Melodies'
  },
  {
    id: 'anastasimatarion',
    title: {
      en: 'Anastasimatarion',
      el: { script: 'Ἀναστασιματάριον', translit: 'Anastasimatarion' },
      ru: { script: 'Воскресник', translit: 'Voskresnik' },
      ar: { script: 'كتاب القياميات', translit: 'Kitab al-Qiyamiyat', rtl: true },
      ro: { script: 'Anastasimatariul', translit: 'Anastasimatariul' },
      sr: { script: 'Васкрсник', translit: 'Vaskrsnik' },
      bg: { script: 'Възкресник', translit: 'Vazkresnik' },
      ka: { script: 'აღდგომის გალობანი', translit: 'Aghdgomis Galobani' },
      uk: { script: 'Воскресник', translit: 'Voskresnyk' }
    },
    roleSummary: 'Chanter’s musical book of Sunday Resurrectional hymns in all 8 Modes.',
    familyHint: 'Musical Book'
  },
  {
    id: 'eothina',
    title: {
      en: '11 Sunday Eothina',
      el: { script: 'Ἑωθινά', translit: 'Eothina' },
      ru: { script: 'Евангельские стихиры', translit: 'Evangelskie stikhiri' },
      ar: { script: 'الإيوثينا (الصباحيات)', translit: 'Al-Iyuthina', rtl: true },
      ro: { script: 'Stihirile Evanghelice', translit: 'Stihirile Evanghelice' },
      sr: { script: 'Јутарње стихире', translit: 'Jutarnje stihire' },
      bg: { script: 'Евангелски стихири', translit: 'Evangelski stikhiri' },
      ka: { script: 'ცისკრის დასდებელნი', translit: 'Tsiskris Dasdebelni' },
      uk: { script: 'Євангельські стихири', translit: 'Yevanhelski stykhyry' }
    },
    roleSummary: 'Eleven Matins Doxastika paired with the 11 Resurrection Gospel readings.',
    corpusFile: 'corpus/eothina.json',
    familyHint: 'Matins Cycle'
  },
  {
    id: 'chantbooks',
    title: {
      en: 'Obikhod, Akathist & Non-Liturgical',
      el: { script: 'Ἀκάθιστος / Παρακλήσεις', translit: 'Akathistos / Parakleseis' },
      ru: { script: 'Обиход / Акафистник', translit: 'Obikhod / Akafistnik' },
      ar: { script: 'المديح / صلاة البراكليسي', translit: 'Al-Madih / Baraklisi', rtl: true },
      ro: { script: 'Acatistier / Paraclis', translit: 'Acatistier / Paraclis' },
      sr: { script: 'Акатистник / Карловачки', translit: 'Akatistnik' },
      bg: { script: 'Акатистник / Псалтикия', translit: 'Akatistnik' },
      ka: { script: 'დაუჯდომელი / საგალობლები', translit: 'Daujdomeli' },
      uk: { script: 'Акафістник / Обиход', translit: 'Akafistnyk' }
    },
    roleSummary: 'Non-liturgical devotions, Akathist hymns, Paraklesis, Obikhod & paraliturgical chant.',
    isNonLiturgical: true,
    familyHint: 'Devotional & Chant'
  }
];

export const BOOK_MAP: Record<BookId, BookMeta> = Object.fromEntries(
  BOOKS_CATALOG.map((b) => [b.id, b])
) as Record<BookId, BookMeta>;
