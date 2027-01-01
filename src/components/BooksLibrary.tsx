import { BookOpen, Calendar, Search, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BOOKS_CATALOG, BOOK_MAP } from '../data/booksCatalog';
import type { LiturgicalDayInfo } from '../data/calendar';
import { SCORED_REPERTOIRE } from '../data/scoredRepertoire';
import { TRADITION_MAP } from '../data/traditions';
import { corpusEntryToChantScore } from '../music/formulaEngine';
import type { BookId, ChantScore, CorpusEntry, CorpusManifest, TraditionId } from '../types/chant';

interface Props {
  traditionId: TraditionId;
  liturgicalDay: LiturgicalDayInfo;
  activeChantId: string;
  onSelectChant: (chant: ChantScore) => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function BooksLibrary({ traditionId, liturgicalDay, activeChantId, onSelectChant }: Props) {
  const trad = TRADITION_MAP[traditionId];
  const [selectedBook, setSelectedBook] = useState<BookId | 'all'>('all');
  const [toneFilter, setToneFilter] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const [manifest, setManifest] = useState<CorpusManifest | null>(null);
  const [corpusEntries, setCorpusEntries] = useState<CorpusEntry[]>([]);
  const [loadingCorpus, setLoadingCorpus] = useState(false);
  const [menaionMonth, setMenaionMonth] = useState(liturgicalDay.menaionMonth);
  const [menaionDay, setMenaionDay] = useState(liturgicalDay.menaionDay);

  useEffect(() => {
    fetch('./corpus/manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => setManifest(m))
      .catch(() => setManifest(null));
  }, []);

  useEffect(() => {
    if (selectedBook === 'all') {
      setCorpusEntries([]);
      return;
    }
    const meta = BOOK_MAP[selectedBook];
    if (!meta) return;
    const url = meta.isMenaion
      ? `./corpus/menaion/m${String(menaionMonth).padStart(2, '0')}.json`
      : meta.corpusFile
        ? `./${meta.corpusFile}`
        : null;
    if (!url) {
      setCorpusEntries([]);
      return;
    }
    setLoadingCorpus(true);
    fetch(url)
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: CorpusEntry[]) => {
        if (meta.isMenaion) {
          const dayPrefix = `${String(menaionMonth).padStart(2, '0')}/${String(menaionDay).padStart(2, '0')}`;
          const filtered = rows.filter((x) => x.section.startsWith(dayPrefix));
          setCorpusEntries(filtered.length > 0 ? filtered : rows.slice(0, 40));
        } else {
          setCorpusEntries(rows);
        }
      })
      .catch(() => setCorpusEntries([]))
      .finally(() => setLoadingCorpus(false));
  }, [selectedBook, menaionMonth, menaionDay]);

  const scoredFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCORED_REPERTOIRE.filter((c) => {
      if (selectedBook !== 'all' && c.book !== selectedBook) return false;
      if (toneFilter !== 'all' && c.tone !== toneFilter) return false;
      if (!q) return true;
      return (
        c.title.en.toLowerCase().includes(q) ||
        c.text.en.toLowerCase().includes(q) ||
        (c.title.el?.script.toLowerCase().includes(q) ?? false) ||
        (c.title.ru?.script.toLowerCase().includes(q) ?? false) ||
        (c.title.ar?.script.includes(query.trim()) ?? false) ||
        (c.title.ka?.script.includes(query.trim()) ?? false)
      );
    });
  }, [selectedBook, toneFilter, query]);

  const corpusFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return corpusEntries
      .filter((e) => {
        if (toneFilter !== 'all' && e.tone !== toneFilter) return false;
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.en.toLowerCase().includes(q) ||
          e.gr.toLowerCase().includes(q) ||
          e.grTranslit.toLowerCase().includes(q)
        );
      })
      .slice(0, 80);
  }, [corpusEntries, toneFilter, query]);

  const countForBook = (id: BookId): number => {
    const scored = SCORED_REPERTOIRE.filter((c) => c.book === id).length;
    const corp = manifest?.books.find((b) => b.id === id)?.count ?? 0;
    return scored + corp;
  };

  const todayToneChant = SCORED_REPERTOIRE.find((c) => c.book === 'octoechos' && c.tone === liturgicalDay.weeklyTone) ?? SCORED_REPERTOIRE[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Today's Appointed Service Card */}
      <section className="card" style={{ borderLeft: '5px solid var(--accent-bright)' }}>
        <div className="space-between">
          <div>
            <div className="section-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={13} /> Today’s Appointed Tone · {liturgicalDay.displayDate}
            </div>
            <h1 className="serif-title" style={{ fontSize: 21 }}>
              Tone {liturgicalDay.weeklyTone} · {liturgicalDay.season}
            </h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>
              {liturgicalDay.note} Fixed date: {MONTHS[liturgicalDay.menaionMonth - 1]} {liturgicalDay.menaionDay} ({liturgicalDay.calendarMode === 'new' ? 'New' : 'Old'} Cal).
              {manifest ? ` · ${manifest.totalEntries.toLocaleString()} official texts offline.` : ''}
            </p>
          </div>
          <button className="btn-primary" onClick={() => onSelectChant(todayToneChant)}>
            <Sparkles size={15} /> Practice Tone {liturgicalDay.weeklyTone}
          </button>
        </div>
      </section>

      {/* Book Shelf */}
      <section className="card">
        <div className="space-between" style={{ marginBottom: 10 }}>
          <h2 className="serif-title" style={{ fontSize: 19 }}>Official Liturgical & Chant Books</h2>
          {selectedBook !== 'all' && (
            <button className="btn-secondary" style={{ minHeight: 32, fontSize: 12 }} onClick={() => setSelectedBook('all')}>
              All Books
            </button>
          )}
        </div>

        <div className="books-grid">
          {BOOKS_CATALOG.map((b) => {
            const active = selectedBook === b.id;
            const localTitle = b.title[trad.languageId];
            return (
              <button
                key={b.id}
                className={`book-card ${active ? 'active' : ''}`}
                onClick={() => setSelectedBook(active ? 'all' : b.id)}
              >
                <div className="space-between">
                  <span className="badge badge-rubric">{b.familyHint}</span>
                  <span className="faint">{countForBook(b.id)} hymns</span>
                </div>
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15.5, color: 'var(--ink)' }}>
                  {b.title.en}
                </strong>
                {localTitle && (
                  <div
                    style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600, fontFamily: localTitle.rtl ? 'var(--font-arabic)' : undefined }}
                    dir={localTitle.rtl ? 'rtl' : 'ltr'}
                  >
                    {localTitle.script}
                  </div>
                )}
                <div className="faint" style={{ lineHeight: 1.38 }}>{b.roleSummary}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Filters */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="row-wrap">
          <div style={{ position: 'relative', flex: '1 1 210px', display: 'flex', alignItems: 'center' }}>
            <Search size={15} style={{ position: 'absolute', left: 11, color: 'var(--ink-faint)' }} />
            <input
              type="search"
              className="text-input"
              style={{ width: '100%', paddingLeft: 32 }}
              placeholder="Search English, Greek, Russian, Arabic, Georgian…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="select-input"
            aria-label="Filter by Tone"
            value={toneFilter === 'all' ? 'all' : String(toneFilter)}
            onChange={(e) => setToneFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
          >
            <option value="all">All 8 Tones</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((t) => (
              <option key={t} value={t}>Tone {t}</option>
            ))}
          </select>
        </div>

        {/* Menaion Month/Day Selector */}
        {selectedBook === 'menaion' && (
          <div className="row-wrap card-subtle">
            <span className="section-label" style={{ margin: 0 }}>Menaion Date:</span>
            <select className="select-input" value={menaionMonth} onChange={(e) => setMenaionMonth(Number(e.target.value))}>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
            <select className="select-input" value={menaionDay} onChange={(e) => setMenaionDay(Number(e.target.value))}>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>Day {d}</option>)}
            </select>
          </div>
        )}

        {/* Scored Repertoire Results */}
        <div>
          <div className="section-label">Hand-Scored Practice Chants ({scoredFiltered.length})</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {scoredFiltered.map((c) => {
              const local = c.title[trad.languageId];
              return (
                <button
                  key={c.id}
                  className={`list-item ${c.id === activeChantId ? 'active' : ''}`}
                  onClick={() => onSelectChant(c)}
                >
                  <div className="space-between">
                    <strong style={{ fontSize: 14.5 }}>{c.title.en}</strong>
                    <div className="row-wrap" style={{ gap: 4 }}>
                      <span className="badge">Tone {c.tone}</span>
                      <span className="badge badge-ok">Scored</span>
                    </div>
                  </div>
                  {local && (
                    <div className="muted" style={{ fontFamily: local.rtl ? 'var(--font-arabic)' : 'var(--font-serif)' }} dir={local.rtl ? 'rtl' : 'ltr'}>
                      {local.script}
                    </div>
                  )}
                  <div className="faint">{BOOK_MAP[c.book].title.en} · {c.section}</div>
                </button>
              );
            })}
            {scoredFiltered.length === 0 && (
              <div className="faint">No hand-scored chants match this filter. Browse the official corpus entries below!</div>
            )}
          </div>
        </div>

        {/* Compiled Official Corpus Results */}
        {selectedBook !== 'all' && (BOOK_MAP[selectedBook].corpusFile || BOOK_MAP[selectedBook].isMenaion) && (
          <div style={{ marginTop: 6 }}>
            <div className="section-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <BookOpen size={13} /> Official AGES Corpus ({loadingCorpus ? 'loading…' : corpusFiltered.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {corpusFiltered.map((e) => (
                <button
                  key={e.id}
                  className={`list-item ${activeChantId === `corpus:${e.id}` ? 'active' : ''}`}
                  onClick={() => onSelectChant(corpusEntryToChantScore(e))}
                >
                  <div className="space-between">
                    <strong style={{ fontSize: 14 }}>{e.title}</strong>
                    <div className="row-wrap" style={{ gap: 4 }}>
                      {e.tone && <span className="badge">Tone {e.tone}</span>}
                      <span className="badge badge-warn">Formula</span>
                    </div>
                  </div>
                  <div className="muted" style={{ fontSize: 12.5 }}>
                    {e.en.slice(0, 120)}{e.en.length > 120 ? '…' : ''}
                  </div>
                  <div className="faint">{e.section} · {e.source}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
