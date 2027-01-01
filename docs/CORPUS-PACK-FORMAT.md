# Corpus Pack Format (Pan-Orthodox Extensibility)

Melos loads offline liturgical book packs from `public/corpus/` (copied verbatim into `dist/corpus/`, Android APK assets, and iOS bundle assets).

## Directory Layout
```text
public/corpus/
  manifest.json            # Book index, counts, source SHAs, licenses
  horologion.json
  octoechos.json
  triodion.json
  pentecostarion.json
  heirmologion.json
  euchologion.json
  hieratikon.json
  eothina.json
  menaion/
    m01.json ... m12.json
```

## Entry Schema (`CorpusEntry`)
Each book JSON file is an array of entries (or `{ book, entries: CorpusEntry[] }`):
```json
{
  "id": "oc.m1.d1.ocVE.Apolytikion1",
  "book": "octoechos",
  "section": "Mode 1 · Sunday Vespers",
  "title": "Apolytikion (Mode 1)",
  "tone": 1,
  "melodyRef": "When the stone",
  "genre": "apolytikion",
  "en": "When the stone had been sealed by the Jews...",
  "gr": "Τοῦ λίθου σφραγισθέντος ὑπὸ τῶν Ἰουδαίων...",
  "grTranslit": "Tou lithou sphragisthentos ypo ton Ioudaion...",
  "langs": {
    "ar": { "script": "إنَّ الحَجَرَ...", "translit": "Inna al-hajara...", "rtl": true },
    "ru": { "script": "Камени запечатану...", "translit": "Kameni zapechatanu..." }
  },
  "source": "dedes / gr-gr-cog"
}
```

Any community or parish can contribute additional language packs (Arabic, Romanian, Serbian, Bulgarian, Georgian, Ukrainian, Slavonic, etc.) by populating the optional `langs` map (`el | ru | ar | ro | sr | bg | ka | uk`) with proper attribution and license metadata in `manifest.json`.
