import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { computeOrthodoxPascha, getLiturgicalDayInfo, gregorianToJulianMonthDay } from '../src/data/calendar';
import type { CorpusEntry, CorpusManifest } from '../src/types/chant';

const CORPUS_DIR = path.resolve(process.cwd(), 'public', 'corpus');

describe('Orthodox Calendar & Compiled Official AGES Corpus', () => {
  it('computes exact canonical Orthodox Pascha dates', () => {
    expect(computeOrthodoxPascha(2025).toISOString().slice(0, 10)).toBe('2025-04-20');
    expect(computeOrthodoxPascha(2026).toISOString().slice(0, 10)).toBe('2026-04-12');
    expect(computeOrthodoxPascha(2027).toISOString().slice(0, 10)).toBe('2027-05-02');
  });

  it('computes Weekly Tone 1 on Thomas Sunday and handles Old Calendar conversion', () => {
    // 2026-04-19 is Thomas Sunday (Pascha 2026 + 7 days) -> Tone 1
    const thomas = getLiturgicalDayInfo(new Date(2026, 3, 19), 'new');
    expect(thomas.weeklyTone).toBe(1);
    expect(thomas.season).toBe('Pentecostarion');

    // Old Calendar offset in 2026 is 13 days
    const jul = gregorianToJulianMonthDay(new Date(Date.UTC(2026, 0, 7)));
    expect(jul).toEqual({ month: 12, day: 25 });
  });

  it('validates every compiled JSON pack in public/corpus/', () => {
    const manifestPath = path.join(CORPUS_DIR, 'manifest.json');
    expect(fs.existsSync(manifestPath)).toBe(true);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as CorpusManifest;
    expect(manifest.totalEntries).toBeGreaterThan(2000);

    // Check every standalone book file
    for (const b of manifest.books) {
      if (b.id === 'menaion') continue;
      const fullPath = path.join(CORPUS_DIR, b.file.replace(/^corpus\//, ''));
      expect(fs.existsSync(fullPath), fullPath).toBe(true);
      const rows = JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as CorpusEntry[];
      expect(rows.length).toBe(b.count);
      expect(rows.length).toBeGreaterThan(20);
      expect(rows.some((r) => r.en.length > 20 && r.gr.length > 10)).toBe(true);
    }

    // Check all 12 Menaion monthly packs
    let menaionSum = 0;
    for (let m = 1; m <= 12; m++) {
      const mp = path.join(CORPUS_DIR, 'menaion', `m${String(m).padStart(2, '0')}.json`);
      expect(fs.existsSync(mp), mp).toBe(true);
      const rows = JSON.parse(fs.readFileSync(mp, 'utf-8')) as CorpusEntry[];
      expect(rows.length).toBeGreaterThan(100);
      menaionSum += rows.length;
    }
    const menMeta = manifest.books.find((b) => b.id === 'menaion');
    expect(menaionSum).toBe(menMeta?.count);
  });
});
