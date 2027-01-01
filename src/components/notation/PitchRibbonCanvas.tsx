import { useEffect, useRef } from 'react';
import { degreeToMoria, formatDegreeLabel, hzToMoriaOffset, pitchError } from '../../audio/byzantineScales';
import type { TimelineSnapshot } from '../../audio/practiceEngine';
import { TRADITION_MAP } from '../../data/traditions';
import type { PracticeRole, TraditionId, TraditionSetting } from '../../types/chant';

export interface PitchSamplePoint {
  beat: number;
  hz: number;
  targetHz: number;
}

interface Props {
  timeline: TimelineSnapshot;
  setting: TraditionSetting;
  traditionId: TraditionId;
  role: PracticeRole;
  currentBeat: number;
  baseNiHz: number;
  transposeSemitones: number;
  pitchTrail: PitchSamplePoint[];
  liveHz: number | null;
}

export function PitchRibbonCanvas({
  timeline,
  setting,
  traditionId,
  role,
  currentBeat,
  baseNiHz,
  transposeSemitones,
  pitchTrail,
  liveHz
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const meta = TRADITION_MAP[traditionId];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssW = canvas.clientWidth || 360;
    const cssH = canvas.clientHeight || 228;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    const styles = getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue('--canvas-bg').trim() || '#fcf8ef';
    const grid = styles.getPropertyValue('--canvas-grid').trim() || 'rgba(143,107,41,0.18)';
    const ink = styles.getPropertyValue('--ink').trim() || '#241d17';
    const muted = styles.getPropertyValue('--ink-muted').trim() || '#685b4d';
    const rubric = styles.getPropertyValue('--rubric').trim() || '#9e2a2b';
    const accent = styles.getPropertyValue('--accent').trim() || '#8f6b29';
    const ok = styles.getPropertyValue('--ok').trim() || '#266b43';
    const warn = styles.getPropertyValue('--warn').trim() || '#a66213';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cssW, cssH);

    // Vertical moria range across all notes & ison
    const allMoria: number[] = [];
    timeline.notes.forEach((n) => allMoria.push(n.moria ?? degreeToMoria(n.degree, setting.genus)));
    timeline.ison.forEach((s) => allMoria.push(s.moria ?? degreeToMoria(s.degree, setting.genus)));
    const minM = Math.min(...allMoria, 0) - 8;
    const maxM = Math.max(...allMoria, 42) + 10;
    const mSpan = Math.max(24, maxM - minM);

    const leftPad = 42;
    const topPad = 14;
    const botPad = 24;
    const plotH = cssH - topPad - botPad;
    const yForMoria = (m: number) => topPad + (1 - (m - minM) / mSpan) * plotH;

    // Horizontal scrolling window in beats
    const visibleBeats = 9.0;
    const playheadX = leftPad + (cssW - leftPad) * 0.28;
    const pxPerBeat = (cssW - leftPad) / visibleBeats;
    const xForBeat = (b: number) => playheadX + (b - currentBeat) * pxPerBeat;

    // Draw scale degree grid lines
    ctx.font = '600 10.5px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    for (let deg = -4; deg <= 10; deg++) {
      const m = degreeToMoria(deg, setting.genus);
      if (m < minM || m > maxM) continue;
      const y = yForMoria(m);
      ctx.strokeStyle = deg === setting.baseDegree ? accent : grid;
      ctx.lineWidth = deg === setting.baseDegree ? 1.25 : 0.8;
      ctx.beginPath();
      ctx.moveTo(leftPad, y);
      ctx.lineTo(cssW, y);
      ctx.stroke();

      ctx.fillStyle = deg === setting.baseDegree ? rubric : muted;
      ctx.textAlign = 'right';
      ctx.fillText(formatDegreeLabel(deg, meta.family), leftPad - 6, y);
    }

    // Draw Ison / Bass lane spans
    for (const s of timeline.ison) {
      const x1 = xForBeat(s.startBeat);
      const x2 = xForBeat(s.endBeat);
      if (x2 < leftPad || x1 > cssW) continue;
      const m = s.moria ?? degreeToMoria(s.degree, setting.genus);
      const y = yForMoria(m);
      const isTarget = role === 'ison';
      const drawX = Math.max(leftPad, x1);
      const drawW = Math.min(cssW, x2) - drawX;
      if (drawW <= 0) continue;

      ctx.fillStyle = isTarget ? rubric : 'rgba(143, 107, 41, 0.28)';
      ctx.globalAlpha = isTarget ? 0.82 : 0.9;
      ctx.fillRect(drawX, y - (isTarget ? 9 : 6), drawW - 1, isTarget ? 18 : 12);
      ctx.globalAlpha = 1;

      if (drawW > 40) {
        ctx.fillStyle = isTarget ? '#fffdf8' : rubric;
        ctx.font = '700 9.5px system-ui, sans-serif';
        ctx.textAlign = 'left';
        const lbl = s.label || `${meta.supportPartLabel.split(' ')[0]} ${formatDegreeLabel(s.degree, meta.family)}`;
        const lblY = isTarget ? y : y + 13;
        if (lblY < cssH - botPad - 6) {
          ctx.fillText(lbl, Math.max(drawX + 6, x1 + 6), lblY);
        }
      }
    }

    // Draw optional Georgian middle harmony voice (Modzakhili)
    if (timeline.middleVoice.length > 0) {
      for (const h of timeline.middleVoice) {
        const x1 = xForBeat(h.startBeat);
        const x2 = xForBeat(h.endBeat);
        if (x2 < leftPad || x1 > cssW) continue;
        const m = h.moria ?? degreeToMoria(h.degree, setting.genus);
        const y = yForMoria(m);
        ctx.fillStyle = 'rgba(143, 107, 41, 0.35)';
        ctx.fillRect(Math.max(leftPad, x1), y - 4, Math.max(2, Math.min(cssW, x2) - Math.max(leftPad, x1) - 1), 8);
      }
    }

    // Draw melody note bars & syllables
    for (const n of timeline.notes) {
      const x1 = xForBeat(n.startBeat);
      const x2 = xForBeat(n.endBeat);
      if (x2 < leftPad || x1 > cssW) continue;
      const m = n.moria ?? degreeToMoria(n.degree, setting.genus);
      const y = yForMoria(m);
      const isCurrent = currentBeat >= n.startBeat && currentBeat < n.endBeat;
      const isTarget = role !== 'ison';
      const drawX = Math.max(leftPad, x1);
      const drawW = Math.max(2, Math.min(cssW, x2) - drawX - 2);
      const barH = isTarget ? 18 : 11;

      ctx.fillStyle = isCurrent
        ? isTarget
          ? rubric
          : accent
        : isTarget
          ? 'rgba(106, 27, 34, 0.62)'
          : 'rgba(104, 91, 77, 0.38)';
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(drawX, y - barH / 2, drawW, barH, 5);
      } else {
        ctx.rect(drawX, y - barH / 2, drawW, barH);
      }
      ctx.fill();

      // Syllable label below/on bar
      if (x1 >= leftPad - 20 && x1 <= cssW - 10) {
        ctx.font = isCurrent ? '700 11.5px Georgia, serif' : '600 11px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillStyle = isCurrent ? rubric : ink;
        ctx.fillText(n.syllable, Math.max(leftPad + 2, x1 + 4), cssH - 11);
      }
    }

    // Draw chanter's live pitch trail
    for (let i = 1; i < pitchTrail.length; i++) {
      const prev = pitchTrail[i - 1];
      const pt = pitchTrail[i];
      if (Math.abs(pt.beat - prev.beat) > 0.6) continue;
      const px = xForBeat(prev.beat);
      const cx = xForBeat(pt.beat);
      if (cx < leftPad || px > cssW) continue;
      const pm = hzToMoriaOffset(prev.hz, baseNiHz, transposeSemitones);
      const cm = hzToMoriaOffset(pt.hz, baseNiHz, transposeSemitones);
      const cmp = pitchError(pt.hz, pt.targetHz);
      ctx.strokeStyle =
        cmp.rating === 'perfect' ? ok : cmp.rating === 'good' ? accent : cmp.rating === 'close' ? warn : rubric;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(px, Math.max(topPad, Math.min(cssH - botPad, yForMoria(pm))));
      ctx.lineTo(cx, Math.max(topPad, Math.min(cssH - botPad, yForMoria(cm))));
      ctx.stroke();
    }

    // Draw Playhead line
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(playheadX, topPad - 4);
    ctx.lineTo(playheadX, cssH - botPad + 2);
    ctx.stroke();

    // Draw live vocal pitch dot on playhead
    if (liveHz && liveHz > 50) {
      const m = hzToMoriaOffset(liveHz, baseNiHz, transposeSemitones);
      const y = Math.max(topPad + 6, Math.min(cssH - botPad - 6, yForMoria(m)));
      ctx.fillStyle = ok;
      ctx.beginPath();
      ctx.arc(playheadX, y, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fffdf8';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Legend strip top right
    ctx.font = '600 10px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = muted;
    const legend =
      role === 'ison'
        ? `Target: ${meta.supportPartLabel} · Hold & shift`
        : role === 'listen'
          ? 'Listen & Follow'
          : `Target: ${meta.melodyPartLabel}`;
    ctx.fillText(legend, cssW - 8, 9);

    ctx.restore();
  }, [timeline, setting, traditionId, role, currentBeat, baseNiHz, transposeSemitones, pitchTrail, liveHz, meta]);

  return (
    <div className="ribbon-wrap" role="img" aria-label={`Live pitch ribbon tracking ${meta.melodyPartLabel} and ${meta.supportPartLabel}`}>
      <canvas ref={canvasRef} className="ribbon-canvas" />
    </div>
  );
}
