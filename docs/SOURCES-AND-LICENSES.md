# Sources, Attribution & Licensing

Melos is distributed as a **free, non-commercial** Pan-Orthodox liturgical study and chant practice application.

## 1. Official Liturgical Text Corpus (AGES Initiatives)

The offline JSON packs under `public/corpus/` are compiled by `tools/compile_ages_corpus.py` from the pinned commits listed in `tools/sources.json`:

| Repository | Pinned Commit | Content / Language | License |
| --- | --- | --- | --- |
| `AGES-Initiatives/ages-alwb-library-gr-gr-cog` | `a3be51ac70a10c9c803d2276f0f8711bb90e8718` | Patriarchal Greek liturgical texts (Church of Greece / Ecumenical Patriarchate) | Attribution required; non-commercial liturgical study use |
| `AGES-Initiatives/ages-alwb-library-en-us-dedes` | `3b8de5fefbfee135141948c9f39fb9e2c0072c88` | © Fr. Seraphim Dedes (English) | CC BY-NC-SA 4.0 |
| `AGES-Initiatives/ages-alwb-library-en-us-oca` | `f824d39fee170bc92dbf6bbde520aa6067b0299d` | © Orthodox Church in America (English) | CC BY-NC-SA 4.0 |
| `AGES-Initiatives/ages-alwb-library-en-us-goa` | `29c506f67d75e7cfd8640909ea58bb8992e26567` | © Greek Orthodox Archdiocese of America (English) | CC BY-NC-SA 4.0 |
| `AGES-Initiatives/ages-alwb-library-lash` | `ce3fec87fe327270f0e9db5c09cbbd6e099b2a0d` | © Archimandrite Ephrem Lash (English) | CC BY-NC-SA 4.0 |
| `AGES-Initiatives/ages-alwb-library-client-enpublic` | `cac19344becf5b5dec461796f1d382497037268a` | © Fr. Seraphim Dedes (Public English) | CC BY-NC-SA 4.0 |
| `AGES-Initiatives/alwb-library-en-us-goadedes` | `a14b0268d81a9cc488fadbeebd587e6b10a7f102` | GOA / Dedes English public edition | CC0 1.0 |

Adaptations of CC BY-NC-SA 4.0 materials under `public/corpus/` retain [Creative Commons Attribution–NonCommercial–ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/) terms independently of the application source code. CC0 materials retain their public domain dedication.

## 2. Pan-Orthodox Texts, Traditions & Chant Settings

- Traditional liturgical texts, acclamations, and musical recitation structures across **Greek/Byzantine**, **Russian/Church Slavonic (Obikhod & Znamenny)**, **Arabic/Antiochian**, **Romanian (*Psaltică*)**, **Serbian (*Karlovci*)**, **Bulgarian (*Zografou / Bolgarsky*)**, **Georgian (*Kartuli Galoba*)**, and **Ukrainian (*Kyivan / Galician*)** included in `src/data/` are drawn from public-domain / traditional Eastern Orthodox usage and educational adaptations.
- English Psalter excerpts reference public-domain Septuagint / KJV phrasing adapted for chanting practice.
- Optional community or parish language packs can be added following [`docs/CORPUS-PACK-FORMAT.md`](CORPUS-PACK-FORMAT.md).

## 3. UI Icons & Artwork

- All UI icons come from **`lucide-react`** (MIT License, human-designed vector icons).
- App launcher placeholders (`public/icons/melos-monogram.svg`, `icon-192.png`, `icon-512.png`) are flat typographic `Μ` monograms rendered with standard system serif text—zero AI-generated icons or sacred iconography are bundled.

## 4. Musical Settings Notice

- **Scored Settings** (`settingType: "scored"` in `src/data/scoredRepertoire.ts`) are hand-authored educational practice arrangements in 72-moria Byzantine intervals, 12-TET Slavic scales, and pure-fifth/neutral-interval Georgian tuning.
- **Formula Settings** (`settingType: "formula"` from `src/music/formulaEngine.ts`) programmatically project any compiled liturgical hymn onto traditional reciting-tone and cadential formulas for ear and pitch practice. They are labeled **Formula** in the app and are not a substitute for parish-approved musical scores or ecclesiastical review.
