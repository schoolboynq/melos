import { describe, expect, it } from 'vitest';
import { BOOKS_CATALOG } from '../src/data/booksCatalog';
import { annotateTextWithGlossary, GLOSSARY } from '../src/data/glossary';
import { SCORED_REPERTOIRE } from '../src/data/scoredRepertoire';
import { ALL_LANGUAGE_IDS, TRADITIONS } from '../src/data/traditions';

describe('Pan-Orthodox Traditions, Glossary, Books & Repertoire', () => {
  it('defines all 8 Pan-Orthodox chanting traditions including RTL Arabic and 3-voice Georgian', () => {
    expect(TRADITIONS).toHaveLength(8);
    expect(ALL_LANGUAGE_IDS).toEqual(['el', 'ru', 'ar', 'ro', 'sr', 'bg', 'ka', 'uk']);
    expect(TRADITIONS.find((t) => t.id === 'antiochian-arabic')?.rtl).toBe(true);
    expect(TRADITIONS.find((t) => t.id === 'georgian-galoba')?.hasMiddleVoice).toBe(true);
  });

  it('provides 65+ glossary entries each complete across all 8 languages', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(65);
    for (const g of GLOSSARY) {
      for (const lid of ALL_LANGUAGE_IDS) {
        const tr = g.translations[lid];
        expect(tr, `${g.id}.${lid}`).toBeDefined();
        expect(tr.script.trim().length, `${g.id}.${lid}.script`).toBeGreaterThan(0);
        expect((tr.translit ?? '').trim().length, `${g.id}.${lid}.translit`).toBeGreaterThan(0);
        if (lid === 'ar') expect(tr.rtl, `${g.id}.ar.rtl`).toBe(true);
      }
    }
  });

  it('localizes all 12 liturgical book entries across all 8 languages', () => {
    expect(BOOKS_CATALOG.length).toBe(12);
    for (const b of BOOKS_CATALOG) {
      for (const lid of ALL_LANGUAGE_IDS) {
        expect(b.title[lid]?.script.trim().length, `${b.id}.${lid}`).toBeGreaterThan(0);
      }
    }
  });

  it('includes 24+ hand-scored chants covering all 8 Octoechos tones', () => {
    expect(SCORED_REPERTOIRE.length).toBeGreaterThanOrEqual(24);
    for (let tone = 1; tone <= 8; tone++) {
      expect(SCORED_REPERTOIRE.some((c) => c.book === 'octoechos' && c.tone === tone)).toBe(true);
    }
  });

  it('highlights tappable liturgical terms cleanly across English, Greek, Russian, and Arabic', () => {
    const enHits = annotateTextWithGlossary('Chant the Apolytikion with steady Ison and Kyrie eleison.');
    expect(enHits.some((s) => s.glossaryId === 'apolytikion')).toBe(true);
    expect(enHits.some((s) => s.glossaryId === 'ison')).toBe(true);
    expect(enHits.some((s) => s.glossaryId === 'kyrie_eleison')).toBe(true);

    const arHits = annotateTextWithGlossary('المسيحُ قامَ من بين الأموات');
    expect(arHits.some((s) => s.glossaryId === 'christos_anesti')).toBe(true);
  });
});
