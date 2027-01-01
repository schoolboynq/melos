import { BookOpen, CheckCircle2, Headphones, HelpCircle, Languages, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { degreeToHz, EIGHT_MODES, resolveGenusForTuning, VOICE_PRESET_MAP } from '../audio/byzantineScales';
import type { VocalSynthEngine } from '../audio/vocalSynth';
import { BOOKS_CATALOG } from '../data/booksCatalog';
import { GLOSSARY, GLOSSARY_CATEGORIES } from '../data/glossary';
import { EAR_QUIZ_POOL, NEUME_LESSONS } from '../data/lessons';
import { LANGUAGE_MAP, TRADITION_MAP, TRADITIONS } from '../data/traditions';
import type { GlossaryCategory, LanguageId, TraditionId, VoiceRangeId } from '../types/chant';
import { NeumeGlyph } from './notation/ByzantineNeumesView';

interface Props {
  traditionId: TraditionId;
  selectedLanguages: LanguageId[];
  voiceRange: VoiceRangeId;
  synth: VocalSynthEngine;
  onOpenWord: (glossaryId: string) => void;
  onTraditionChange: (id: TraditionId) => void;
}

type LearnTab = 'words' | 'tones' | 'books' | 'neumes';

export function LearnHub({ traditionId, selectedLanguages, voiceRange, synth, onOpenWord, onTraditionChange }: Props) {
  const trad = TRADITION_MAP[traditionId];
  const baseNiHz = VOICE_PRESET_MAP[voiceRange].baseNiHz;

  const [tab, setTab] = useState<LearnTab>('words');
  const [cat, setCat] = useState<GlossaryCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  // Vocabulary Quiz State
  const [quizActive, setQuizActive] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  // Ear Quiz State
  const [earIdx, setEarIdx] = useState(0);
  const [earChoice, setEarChoice] = useState<number | null>(null);
  const [earScore, setEarScore] = useState(0);

  const displayLangs: LanguageId[] = selectedLanguages.length > 0 ? selectedLanguages : ['el', 'ru'];

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((g) => {
      if (cat !== 'all' && g.category !== cat) return false;
      if (!q) return true;
      if (g.termEn.toLowerCase().includes(q) || g.shortMeaning.toLowerCase().includes(q)) return true;
      return Object.values(g.translations).some(
        (tr) => tr.script.toLowerCase().includes(q) || (tr.translit?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [cat, query]);

  const quizItem = GLOSSARY[quizIdx % GLOSSARY.length];
  const quizLang = displayLangs[quizIdx % displayLangs.length];
  const quizOptions = useMemo(() => {
    const pool = [quizItem];
    let step = 7;
    while (pool.length < 4) {
      const cand = GLOSSARY[(quizIdx + step) % GLOSSARY.length];
      if (!pool.some((p) => p.id === cand.id)) pool.push(cand);
      step += 11;
    }
    return pool.sort((a, b) => a.termEn.localeCompare(b.termEn));
  }, [quizItem, quizIdx]);

  const earItem = EAR_QUIZ_POOL[earIdx % EAR_QUIZ_POOL.length];
  const playToneDemo = (toneNum: number) => {
    const m = EIGHT_MODES[toneNum - 1];
    const g = resolveGenusForTuning(m.genus, trad.tuningSystem);
    const freqs = m.apechemaDegrees.map((d) => degreeToHz(d, g, baseNiHz, 0));
    synth.playSequence(freqs, 290, 620);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <section className="card">
        <div className="section-label">Pan-Orthodox Study Hub</div>
        <h1 className="serif-title" style={{ fontSize: 22, marginBottom: 10 }}>Learn Chant, Words & Books</h1>
        <div className="segmented">
          <button className={`seg-btn ${tab === 'words' ? 'active' : ''}`} onClick={() => setTab('words')}>
            <Languages size={14} /> Words & Quiz
          </button>
          <button className={`seg-btn ${tab === 'tones' ? 'active' : ''}`} onClick={() => setTab('tones')}>
            <Headphones size={14} /> 8 Tones Lab
          </button>
          <button className={`seg-btn ${tab === 'books' ? 'active' : ''}`} onClick={() => setTab('books')}>
            <BookOpen size={14} /> Books Guide
          </button>
          <button className={`seg-btn ${tab === 'neumes' ? 'active' : ''}`} onClick={() => setTab('neumes')}>
            <HelpCircle size={14} /> Traditions & Neumes
          </button>
        </div>
      </section>

      {/* TAB 1: PAN-ORTHODOX VOCABULARY & QUIZ */}
      {tab === 'words' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="space-between">
            <span className="muted">
              Showing {displayLangs.map((l) => LANGUAGE_MAP[l].shortCode).join(' · ')} ({filteredGlossary.length} terms)
            </span>
            <button className={`btn-secondary ${quizActive ? 'active' : ''}`} onClick={() => { setQuizActive((v) => !v); setQuizChoice(null); }}>
              {quizActive ? 'Back to Glossary' : 'Start Word Quiz'}
            </button>
          </div>

          {quizActive ? (
            <div className="card-subtle" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="space-between">
                <span className="badge badge-rubric">{LANGUAGE_MAP[quizLang].name}</span>
                <span className="badge badge-ok">Score: {quizScore}</span>
              </div>
              <div
                style={{ fontSize: LANGUAGE_MAP[quizLang].rtl ? 30 : 25, fontFamily: LANGUAGE_MAP[quizLang].rtl ? 'var(--font-arabic)' : 'var(--font-serif)', fontWeight: 700, textAlign: 'center', padding: '12px 6px' }}
                dir={LANGUAGE_MAP[quizLang].rtl ? 'rtl' : 'ltr'}
              >
                {quizItem.translations[quizLang].script}
              </div>
              <div className="muted" style={{ textAlign: 'center', fontStyle: 'italic' }}>
                {quizItem.translations[quizLang].translit}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {quizOptions.map((opt) => {
                  const chosen = quizChoice === opt.id;
                  const right = opt.id === quizItem.id;
                  return (
                    <button
                      key={opt.id}
                      className={`list-item ${quizChoice && right ? 'active' : ''}`}
                      style={{
                        borderColor: quizChoice
                          ? right
                            ? 'var(--ok)'
                            : chosen
                              ? 'var(--rubric)'
                              : undefined
                          : undefined
                      }}
                      onClick={() => {
                        if (quizChoice) return;
                        setQuizChoice(opt.id);
                        if (right) setQuizScore((s) => s + 1);
                      }}
                    >
                      <strong style={{ fontSize: 13.5 }}>{opt.termEn}</strong>
                      <span className="faint">{opt.shortMeaning}</span>
                    </button>
                  );
                })}
              </div>
              {quizChoice && (
                <button className="btn-primary" onClick={() => { setQuizIdx((i) => i + 1); setQuizChoice(null); }}>
                  Next Term
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="row-wrap">
                <input
                  type="search"
                  className="text-input"
                  style={{ flex: '1 1 200px' }}
                  placeholder="Search terms in any script…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <div className="row-wrap" style={{ gap: 4 }}>
                  {GLOSSARY_CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      className={`chip-btn ${cat === c.id ? 'active' : ''}`}
                      style={{ minHeight: 30, fontSize: 11.5 }}
                      onClick={() => setCat(c.id)}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 9 }}>
                {filteredGlossary.map((g) => (
                  <button key={g.id} className="list-item" onClick={() => onOpenWord(g.id)}>
                    <div className="space-between">
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15 }}>{g.termEn}</strong>
                      <span className="badge">{g.category}</span>
                    </div>
                    <div className="muted" style={{ fontSize: 12.2 }}>{g.shortMeaning}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 4 }}>
                      {displayLangs.slice(0, 4).map((lid) => {
                        const tr = g.translations[lid];
                        return (
                          <span
                            key={lid}
                            className="card-subtle"
                            style={{ padding: '3px 7px', fontSize: 11.5, fontFamily: tr.rtl ? 'var(--font-arabic)' : undefined }}
                            dir={tr.rtl ? 'rtl' : 'ltr'}
                          >
                            {tr.script}
                          </span>
                        );
                      })}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* TAB 2: 8 TONES PAN-ORTHODOX LAB & EAR QUIZ */}
      {tab === 'tones' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="card">
            <div className="space-between" style={{ marginBottom: 8 }}>
              <div>
                <div className="section-label">Ear Training Quiz</div>
                <h2 className="serif-title" style={{ fontSize: 18 }}>{earItem.prompt}</h2>
              </div>
              <span className="badge badge-ok">Score: {earScore}</span>
            </div>
            <div className="row-wrap" style={{ marginBottom: 10 }}>
              <button className="btn-primary" onClick={() => playToneDemo(earItem.tone)}>
                <Volume2 size={15} /> Play Mystery Tone
              </button>
              <span className="faint">Hint: {earItem.hint}</span>
            </div>
            <div className="segmented">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((t) => {
                const picked = earChoice === t;
                const right = t === earItem.tone;
                return (
                  <button
                    key={t}
                    className={`seg-btn ${earChoice !== null && right ? 'active' : ''}`}
                    style={{ borderColor: earChoice && picked && !right ? 'var(--rubric)' : undefined }}
                    onClick={() => {
                      if (earChoice !== null) return;
                      setEarChoice(t);
                      if (right) setEarScore((s) => s + 1);
                    }}
                  >
                    Tone {t}
                  </button>
                );
              })}
            </div>
            {earChoice !== null && (
              <div className="row-wrap" style={{ marginTop: 10 }}>
                <span className={`badge ${earChoice === earItem.tone ? 'badge-ok' : 'badge-rubric'}`}>
                  <CheckCircle2 size={13} /> {earChoice === earItem.tone ? 'Correct!' : `That was Tone ${earItem.tone}`}
                </span>
                <button className="btn-secondary" onClick={() => { setEarIdx((i) => i + 1); setEarChoice(null); }}>
                  Next Mystery Tone
                </button>
              </div>
            )}
          </section>

          <section className="card">
            <h2 className="serif-title" style={{ fontSize: 18, marginBottom: 10 }}>
              All Eight Modes ({trad.shortName} Tuning)
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 9 }}>
              {EIGHT_MODES.map((m) => (
                <div key={m.tone} className="card-subtle" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div className="space-between">
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15 }}>{m.nameEn}</strong>
                    <button className="btn-secondary" style={{ minHeight: 30, padding: '0 9px', fontSize: 11.5 }} onClick={() => playToneDemo(m.tone)}>
                      <Volume2 size={12} /> Hear
                    </button>
                  </div>
                  <div className="faint">
                    GR: {m.greekName} · RU: {m.russianName}
                  </div>
                  <div className="faint">
                    AR: <span dir="rtl">{m.arabicName}</span> · KA: {m.georgianName}
                  </div>
                  <div className="muted" style={{ fontSize: 12.2 }}>{m.character}</div>
                  <div className="faint">Apechema: <em>{m.apechemaSyllables}</em> · Genus: {m.genus}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: LITURGICAL BOOKS GUIDE (ALL 8 LANGUAGES) */}
      {tab === 'books' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="serif-title" style={{ fontSize: 19 }}>How the Orthodox Liturgical Books Fit Together</h2>
          <p className="muted" style={{ margin: 0 }}>
            Every service weaves the fixed frame (<strong>Horologion</strong>), the weekly tone (<strong>Octoechos</strong>), the calendar saints (<strong>Menaion</strong>), and the Paschal season (<strong>Triodion / Pentecostarion</strong>).
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {BOOKS_CATALOG.map((b) => (
              <div key={b.id} className="card-subtle">
                <div className="space-between">
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15.5 }}>{b.title.en}</strong>
                  <span className="badge badge-rubric">{b.familyHint}</span>
                </div>
                <p className="muted" style={{ margin: '3px 0 7px', fontSize: 12.8 }}>{b.roleSummary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {displayLangs.map((lid) => {
                    const lt = b.title[lid];
                    if (!lt) return null;
                    return (
                      <span
                        key={lid}
                        style={{ padding: '2px 7px', borderRadius: 5, background: 'var(--bg-elev)', border: '1px solid var(--border)', fontSize: 11.5 }}
                        dir={lt.rtl ? 'rtl' : 'ltr'}
                      >
                        <strong>{LANGUAGE_MAP[lid].shortCode}:</strong> {lt.script}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: 8 TRADITIONS & BYZANTINE NEUMES PRIMER */}
      {tab === 'neumes' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="card">
            <h2 className="serif-title" style={{ fontSize: 19, marginBottom: 8 }}>Eight Pan-Orthodox Chant Traditions</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 9 }}>
              {TRADITIONS.map((t) => (
                <div key={t.id} className="card-subtle" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div className="space-between">
                    <strong>{t.name}</strong>
                    <span className="badge">{t.tuningSystem}</span>
                  </div>
                  <div style={{ color: 'var(--rubric)', fontSize: 13 }} dir={t.rtl ? 'rtl' : 'ltr'}>{t.nativeName}</div>
                  <div className="muted" style={{ fontSize: 12.2 }}>{t.summary}</div>
                  <button
                    className="btn-secondary"
                    style={{ minHeight: 32, marginTop: 4, fontSize: 11.5 }}
                    onClick={() => onTraditionChange(t.id)}
                  >
                    Switch Studio to {t.shortName}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 className="serif-title" style={{ fontSize: 19, marginBottom: 8 }}>Byzantine Psaltiki Neumes Primer</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 9 }}>
              {NEUME_LESSONS.map((nl) => (
                <div key={nl.symbol} className="card-subtle" style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div className="space-between">
                    <NeumeGlyph symbol={nl.symbol} color="var(--rubric)" />
                    <button
                      className="btn-secondary"
                      style={{ minHeight: 30, padding: '0 9px', fontSize: 11.5 }}
                      onClick={() => {
                        const freqs = nl.exampleDegrees.map((d) => degreeToHz(d, 'diatonic', baseNiHz, 0));
                        synth.playSequence(freqs, 290, 520);
                      }}
                    >
                      <Volume2 size={12} /> Hear
                    </button>
                  </div>
                  <strong style={{ fontSize: 14 }}>{nl.nameEn} · {nl.greekName}</strong>
                  <span className="badge" style={{ width: 'fit-content' }}>{nl.stepDelta}</span>
                  <div className="faint">{nl.description}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
