import { formatDegreeLabel, getModeInfo } from '../../audio/byzantineScales';
import type { TimelineSnapshot } from '../../audio/practiceEngine';
import type { ByzantineNeume, TraditionSetting } from '../../types/chant';

interface Props {
  timeline: TimelineSnapshot;
  setting: TraditionSetting;
  currentBeat: number;
}

function NeumeGlyph({ symbol, color }: { symbol: ByzantineNeume; color: string }) {
  switch (symbol) {
    case 'ison':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M5 12 Q18 11 31 12" stroke={color} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M10 15 Q16 17 20 12" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'oligon':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M4 13 L32 13" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'petaste':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M4 16 Q18 15 24 8 Q28 4 32 8" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'oligon_kentema':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M4 15 L30 15" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="29" cy="7" r="2.6" fill={color} />
        </svg>
      );
    case 'hypsili':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M4 17 L30 17" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M18 4 L18 12 M13 7 L23 7" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'apostrophos':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M22 6 Q20 14 10 18" stroke={color} strokeWidth="3.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'elaphron':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M8 10 Q16 21 28 10" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'chamele':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M8 6 L16 17 L28 17" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'klasma':
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M5 16 Q18 15 31 16" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M13 8 Q18 2 23 8" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
          <path d="M6 12 L30 12" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ByzantineNeumesView({ timeline, setting, currentBeat }: Props) {
  const mode = getModeInfo(setting.tone);
  const startLabel = formatDegreeLabel(setting.baseDegree, 'byzantine', true);

  return (
    <div className="notation-scroll" aria-label="Byzantine Psaltiki neume notation">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '2px 6px 8px', borderBottom: '1px solid var(--border)' }}>
        <span style={{ color: 'var(--rubric)', fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 15 }}>
          {mode.greekName}
        </span>
        <span className="badge badge-rubric">Martyria: {startLabel}</span>
        <span className="faint">({mode.apechemaSyllables})</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 6px', padding: '10px 6px', alignItems: 'flex-end' }}>
        {timeline.notes.map((n) => {
          const active = currentBeat >= n.startBeat && currentBeat < n.endBeat;
          const ison = timeline.ison.find((s) => n.startBeat >= s.startBeat && n.startBeat < s.endBeat);
          const isonStart = ison && Math.abs(ison.startBeat - n.startBeat) < 0.05;
          const neumeColor = active ? 'var(--rubric)' : 'var(--ink)';
          return (
            <div
              key={n.index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: 38,
                padding: '4px 5px',
                borderRadius: 6,
                background: active ? 'var(--rubric-soft)' : 'transparent',
                border: active ? '1px solid var(--rubric)' : '1px solid transparent'
              }}
            >
              <span style={{ minHeight: 14, fontSize: 10, fontWeight: 700, color: 'var(--rubric)' }}>
                {isonStart ? formatDegreeLabel(ison.degree, 'byzantine', true) : ''}
              </span>
              <NeumeGlyph symbol={n.neume ?? 'ison'} color={neumeColor} />
              <span style={{ fontSize: 9.5, color: 'var(--accent)', fontWeight: 600 }}>
                {formatDegreeLabel(n.degree, 'byzantine', false)}
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 12.5, color: active ? 'var(--rubric)' : 'var(--ink)', fontWeight: active ? 700 : 400 }}>
                {n.syllable}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { NeumeGlyph };
