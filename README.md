# Melos — Pan-Orthodox Eastern Orthodox Chanter Practice Studio

An offline-first smartphone practice studio and liturgical learning companion (**Android**, **Apple iOS / iPadOS** via Capacitor Xcode project + Safari offline PWA, and **Desktop**) for Eastern Orthodox chanters.

## Download & Install

- **Android APK (`v1.0.0`, signed, Android 7.0+):** [Melos-1.0.0.apk](https://github.com/schoolboynq/melos/releases/download/v1.0.0/Melos-1.0.0.apk) · [SHA-256](https://github.com/schoolboynq/melos/releases/download/v1.0.0/Melos-1.0.0.apk.sha256) · [Releases](https://github.com/schoolboynq/melos/releases)
- **Live Offline Web / iPhone & iPad PWA:** [schoolboynq.github.io/melos](https://schoolboynq.github.io/melos/) (in Safari on iPhone/iPad: **Share → Add to Home Screen**)
- **Privacy:** Zero `INTERNET` permission on Android. All pitch detection runs locally on-device with no audio recorded or uploaded.

## What Melos Does

- **Chant & Match (Live On-Device Pitch Tracking)**: Sing into your smartphone microphone and match either the **top part** (*Melos / Melody / Lahn / Pojanje / Mtkmeli*) or the **drone/bass** (*Ison / Bass / Bani*) with real-time moria/cent feedback and upcoming shift cues. Runs 100% on-device with no recording or upload.
- **Eight Pan-Orthodox Chant Traditions (Switchable Anytime)**:
  1. **Greek / Byzantine** (`Ελληνικά`, 72-moria *Psaltiki*, shifting *Ison*)
  2. **Russian / Church Slavonic** (`Обиход / Знаменный`, 12-TET, *Bass*)
  3. **Arabic / Antiochian** (`العربية`, 72-moria Levantine phrasing, RTL)
  4. **Romanian / Psaltică** (`Română`, 72-moria Byzantine intervals)
  5. **Serbian / Karlovci** (`Српски / Srpski`, *Osmoglasnik*)
  6. **Bulgarian / Eastern** (`Български`, Zografou Byzantine & *Bolgarsky Rospev*)
  7. **Georgian / Kartuli Galoba** (`ქართული`, 3-voice *Mtkmeli / Modzakhili / Bani* with pure-fifth tuning)
  8. **Ukrainian / Kyivan** (`Українська`, *Kyivan & Galician Rozspiv*)
- **Accessible-First Notation**: Scrolling **Pitch Ribbon + lyrics + Ison cues** by default, with one-tap toggles for **Byzantine Neumes (*Psaltiki*)** and **Western 5-Line Staff**.
- **Official Liturgical & Non-Liturgical Books Offline**: 25 hand-scored practice chants plus **3,554 compiled official entries** from pinned AGES Initiatives libraries (parallel English + Patriarchal Greek with phonetic transliterations) across **Horologion, Octoechos (all 8 tones), Menaion (all 12 months), Triodion, Pentecostarion, Heirmologion, Euchologion, Hieratikon/Divine Liturgy, Eothina, Psalter, Anastasimatarion**, and **Obikhod/Akathist**.
- **Interactive Pan-Orthodox Education**: Multi-select any combination of the 8 liturgical languages (plus English), tap dotted liturgical words for instant etymology & cross-language cards, take vocabulary and **8-Tone ear-training quizzes**, and warm up on the **Chant Stand Ison Pad & Tuner**.
- **Strict Icon Policy**: Zero AI-generated icons or sacred iconography. Uses `lucide-react` (MIT) UI icons and a minimal flat typographic `Μ` monogram placeholder (`public/icons/`) you can swap anytime.

## Quick Commands

```sh
npm install
npm run build         # TypeScript check + Vite production bundle (dist/)
npm test              # Vitest DSP, scale, formula, calendar, corpus & glossary tests
npm run corpus:build  # Rebuild public/corpus/ from pinned official AGES archives
npx cap sync          # Sync dist/ into android/ and ios/
```

See [docs/DESIGN-BRIEF.md](docs/DESIGN-BRIEF.md), [docs/SOURCES-AND-LICENSES.md](docs/SOURCES-AND-LICENSES.md), [docs/CORPUS-PACK-FORMAT.md](docs/CORPUS-PACK-FORMAT.md), and [docs/IOS-BUILD.md](docs/IOS-BUILD.md).
