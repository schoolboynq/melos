import { Globe, Languages, Settings, X, Check } from 'lucide-react';
import { useState } from 'react';
import { LANGUAGE_PRESETS, LANGUAGES, TRADITION_MAP, TRADITIONS } from '../data/traditions';
import type { CalendarMode, LanguageId, ThemeId, TraditionId, VoiceRangeId } from '../types/chant';
import { VOICE_PRESETS } from '../audio/byzantineScales';

interface Props {
  traditionId: TraditionId;
  selectedLanguages: LanguageId[];
  weeklyTone: number;
  calendarMode: CalendarMode;
  theme: ThemeId;
  voiceRange: VoiceRangeId;
  speakerMode: boolean;
  showTranslit: boolean;
  textSize: number;
  onTraditionChange: (id: TraditionId) => void;
  onLanguagesChange: (langs: LanguageId[]) => void;
  onCalendarChange: (m: CalendarMode) => void;
  onThemeChange: (t: ThemeId) => void;
  onVoiceRangeChange: (v: VoiceRangeId) => void;
  onSpeakerModeChange: (s: boolean) => void;
  onShowTranslitChange: (v: boolean) => void;
  onTextSizeChange: (n: number) => void;
  onGoHome: () => void;
}

export function TopBar(props: Props) {
  const [openModal, setOpenModal] = useState<null | 'tradition' | 'languages' | 'settings'>(null);
  const activeTrad = TRADITION_MAP[props.traditionId];

  const toggleLang = (id: LanguageId) => {
    const exists = props.selectedLanguages.includes(id);
    if (exists && props.selectedLanguages.length === 1) return; // keep at least 1
    const next = exists
      ? props.selectedLanguages.filter((l) => l !== id)
      : [...props.selectedLanguages, id];
    props.onLanguagesChange(next);
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <button className="brand-mark" onClick={props.onGoHome} aria-label="Melos home">
            <span className="brand-monogram" aria-hidden="true">Μ</span>
            <span className="brand-text">
              <span className="brand-title">Melos</span>
              <span className="brand-sub">Tone {props.weeklyTone} · {props.calendarMode === 'new' ? 'New' : 'Old'} Cal</span>
            </span>
          </button>
        </div>

        <div className="topbar-right">
          <button className="chip-btn" onClick={() => setOpenModal('tradition')} aria-label="Select chant tradition">
            <Globe size={14} />
            <span>{activeTrad.shortName}</span>
          </button>
          <button className="chip-btn" onClick={() => setOpenModal('languages')} aria-label="Select study languages">
            <Languages size={14} />
            <span>{props.selectedLanguages.length} <span className="hide-xs">Lang{props.selectedLanguages.length === 1 ? '' : 's'}</span></span>
          </button>
          <button className="icon-btn" onClick={() => setOpenModal('settings')} aria-label="Settings">
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Tradition Picker Modal (All 8 Pan-Orthodox Traditions) */}
      {openModal === 'tradition' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Choose chant tradition" onClick={() => setOpenModal(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="section-label">Pan-Orthodox Traditions</div>
                <h2 className="serif-title" style={{ fontSize: 21 }}>Active Chant Tradition</h2>
                <p className="muted" style={{ margin: '4px 0 0' }}>
                  Switches tuning system (72-moria, 12-TET, Georgian just fifths), part labels, and formulas.
                </p>
              </div>
              <button className="icon-btn" onClick={() => setOpenModal(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {TRADITIONS.map((t) => {
                const isActive = t.id === props.traditionId;
                return (
                  <button
                    key={t.id}
                    className={`list-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      props.onTraditionChange(t.id);
                      setOpenModal(null);
                    }}
                  >
                    <div className="space-between">
                      <strong style={{ fontSize: 14.5 }}>{t.name}</strong>
                      <span className="badge">
                        {t.tuningSystem === 'moria72' ? '72-moria' : t.tuningSystem === 'georgianJust' ? 'Just 5th · 3-Voice' : '12-TET'}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--rubric)', fontFamily: t.rtl ? 'var(--font-arabic)' : 'var(--font-serif)' }} dir={t.rtl ? 'rtl' : 'ltr'}>
                      {t.nativeName}
                    </div>
                    <div className="muted" style={{ fontSize: 12.2 }}>{t.summary}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Multi-Select 8-Language Modal */}
      {openModal === 'languages' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Choose study languages" onClick={() => setOpenModal(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="section-label">Language Coaching</div>
                <h2 className="serif-title" style={{ fontSize: 21 }}>Study Languages (Pick Any)</h2>
                <p className="muted" style={{ margin: '4px 0 0' }}>
                  English stays visible as your guide. Select any mix of the 8 Orthodox liturgical languages.
                </p>
              </div>
              <button className="icon-btn" onClick={() => setOpenModal(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="row-wrap" style={{ marginBottom: 12 }}>
              {LANGUAGE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  className="btn-secondary"
                  style={{ minHeight: 34, padding: '0 10px', fontSize: 12 }}
                  onClick={() => props.onLanguagesChange([...p.languages])}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="lang-check-grid" style={{ marginBottom: 14 }}>
              {LANGUAGES.map((l) => {
                const selected = props.selectedLanguages.includes(l.id);
                return (
                  <button
                    key={l.id}
                    className={`lang-check-card ${selected ? 'selected' : ''}`}
                    onClick={() => toggleLang(l.id)}
                    aria-pressed={selected}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 5,
                        border: '1.5px solid var(--border-strong)',
                        background: selected ? 'var(--rubric-deep)' : 'transparent',
                        color: '#fff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {selected && <Check size={13} />}
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                      <strong style={{ fontSize: 12.5 }}>{l.name}</strong>
                      <span className="faint" dir={l.rtl ? 'rtl' : 'ltr'}>{l.nativeName} · {l.scriptLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <label className="card-subtle space-between" style={{ cursor: 'pointer' }}>
              <span style={{ fontSize: 13.5, fontWeight: 600 }}>Show phonetic transliterations</span>
              <input
                type="checkbox"
                checked={props.showTranslit}
                onChange={(e) => props.onShowTranslitChange(e.target.checked)}
                style={{ width: 18, height: 18, accentColor: 'var(--rubric)' }}
              />
            </label>
          </div>
        </div>
      )}

      {/* Settings Drawer */}
      {openModal === 'settings' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="App settings" onClick={() => setOpenModal(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="section-label">Preferences</div>
                <h2 className="serif-title" style={{ fontSize: 21 }}>Melos Settings</h2>
              </div>
              <button className="icon-btn" onClick={() => setOpenModal(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div className="section-label">Reading Theme</div>
                <div className="segmented">
                  {(['parchment', 'light', 'dark'] as ThemeId[]).map((th) => (
                    <button
                      key={th}
                      className={`seg-btn ${props.theme === th ? 'active' : ''}`}
                      onClick={() => props.onThemeChange(th)}
                    >
                      {th[0].toUpperCase() + th.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="section-label">Liturgical Calendar</div>
                <div className="segmented">
                  <button className={`seg-btn ${props.calendarMode === 'new' ? 'active' : ''}`} onClick={() => props.onCalendarChange('new')}>
                    New (Revised Julian)
                  </button>
                  <button className={`seg-btn ${props.calendarMode === 'old' ? 'active' : ''}`} onClick={() => props.onCalendarChange('old')}>
                    Old (Julian)
                  </button>
                </div>
              </div>

              <div>
                <div className="section-label">Voice Range (Base Ni / Tonic)</div>
                <div className="segmented">
                  {VOICE_PRESETS.map((v) => (
                    <button
                      key={v.id}
                      className={`seg-btn ${props.voiceRange === v.id ? 'active' : ''}`}
                      onClick={() => props.onVoiceRangeChange(v.id)}
                    >
                      {v.label} ({v.noteLabel})
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="section-label">Audio Output Mode</div>
                <div className="segmented">
                  <button className={`seg-btn ${props.speakerMode ? 'active' : ''}`} onClick={() => props.onSpeakerModeChange(true)}>
                    Phone Speaker (Echo-Safe)
                  </button>
                  <button className={`seg-btn ${!props.speakerMode ? 'active' : ''}`} onClick={() => props.onSpeakerModeChange(false)}>
                    Headphones (Raw Pitch)
                  </button>
                </div>
                <p className="faint" style={{ margin: '5px 0 0' }}>
                  Phone Speaker enables echo cancellation and Ison disambiguation while keeping noise suppression OFF so sustained vowels stay clear.
                </p>
              </div>

              <div className="slider-group">
                <span style={{ fontWeight: 600 }}>Text Size ({props.textSize}px)</span>
                <input
                  type="range"
                  min={14}
                  max={26}
                  value={props.textSize}
                  onChange={(e) => props.onTextSizeChange(Number(e.target.value))}
                />
              </div>

              <div className="card-subtle faint">
                Offline-first Pan-Orthodox studio. Audio pitch analysis runs 100% on-device — nothing is recorded or uploaded. Official liturgical texts courtesy of AGES Initiatives (CC BY-NC-SA 4.0 / CC0) and Patriarchal Greek (gr-gr-cog).
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
