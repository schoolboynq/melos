import { formatDegreeLabel } from '../../audio/byzantineScales';
import type { TimelineSnapshot } from '../../audio/practiceEngine';
import { TRADITION_MAP } from '../../data/traditions';
import type { TraditionId, TraditionSetting } from '../../types/chant';

interface Props {
  timeline: TimelineSnapshot;
  setting: TraditionSetting;
  traditionId: TraditionId;
  currentBeat: number;
}

export function WesternStaffView({ timeline, setting, traditionId, currentBeat }: Props) {
  const meta = TRADITION_MAP[traditionId];
  const stepX = 48;
  const startX = 56;
  const width = Math.max(360, startX + timeline.notes.length * stepX + 36);
  const height = 148;
  const bottomLineY = 88; // degree 0 maps near bottom line (C4 ledger / E4 line)
  const stepY = 6; // half staff space per diatonic degree

  const yForDegree = (d: number) => bottomLineY - d * stepY;

  return (
    <div className="notation-scroll" aria-label="Western 5-line staff notation">
      <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: 'block' }}>
        {/* 5 Staff Lines (degrees 2,4,6,8,10 visually spaced nicely) */}
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 88 - i * 12;
          return (
            <line key={i} x1={16} x2={width - 12} y1={y} y2={y} stroke="var(--border-strong)" strokeWidth="1" />
          );
        })}

        {/* Clef text marker */}
        <text x={24} y={76} fontSize="42" fill="var(--ink)" fontFamily="Georgia, serif">
          𝄞
        </text>
        <text x={18} y={20} fontSize="10.5" fill="var(--rubric)" fontWeight="700" fontFamily="system-ui, sans-serif">
          {meta.shortName} · Tone {setting.tone} ({setting.genus})
        </text>

        {/* Note heads, stems, ledger lines, Ison labels, and lyrics */}
        {timeline.notes.map((n) => {
          const x = startX + n.index * stepX;
          const y = Math.max(22, Math.min(112, yForDegree(n.degree)));
          const active = currentBeat >= n.startBeat && currentBeat < n.endBeat;
          const ison = timeline.ison.find((s) => n.startBeat >= s.startBeat && n.startBeat < s.endBeat);
          const isonStart = ison && Math.abs(ison.startBeat - n.startBeat) < 0.05;
          const fill = active ? 'var(--rubric)' : 'var(--ink)';
          const microHint =
            setting.genus === 'softChromatic' && (n.degree % 7 === 1 || n.degree % 7 === 5)
              ? '♭-'
              : setting.genus === 'hardChromatic' && (n.degree % 7 === 2 || n.degree % 7 === 6)
                ? '♯+'
                : setting.genus === 'georgianJust' && (n.degree % 7 === 2 || n.degree % 7 === 6)
                  ? '∼'
                  : '';

          return (
            <g key={n.index}>
              {active && (
                <rect x={x - 16} y={26} width={32} height={116} rx={6} fill="var(--rubric-soft)" />
              )}
              {/* Ledger line below staff for low notes */}
              {n.degree <= -2 && (
                <line x1={x - 10} x2={x + 10} y1={100} y2={100} stroke="var(--border-strong)" strokeWidth="1.2" />
              )}
              {microHint && (
                <text x={x - 14} y={y + 4} fontSize="10" fill="var(--accent)" fontWeight="700">
                  {microHint}
                </text>
              )}
              <ellipse
                cx={x}
                cy={y}
                rx={6.8}
                ry={5}
                transform={`rotate(-18 ${x} ${y})`}
                fill={n.beats >= 2 ? 'var(--canvas-bg)' : fill}
                stroke={fill}
                strokeWidth="1.8"
              />
              <line x1={x + 6} x2={x + 6} y1={y} y2={y - 26} stroke={fill} strokeWidth="1.5" />
              {isonStart && (
                <text x={x} y={114} textAnchor="middle" fontSize="9.5" fill="var(--rubric)" fontWeight="700">
                  [{formatDegreeLabel(ison.degree, meta.family)}]
                </text>
              )}
              <text
                x={x}
                y={134}
                textAnchor="middle"
                fontSize="11.5"
                fill={active ? 'var(--rubric)' : 'var(--ink)'}
                fontWeight={active ? '700' : '400'}
                fontFamily="Georgia, serif"
              >
                {n.syllable}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
