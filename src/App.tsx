import { BookOpen, GraduationCap, Mic, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { VocalSynthEngine } from './audio/vocalSynth';
import { BooksLibrary } from './components/BooksLibrary';
import { IsonPadStudio } from './components/IsonPadStudio';
import { LearnHub } from './components/LearnHub';
import { PracticeStudio } from './components/PracticeStudio';
import { TopBar } from './components/TopBar';
import { WordPopover } from './components/WordPopover';
import { getLiturgicalDayInfo } from './data/calendar';
import { SCORED_REPERTOIRE } from './data/scoredRepertoire';
import type {
  CalendarMode,
  ChantScore,
  LanguageId,
  ThemeId,
  TimbreId,
  TraditionId,
  VoiceRangeId
} from './types/chant';

type AppTab = 'practice' | 'books' | 'ison' | 'learn';

const PREFS_KEY = 'melos_prefs_v1';

interface StoredPrefs {
  traditionId?: TraditionId;
  selectedLanguages?: LanguageId[];
  theme?: ThemeId;
  calendarMode?: CalendarMode;
  voiceRange?: VoiceRangeId;
  speakerMode?: boolean;
  showTranslit?: boolean;
  textSize?: number;
  timbre?: TimbreId;
}

function loadPrefs(): StoredPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function App() {
  const initial = useMemo(() => loadPrefs(), []);
  const synthRef = useRef<VocalSynthEngine | null>(null);
  if (!synthRef.current) synthRef.current = new VocalSynthEngine();

  const [tab, setTab] = useState<AppTab>('practice');
  const [traditionId, setTraditionId] = useState<TraditionId>(initial.traditionId ?? 'byzantine-greek');
  const [selectedLanguages, setSelectedLanguages] = useState<LanguageId[]>(
    initial.selectedLanguages?.length ? initial.selectedLanguages : ['el', 'ru', 'ar']
  );
  const [theme, setTheme] = useState<ThemeId>(initial.theme ?? 'parchment');
  const [calendarMode, setCalendarMode] = useState<CalendarMode>(initial.calendarMode ?? 'new');
  const [voiceRange, setVoiceRange] = useState<VoiceRangeId>(initial.voiceRange ?? 'tenor');
  const [speakerMode, setSpeakerMode] = useState<boolean>(initial.speakerMode ?? true);
  const [showTranslit, setShowTranslit] = useState<boolean>(initial.showTranslit ?? true);
  const [textSize, setTextSize] = useState<number>(initial.textSize ?? 17);
  const [timbre, setTimbre] = useState<TimbreId>(initial.timbre ?? 'choir');

  const [activeChant, setActiveChant] = useState<ChantScore>(SCORED_REPERTOIRE[0]);
  const [openGlossaryId, setOpenGlossaryId] = useState<string | null>(null);

  const liturgicalDay = useMemo(() => getLiturgicalDayInfo(new Date(), calendarMode), [calendarMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty('--reading-size', `${textSize}px`);
  }, [textSize]);

  useEffect(() => {
    const prefs: StoredPrefs = {
      traditionId,
      selectedLanguages,
      theme,
      calendarMode,
      voiceRange,
      speakerMode,
      showTranslit,
      textSize,
      timbre
    };
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch { /* ignore */ }
  }, [traditionId, selectedLanguages, theme, calendarMode, voiceRange, speakerMode, showTranslit, textSize, timbre]);

  // Register offline service worker cleanly when supported
  useEffect(() => {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => undefined);
    }
  }, []);

  // Expose back-button hook for Android native wrapper
  useEffect(() => {
    (window as unknown as { __melosHandleBack?: () => boolean }).__melosHandleBack = () => {
      if (openGlossaryId) {
        setOpenGlossaryId(null);
        return true;
      }
      if (tab !== 'practice') {
        setTab('practice');
        return true;
      }
      return false;
    };
  }, [openGlossaryId, tab]);

  const handleSelectChant = (chant: ChantScore) => {
    setActiveChant(chant);
    setTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <TopBar
        traditionId={traditionId}
        selectedLanguages={selectedLanguages}
        weeklyTone={liturgicalDay.weeklyTone}
        calendarMode={calendarMode}
        theme={theme}
        voiceRange={voiceRange}
        speakerMode={speakerMode}
        showTranslit={showTranslit}
        textSize={textSize}
        onTraditionChange={setTraditionId}
        onLanguagesChange={setSelectedLanguages}
        onCalendarChange={setCalendarMode}
        onThemeChange={setTheme}
        onVoiceRangeChange={setVoiceRange}
        onSpeakerModeChange={setSpeakerMode}
        onShowTranslitChange={setShowTranslit}
        onTextSizeChange={setTextSize}
        onGoHome={() => setTab('practice')}
      />

      <main className="main-content">
        {tab === 'practice' && (
          <PracticeStudio
            chant={activeChant}
            traditionId={traditionId}
            selectedLanguages={selectedLanguages}
            showTranslit={showTranslit}
            voiceRange={voiceRange}
            speakerMode={speakerMode}
            timbre={timbre}
            synth={synthRef.current}
            onTraditionChange={setTraditionId}
            onOpenWord={setOpenGlossaryId}
            onOpenBooks={() => setTab('books')}
          />
        )}

        {tab === 'books' && (
          <BooksLibrary
            traditionId={traditionId}
            liturgicalDay={liturgicalDay}
            activeChantId={activeChant.id}
            onSelectChant={handleSelectChant}
          />
        )}

        {tab === 'ison' && (
          <IsonPadStudio
            traditionId={traditionId}
            voiceRange={voiceRange}
            speakerMode={speakerMode}
            timbre={timbre}
            synth={synthRef.current}
            onTimbreChange={setTimbre}
          />
        )}

        {tab === 'learn' && (
          <LearnHub
            traditionId={traditionId}
            selectedLanguages={selectedLanguages}
            voiceRange={voiceRange}
            synth={synthRef.current}
            onOpenWord={setOpenGlossaryId}
            onTraditionChange={setTraditionId}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="Primary navigation">
        <button className={`nav-item ${tab === 'practice' ? 'active' : ''}`} onClick={() => setTab('practice')}>
          <Mic />
          <span>Practice</span>
        </button>
        <button className={`nav-item ${tab === 'books' ? 'active' : ''}`} onClick={() => setTab('books')}>
          <BookOpen />
          <span>Books</span>
        </button>
        <button className={`nav-item ${tab === 'ison' ? 'active' : ''}`} onClick={() => setTab('ison')}>
          <SlidersHorizontal />
          <span>Ison Pad</span>
        </button>
        <button className={`nav-item ${tab === 'learn' ? 'active' : ''}`} onClick={() => setTab('learn')}>
          <GraduationCap />
          <span>Learn</span>
        </button>
      </nav>

      <WordPopover
        glossaryId={openGlossaryId}
        selectedLanguages={selectedLanguages}
        onClose={() => setOpenGlossaryId(null)}
      />
    </div>
  );
}

export default App;
