import { degreeToHz, pitchError } from './byzantineScales';
import type {
  ChantNote,
  HarmonyNote,
  IsonSpan,
  PracticeRecord,
  PracticeRole,
  TraditionId,
  TraditionSetting
} from '../types/chant';

export interface TimedNote extends ChantNote {
  index: number;
  startBeat: number;
  endBeat: number;
  hz: number;
}

export interface TimedIson extends IsonSpan {
  index: number;
  endBeat: number;
  hz: number;
}

export interface TimedHarmony extends HarmonyNote {
  endBeat: number;
  hz: number;
}

export interface TimelineSnapshot {
  totalBeats: number;
  notes: TimedNote[];
  ison: TimedIson[];
  middleVoice: TimedHarmony[];
  phraseRanges: Array<{ phraseIndex: number; startBeat: number; endBeat: number }>;
}

export function buildTimeline(
  setting: TraditionSetting,
  baseNiHz: number,
  transposeSemitones = 0
): TimelineSnapshot {
  let cursor = 0;
  const notes: TimedNote[] = setting.notes.map((n, index) => {
    const startBeat = cursor;
    const endBeat = cursor + n.beats;
    cursor = endBeat;
    return {
      ...n,
      index,
      startBeat,
      endBeat,
      hz: degreeToHz(n.degree, setting.genus, baseNiHz, transposeSemitones, n.moria)
    };
  });

  const totalBeats = cursor;
  const ison: TimedIson[] = setting.ison.map((span, index) => ({
    ...span,
    index,
    endBeat: span.startBeat + span.durationBeats,
    hz: degreeToHz(span.degree, setting.genus, baseNiHz, transposeSemitones, span.moria)
  }));

  const middleVoice: TimedHarmony[] = (setting.middleVoice ?? []).map((h) => ({
    ...h,
    endBeat: h.startBeat + h.durationBeats,
    hz: degreeToHz(h.degree, setting.genus, baseNiHz, transposeSemitones, h.moria)
  }));

  const phraseMap = new Map<number, { startBeat: number; endBeat: number }>();
  for (const n of notes) {
    const existing = phraseMap.get(n.phraseIndex);
    if (!existing) phraseMap.set(n.phraseIndex, { startBeat: n.startBeat, endBeat: n.endBeat });
    else existing.endBeat = Math.max(existing.endBeat, n.endBeat);
  }
  const phraseRanges = [...phraseMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([phraseIndex, r]) => ({ phraseIndex, ...r }));

  return { totalBeats, notes, ison, middleVoice, phraseRanges };
}

export interface ActiveBeatState {
  note: TimedNote | null;
  ison: TimedIson | null;
  middle: TimedHarmony | null;
  upcomingIson: { span: TimedIson; beatsUntil: number } | null;
  targetHz: number | null;
}

export function resolveBeatState(
  timeline: TimelineSnapshot,
  beat: number,
  role: PracticeRole
): ActiveBeatState {
  const note =
    timeline.notes.find((n) => beat >= n.startBeat && beat < n.endBeat) ??
    timeline.notes[timeline.notes.length - 1] ??
    null;

  const ison =
    timeline.ison.find((s) => beat >= s.startBeat && beat < s.endBeat) ??
    timeline.ison[timeline.ison.length - 1] ??
    null;

  const middle =
    timeline.middleVoice.find((h) => beat >= h.startBeat && beat < h.endBeat) ?? null;

  let upcomingIson: ActiveBeatState['upcomingIson'] = null;
  if (ison) {
    const next = timeline.ison[ison.index + 1];
    if (next && next.degree !== ison.degree) {
      const beatsUntil = next.startBeat - beat;
      if (beatsUntil > 0 && beatsUntil <= 4.0) {
        upcomingIson = { span: next, beatsUntil };
      }
    }
  }

  const targetHz = role === 'ison' ? ison?.hz ?? null : note?.hz ?? null;
  return { note, ison, middle, upcomingIson, targetHz };
}

export class SessionScorer {
  private samples = 0;
  private matched = 0;
  private absCentsSum = 0;
  private absMoriaSum = 0;
  private shiftSamples = 0;
  private shiftMatched = 0;
  private streakMs = 0;
  private lastSampleAt = 0;
  private phraseErrors = new Map<number, { count: number; sum: number }>();

  reset(): void {
    this.samples = 0;
    this.matched = 0;
    this.absCentsSum = 0;
    this.absMoriaSum = 0;
    this.shiftSamples = 0;
    this.shiftMatched = 0;
    this.streakMs = 0;
    this.lastSampleAt = 0;
    this.phraseErrors.clear();
  }

  record(
    detectedHz: number | null,
    targetHz: number | null,
    phraseIndex: number,
    nearIsonShift: boolean,
    nowMs: number
  ): void {
    if (!detectedHz || !targetHz) {
      this.streakMs = 0;
      this.lastSampleAt = nowMs;
      return;
    }
    const cmp = pitchError(detectedHz, targetHz);
    this.samples++;
    this.absCentsSum += cmp.absCents;
    this.absMoriaSum += Math.abs(cmp.moria);
    if (cmp.rating === 'perfect' || cmp.rating === 'good') {
      this.matched++;
      const dt = this.lastSampleAt > 0 ? Math.min(200, Math.max(0, nowMs - this.lastSampleAt)) : 50;
      this.streakMs += dt;
    } else {
      this.streakMs = 0;
    }
    if (nearIsonShift) {
      this.shiftSamples++;
      if (cmp.rating === 'perfect' || cmp.rating === 'good' || cmp.rating === 'close') {
        this.shiftMatched++;
      }
    }
    const pe = this.phraseErrors.get(phraseIndex) ?? { count: 0, sum: 0 };
    pe.count++;
    pe.sum += cmp.absCents;
    this.phraseErrors.set(phraseIndex, pe);
    this.lastSampleAt = nowMs;
  }

  getSummary(): {
    samples: number;
    accuracyPct: number;
    meanAbsCents: number;
    meanAbsMoria: number;
    isonShiftScore: number;
    steadyStreakMs: number;
    hardestPhraseIndex: number | null;
  } {
    if (this.samples === 0) {
      return {
        samples: 0,
        accuracyPct: 0,
        meanAbsCents: 0,
        meanAbsMoria: 0,
        isonShiftScore: 0,
        steadyStreakMs: 0,
        hardestPhraseIndex: null
      };
    }
    let hardest: number | null = null;
    let hardestAvg = -1;
    for (const [pIdx, data] of this.phraseErrors.entries()) {
      const avg = data.sum / data.count;
      if (avg > hardestAvg) {
        hardestAvg = avg;
        hardest = pIdx;
      }
    }
    return {
      samples: this.samples,
      accuracyPct: Math.round((this.matched / this.samples) * 100),
      meanAbsCents: Math.round((this.absCentsSum / this.samples) * 10) / 10,
      meanAbsMoria: Math.round((this.absMoriaSum / this.samples) * 100) / 100,
      isonShiftScore:
        this.shiftSamples > 0 ? Math.round((this.shiftMatched / this.shiftSamples) * 100) : Math.round((this.matched / this.samples) * 100),
      steadyStreakMs: Math.round(this.streakMs),
      hardestPhraseIndex: hardest
    };
  }
}

const HISTORY_KEY = 'melos_practice_history_v1';

export function loadPracticeHistory(): PracticeRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePracticeRecord(
  chantId: string,
  traditionId: TraditionId,
  role: PracticeRole,
  summary: ReturnType<SessionScorer['getSummary']>
): PracticeRecord[] {
  if (summary.samples < 4) return loadPracticeHistory();
  const next: PracticeRecord[] = [
    {
      chantId,
      traditionId,
      role,
      accuracyPct: summary.accuracyPct,
      meanAbsCents: summary.meanAbsCents,
      meanAbsMoria: summary.meanAbsMoria,
      isonShiftScore: summary.isonShiftScore,
      completedAt: Date.now()
    },
    ...loadPracticeHistory()
  ].slice(0, 80);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch { /* quota ignored */ }
  return next;
}
