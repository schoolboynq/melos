# Melos — Design Brief

Status: User-confirmed & expanded to Pan-Orthodox scope (2026-12-31)

## Product Vision
An offline-first smartphone practice studio and liturgical learning companion for Eastern Orthodox chanters (**Android**, **Apple iOS** via Capacitor Xcode project + instant Safari PWA, and **Desktop**).

## Pan-Orthodox Traditions & Languages (8 + English Bridge)
Users can switch the **Active Chant Tradition** anytime and multi-select **any combination** of study languages (individual toggles or presets: *Greek & Russian*, *Byzantine Family*, *Slavic Family*, *All 8 Pan-Orthodox*):

1. **Greek / Byzantine** (`byzantine-greek`, `el`) — *Psaltiki*, 72-moria Chrysanthine scales, shifting Ison + Melos, 8 *Echoi* (`Ελληνικά`).
2. **Russian / Church Slavonic** (`russian-obikhod`, `ru`) — *Obikhod & Znamenny*, 12-TET modal/choral, Bass/Pedal + Melody, 8 *Glasy* (`Церковнославянский / Русский`).
3. **Arabic / Antiochian** (`antiochian-arabic`, `ar`, RTL) — *Antiochian Byzantine*, 72-moria Levantine phrasing, Ison (`إيسون`) + Lahn (`لحن`), 8 *Alhan* (`العربية`).
4. **Romanian** (`romanian-psaltica`, `ro`) — *Psaltică Românească*, 72-moria Byzantine intervals & neumes, Ison + Melos, 8 *Glasuri* (`Română`).
5. **Serbian** (`serbian-karlovci`, `sr`) — *Karlovci Chant / Osmoglasnik*, 12-TET modal recitatives & cadences, Bass/Ison + Pojanje, 8 *Glasovi* (`Српски / Srpski`).
6. **Bulgarian** (`bulgarian-eastern`, `bg`) — *Eastern Zografou Byzantine & Bolgarsky Rospev*, 72-moria + Bulgarian cadences, Ison (`Исон`) + Melos, 8 *Glasove* (`Български`).
7. **Georgian** (`georgian-galoba`, `ka`) — *Kartuli Galoba*, ancient 3-voice polyphonic chant: Top *Mtkmeli* (`მთქმელი`), Middle *Modzakhili*, and Bass *Bani* (`ბანი`), pure-fifth / neutral-interval tuning, 8 *Khmebi* (`ქართული`).
8. **Ukrainian / Kyivan** (`ukrainian-kyivan`, `uk`) — *Kyivan & Galician Rozspiv*, 12-TET modal recitation + Bass & Top Voice, 8 *Hlasy* (`Українська`).

## Practice Experience ("Just Chant and Match")
- Default view: accessible **Pitch Ribbon + highlighted lyrics + Ison/Bass cues** (no notation reading required to start).
- One-tap toggles for **Byzantine Neumes (Psaltiki)** and **Western 5-Line Staff** (individually or stacked with Pitch Ribbon).
- Roles: **Match Top Part** (*Melos / Melody / Lahn / Pojanje / Mtkmeli*), **Match Ison / Bass** (*Ison / Bass / Bani*), **Listen / Demo**, and full-screen **Chant Stand Ison/Bass Pad + Tuner**.

## Visual & Icon Policy (Strict)
- **Zero AI-generated images, icons, or sacred iconography anywhere** in the app or store assets.
- **UI icons**: `lucide-react` (human-designed open-source MIT vector icon set) exclusively.
- **Launcher / Favicon placeholder**: Minimal flat typographic monogram (`Μ` on `#6a1b22` burgundy with a hairline `#cfa54f` frame in `public/icons/melos-monogram.svg`, `icon-192.png`, `icon-512.png`). Replace freely with your own human-made emblem or parish seal anytime.
- **Musical notation**: Standard Byzantine *Psaltiki* neume typography and Western 5-line staff symbols only.
- **Theme tokens**: Burgundy-and-gold liturgical book companion matching **Orthodox Horologion** (`parchment`, `light`, `dark`), plus full RTL layout support (`dir="rtl"`) for Arabic and Unicode-safe font stacks for Greek, Cyrillic, Arabic, and Georgian Mkhedruli.

## Distribution & Architecture
- **Free / non-commercial** distribution — unlocks pinned official **AGES Initiatives** liturgical libraries (Patriarchal Greek + English CC BY-NC-SA 4.0 / CC0) across Horologion, Octoechos, Menaion, Triodion, Pentecostarion, Heirmologion, Euchologion, Hieratikon/Divine Liturgy, and Eothina, alongside public-domain Pan-Orthodox texts & chant formulas.
- **Offline-first Vite + React 18 + TypeScript + Web Audio DSP (`AudioWorklet` + `AnalyserNode` fallback)** wrapped with **Capacitor 6.2.4** (Android APK built locally on Windows with SDK 34 / JDK 21 / Gradle 8.9; ready-to-archive iOS Xcode project; instant Safari offline PWA).
