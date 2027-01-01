import { describe, expect, it } from 'vitest';
import { buildFormulaSetting } from '../src/music/formulaEngine';
import { TRADITIONS } from '../src/data/traditions';
import { buildTimeline, resolveBeatState } from '../src/audio/practiceEngine';

describe('Pan-Orthodox Formula Engine (All 8 Traditions × 8 Tones)', () => {
  const sampleText =
    'When the stone had been sealed, and soldiers guarded Thy pure body, Thou didst rise on the third day, O Savior, granting life.';

  it('generates valid playable scores for all 64 tradition × tone combinations', () => {
    for (const trad of TRADITIONS) {
      for (let tone = 1; tone <= 8; tone++) {
        const setting = buildFormulaSetting(sampleText, tone, 'apolytikion', trad.id);
        expect(setting.notes.length, `${trad.id} tone ${tone}`).toBeGreaterThan(5);
        expect(setting.ison.length, `${trad.id} tone ${tone} ison`).toBeGreaterThan(0);
        expect(setting.settingType).toBe('formula');
        expect(setting.tuningSystem).toBe(trad.tuningSystem);

        // Every note has a valid neume
        for (const n of setting.notes) {
          expect(n.neume).toBeTruthy();
          expect(n.beats).toBeGreaterThan(0);
        }

        // Georgian Kartuli Galoba includes the middle voice (Modzakhili)
        if (trad.id === 'georgian-galoba') {
          expect(setting.middleVoice?.length).toBeGreaterThan(0);
        }

        // Timeline & beat state resolve cleanly
        const tl = buildTimeline(setting, 130.81, 0);
        const st = resolveBeatState(tl, 0.5, 'melos');
        expect(st.note).not.toBeNull();
        expect(st.ison).not.toBeNull();
        expect(st.targetHz).toBeGreaterThan(60);
      }
    }
  });
});
