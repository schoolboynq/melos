import { X } from 'lucide-react';
import { GLOSSARY_MAP } from '../data/glossary';
import { ALL_LANGUAGE_IDS, LANGUAGE_MAP } from '../data/traditions';
import type { LanguageId } from '../types/chant';
import { useState } from 'react';

interface Props {
  glossaryId: string | null;
  selectedLanguages: LanguageId[];
  onClose: () => void;
}

export function WordPopover({ glossaryId, selectedLanguages, onClose }: Props) {
  const [showAll, setShowAll] = useState(false);
  if (!glossaryId) return null;
  const entry = GLOSSARY_MAP[glossaryId];
  if (!entry) return null;

  const langList = showAll
    ? ALL_LANGUAGE_IDS
    : selectedLanguages.length > 0
      ? selectedLanguages
      : (['el', 'ru'] as LanguageId[]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={entry.termEn} onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="badge badge-rubric" style={{ marginBottom: 6 }}>
              {entry.category}
            </span>
            <h2 className="serif-title" style={{ fontSize: 22 }}>{entry.termEn}</h2>
            <p className="muted" style={{ margin: '4px 0 0' }}>{entry.shortMeaning}</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close word card">
            <X size={18} />
          </button>
        </div>

        <div className="space-between" style={{ marginBottom: 8 }}>
          <span className="section-label" style={{ margin: 0 }}>Across Orthodox Traditions</span>
          <button className="btn-secondary" style={{ minHeight: 32, padding: '0 10px', fontSize: 11.5 }} onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Selected Only' : 'Show All 8 Languages'}
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8, marginBottom: 14 }}>
          {langList.map((lid) => {
            const meta = LANGUAGE_MAP[lid];
            const tr = entry.translations[lid];
            if (!tr) return null;
            return (
              <div
                key={lid}
                className="card-subtle"
                dir={tr.rtl || meta.rtl ? 'rtl' : 'ltr'}
                style={{ fontFamily: tr.rtl || meta.rtl ? 'var(--font-arabic)' : undefined }}
              >
                <div className="faint" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {meta.name}
                </div>
                <div style={{ fontFamily: tr.rtl ? 'var(--font-arabic)' : 'var(--font-serif)', fontSize: tr.rtl ? 20 : 17, fontWeight: 700, marginTop: 2 }}>
                  {tr.script}
                </div>
                {tr.translit && (
                  <div className="muted" style={{ fontSize: 12, fontStyle: 'italic', marginTop: 2 }} dir="ltr">
                    {tr.translit}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <div className="section-label">Meaning in Worship</div>
            <p style={{ margin: 0, lineHeight: 1.55, fontSize: 14 }}>{entry.explanation}</p>
          </div>
          <div>
            <div className="section-label">Root & Etymology</div>
            <p className="muted" style={{ margin: 0, lineHeight: 1.5 }}>{entry.etymology}</p>
          </div>
          <div className="card-subtle">
            <div className="faint" style={{ fontWeight: 700, marginBottom: 2 }}>ON THE CHANT STAND</div>
            <p style={{ margin: 0, fontSize: 13.5, fontStyle: 'italic' }}>{entry.usageExample}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
