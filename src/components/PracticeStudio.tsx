import {
  Play,
  Pause,
  RotateCcw,
  Mic,
  MicOff,
  Sparkles,
  Volume2,
  AlertTriangle,
  BookOpen,
  Repeat
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  findNearestDegree,
  formatDegreeLabel,
  getModeInfo,
  pitchError,
  VOICE_PRESET_MAP
} from '../audio/byzantineScales';
import { MicEngine, type MicStatus } from '../audio/micEngine';
import {
  buildTimeline,
  resolveBeatState,
  savePracticeRecord,
  SessionScorer
} from '../audio/practiceEngine';
import type { VocalSynthEngine } from '../audio/vocalSynth';
import { BOOK_MAP } from '../data/booksCatalog';
import { annotateTextWithGlossary, GLOSSARY_MAP } from '../data/glossary';
import { LANGUAGE_MAP, TRADITION_MAP, TRADITIONS } from '../data/traditions';
import { resolveChantSetting } from '../music/formulaEngine';
import type {
  ChantScore,
  LanguageId,
  NotationLayer,
  PitchDetectionResult,
  PracticeRole,
  TimbreId,
  TraditionId,
  VoiceRangeId
} from '../types/chant';
import { ByzantineNeumesView } from './notation/ByzantineNeumesView';
import { PitchRibbonCanvas, type PitchSamplePoint } from './notation/PitchRibbonCanvas';
import { WesternStaffView } from './notation/WesternStaffView';

interface Props {
  chant: ChantScore;
  traditionId: TraditionId;
  selectedLanguages: LanguageId[];
  showTranslit: boolean;
  voiceRange: VoiceRangeId;
  speakerMode: boolean;
  timbre: TimbreId;
  synth: VocalSynthEngine;
  onTraditionChange: (id: TraditionId) => void;
  onOpenWord: (glossaryId: string) => void;
  onOpenBooks: () => void;
}

export function PracticeStudio({
  chant,
  traditionId,
  selectedLanguages,
  showTranslit,
  voiceRange,
  speakerMode,
  timbre,
  synth,
  onTraditionChange,
  onOpenWord,
  onOpenBooks
}: Props) {
  const trad = TRADITION_MAP[traditionId];
  const book = BOOK_MAP[chant.book];
  const mode = getModeInfo(chant.tone);

  const [role, setRole] = useState<PracticeRole>('melos');
  const [layers, setLayers] = useState<Record<NotationLayer, boolean>>({
    ribbon: true,
    neumes: false,
    staff: false
  });
  const [playing, setPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [tempoScale, setTempoScale] = useState(1.0);
  const [transpose, setTranspose] = useState(0);
  const [isonVol, setIsonVol] = useState(0.55);
  const [melosVol, setMelosVol] = useState(0.7);
  const [loopPhrase, setLoopPhrase] = useState<number | null>(null);
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [micMessage, setMicMessage] = useState<string>('');
  const [livePitch, setLivePitch] = useState<PitchDetectionResult>({ hz: null, confidence: 0, rms: 0, droneSuppressed: false });
  const [pitchTrail, setPitchTrail] = useState<PitchSamplePoint[]>([]);
  const [summary, setSummary] = useState<ReturnType<SessionScorer['getSummary']> | null>(null);

  const micRef = useRef<MicEngine | null>(null);
  const scorerRef = useRef(new SessionScorer());
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);
  const beatRef = useRef<number>(0);
  const lastNoteIdxRef = useRef<number>(-1);
  const lastIsonIdxRef = useRef<number>(-1);
  const lastMidIdxRef = useRef<number>(-1);

  const activeText = chant.text[trad.languageId]?.script || chant.text.en;
  const setting = useMemo(
    () => resolveChantSetting(chant, traditionId, activeText),
    [chant, traditionId, activeText]
  );

  const baseNiHz = VOICE_PRESET_MAP[voiceRange].baseNiHz;
  const timeline = useMemo(
    () => buildTimeline(setting, baseNiHz, transpose),
    [setting, baseNiHz, transpose]
  );
  const beatState = useMemo(
    () => resolveBeatState(timeline, currentBeat, role),
    [timeline, currentBeat, role]
  );

  useEffect(() => {
    synth.setTimbre(timbre);
  }, [synth, timbre]);

  useEffect(() => {
    synth.setIsonVolume(isonVol);
  }, [synth, isonVol]);

  useEffect(() => {
    synth.setMelosVolume(melosVol);
  }, [synth, melosVol]);

  // Reset timeline on chant or tradition switch
  useEffect(() => {
    setPlaying(false);
    setCurrentBeat(0);
    beatRef.current = 0;
    setLoopPhrase(null);
    setPitchTrail([]);
    setSummary(null);
    scorerRef.current.reset();
    lastNoteIdxRef.current = -1;
    lastIsonIdxRef.current = -1;
    lastMidIdxRef.current = -1;
    synth.stopAll();
  }, [chant.id, traditionId, synth]);

  // Keep mic context hints fresh for Speaker-Mode Ison disambiguation
  useEffect(() => {
    micRef.current?.setContextHints({
      speakerMode,
      activeDroneHz: role === 'melos' && playing ? beatState.ison?.hz ?? null : null,
      targetHz: beatState.targetHz
    });
  }, [speakerMode, role, playing, beatState.ison, beatState.targetHz]);

  // Clean up mic & synth on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      micRef.current?.stop();
      synth.stopAll();
    };
  }, [synth]);

  const handlePitchReading = useCallback(
    (res: PitchDetectionResult) => {
      setLivePitch(res);
      const state = resolveBeatState(timeline, beatRef.current, role);
      if (playing && res.hz && state.targetHz) {
        setPitchTrail((prev) => {
          const next = [...prev, { beat: beatRef.current, hz: res.hz!, targetHz: state.targetHz! }];
          return next.length > 140 ? next.slice(next.length - 140) : next;
        });
        scorerRef.current.record(
          res.hz,
          state.targetHz,
          state.note?.phraseIndex ?? 0,
          !!state.upcomingIson,
          performance.now()
        );
      }
    },
    [timeline, role, playing]
  );

  const toggleMic = async (simulated = false) => {
    if (!micRef.current) micRef.current = new MicEngine();
    if (micStatus === 'active' || micStatus === 'simulated') {
      micRef.current.stop();
      setMicStatus('idle');
      setMicMessage('');
      setLivePitch({ hz: null, confidence: 0, rms: 0, droneSuppressed: false });
      return;
    }
    const callbacks = {
      onPitch: handlePitchReading,
      onStatus: (s: MicStatus, detail?: string) => {
        setMicStatus(s);
        setMicMessage(detail ?? '');
      }
    };
    if (simulated) micRef.current.startSimulated(callbacks);
    else await micRef.current.start(callbacks);
  };

  // Rebind pitch callback cleanly if playing/role changes while mic stays open
  useEffect(() => {
    if (micStatus === 'simulated' && micRef.current) {
      micRef.current.setSimulatedPitch(beatState.targetHz);
    }
  }, [micStatus, beatState.targetHz]);

  // Playback loop
  useEffect(() => {
    if (!playing) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      synth.stopAll();
      return;
    }

    synth.ensureContext();
    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      const dtSec = Math.min(0.1, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;
      const beatsPerSec = (setting.bpm / 60) * tempoScale;
      let nextBeat = beatRef.current + dtSec * beatsPerSec;

      if (loopPhrase !== null) {
        const range = timeline.phraseRanges.find((r) => r.phraseIndex === loopPhrase);
        if (range && nextBeat >= range.endBeat) {
          nextBeat = range.startBeat;
          lastNoteIdxRef.current = -1;
          lastIsonIdxRef.current = -1;
        }
      }

      if (nextBeat >= timeline.totalBeats) {
        // Complete session
        setPlaying(false);
        synth.stopAll();
        const s = scorerRef.current.getSummary();
        if (s.samples >= 4) {
          setSummary(s);
          savePracticeRecord(chant.id, traditionId, role, s);
        }
        beatRef.current = 0;
        setCurrentBeat(0);
        return;
      }

      beatRef.current = nextBeat;
      setCurrentBeat(nextBeat);

      const st = resolveBeatState(timeline, nextBeat, role);
      // Role-aware audio playback:
      // - melos: app drones shifting Ison, user matches top melody
      // - ison: app sings melody (+ middle voice for Georgian), user matches shifting Ison/Bass
      // - listen: app plays everything!
      if ((role === 'melos' || role === 'listen') && st.ison) {
        if (st.ison.index !== lastIsonIdxRef.current) {
          synth.startIson(st.ison.hz);
          lastIsonIdxRef.current = st.ison.index;
        }
      } else if (role === 'ison') {
        synth.stopIson(false);
      }

      if ((role === 'ison' || role === 'listen') && st.note) {
        if (st.note.index !== lastNoteIdxRef.current) {
          synth.playMelosNote(st.note.hz, true);
          lastNoteIdxRef.current = st.note.index;
        }
      } else if (role === 'melos') {
        synth.stopMelos();
      }

      if ((role === 'ison' || role === 'listen') && st.middle) {
        const midKey = Math.round(st.middle.startBeat * 10);
        if (midKey !== lastMidIdxRef.current) {
          synth.playMiddleHarmonyNote(st.middle.hz);
          lastMidIdxRef.current = midKey;
        }
      } else {
        synth.stopMiddleHarmony();
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, setting.bpm, tempoScale, loopPhrase, timeline, role, synth, chant.id, traditionId]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      synth.stopAll();
    } else {
      setSummary(null);
      if (beatRef.current >= timeline.totalBeats - 0.1) {
        beatRef.current = 0;
        setCurrentBeat(0);
        setPitchTrail([]);
        scorerRef.current.reset();
      }
      lastNoteIdxRef.current = -1;
      lastIsonIdxRef.current = -1;
      lastMidIdxRef.current = -1;
      setPlaying(true);
    }
  };

  const restart = () => {
    beatRef.current = loopPhrase !== null ? timeline.phraseRanges.find((r) => r.phraseIndex === loopPhrase)?.startBeat ?? 0 : 0;
    setCurrentBeat(beatRef.current);
    setPitchTrail([]);
    scorerRef.current.reset();
    lastNoteIdxRef.current = -1;
    lastIsonIdxRef.current = -1;
    setSummary(null);
  };

  const liveComparison =
    livePitch.hz && beatState.targetHz ? pitchError(livePitch.hz, beatState.targetHz) : null;
  const detectedInfo = livePitch.hz
    ? findNearestDegree(livePitch.hz, setting.genus, baseNiHz, transpose)
    : null;

  const toggleLayer = (layer: NotationLayer) => {
    setLayers((prev) => {
      const next = { ...prev, [layer]: !prev[layer] };
      if (!next.ribbon && !next.neumes && !next.staff) return prev;
      return next;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Chant Header Card */}
      <section className="card">
        <div className="space-between" style={{ alignItems: 'flex-start', marginBottom: 8 }}>
          <div style={{ minWidth: 0, flex: '1 1 220px' }}>
            <div className="row-wrap" style={{ gap: 6, marginBottom: 6 }}>
              <span className="badge badge-rubric">{book.title.en.split(' (')[0]}</span>
              <span className="badge">{trad.toneTerm} {setting.tone} · {setting.genus}</span>
              <span className={`badge ${setting.settingType === 'scored' ? 'badge-ok' : 'badge-warn'}`}>
                {setting.settingType === 'scored' ? 'Scored' : 'Formula'}
              </span>
            </div>
            <h1 className="serif-title" style={{ fontSize: 22 }}>{chant.title.en}</h1>
            <div className="muted" style={{ marginTop: 3, fontSize: 12.5 }}>
              {chant.section} · {setting.styleLabel}
            </div>
          </div>
          <button className="btn-secondary" onClick={onOpenBooks} style={{ minHeight: 36, fontSize: 12 }}>
            <BookOpen size={14} /> Browse Books
          </button>
        </div>

        {/* Quick Tradition Strip */}
        <div className="row-wrap" style={{ gap: 5, marginBottom: 10 }}>
          {TRADITIONS.map((t) => (
            <button
              key={t.id}
              className={`chip-btn ${t.id === traditionId ? 'active' : ''}`}
              style={{ minHeight: 30, fontSize: 11.5, padding: '0 9px' }}
              onClick={() => onTraditionChange(t.id)}
            >
              {t.shortName}
            </button>
          ))}
        </div>

        {/* Role Switcher */}
        <div className="segmented" style={{ marginBottom: 8 }}>
          <button className={`seg-btn ${role === 'melos' ? 'active' : ''}`} onClick={() => setRole('melos')}>
            Match {trad.melodyPartLabel.split(' ')[0]}
          </button>
          <button className={`seg-btn ${role === 'ison' ? 'active' : ''}`} onClick={() => setRole('ison')}>
            Match {trad.supportPartLabel.split(' ')[0]}
          </button>
          <button className={`seg-btn ${role === 'listen' ? 'active' : ''}`} onClick={() => setRole('listen')}>
            <Volume2 size={14} /> Listen / Demo
          </button>
        </div>

        {/* Notation Layer Toggles */}
        <div className="row-wrap" style={{ gap: 6 }}>
          <span className="faint" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Display:</span>
          <button className={`btn-secondary ${layers.ribbon ? 'active' : ''}`} style={{ minHeight: 32, padding: '0 10px', fontSize: 12 }} onClick={() => toggleLayer('ribbon')}>
            Pitch Ribbon
          </button>
          <button className={`btn-secondary ${layers.neumes ? 'active' : ''}`} style={{ minHeight: 32, padding: '0 10px', fontSize: 12 }} onClick={() => toggleLayer('neumes')}>
            Byzantine Neumes
          </button>
          <button className={`btn-secondary ${layers.staff ? 'active' : ''}`} style={{ minHeight: 32, padding: '0 10px', fontSize: 12 }} onClick={() => toggleLayer('staff')}>
            Western Staff
          </button>
        </div>
      </section>

      {/* Main Visual Practice Surface */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Upcoming Ison / Bass Shift Banner */}
        {beatState.upcomingIson && (
          <div className="shift-banner" role="status">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <AlertTriangle size={16} />
              {trad.supportPartLabel.split(' ')[0]} shift soon → {beatState.upcomingIson.span.label || formatDegreeLabel(beatState.upcomingIson.span.degree, trad.family)}
            </span>
            <span className="badge badge-warn">{beatState.upcomingIson.beatsUntil.toFixed(1)} beats</span>
          </div>
        )}

        {layers.ribbon && (
          <PitchRibbonCanvas
            timeline={timeline}
            setting={setting}
            traditionId={traditionId}
            role={role}
            currentBeat={currentBeat}
            baseNiHz={baseNiHz}
            transposeSemitones={transpose}
            pitchTrail={pitchTrail}
            liveHz={livePitch.hz}
          />
        )}

        {layers.neumes && (
          <ByzantineNeumesView timeline={timeline} setting={setting} currentBeat={currentBeat} />
        )}

        {layers.staff && (
          <WesternStaffView timeline={timeline} setting={setting} traditionId={traditionId} currentBeat={currentBeat} />
        )}

        {/* Live Pitch Feedback Bar */}
        <div className="pitch-status-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className={`pitch-lock-ring ${liveComparison ? liveComparison.rating : ''}`}>
              {liveComparison ? `${liveComparison.moria >= 0 ? '+' : ''}${liveComparison.moria.toFixed(1)}` : '—'}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>
                {liveComparison
                  ? liveComparison.direction === 'locked'
                    ? 'Locked In Pitch'
                    : liveComparison.direction === 'sharp'
                      ? 'Slightly Sharp — relax down'
                      : 'Slightly Flat — lift up'
                  : micStatus === 'active'
                    ? 'Chant into your microphone…'
                    : micStatus === 'simulated'
                      ? 'Demo Pitch running'
                      : 'Ready — enable Mic or Demo Pitch'}
              </div>
              <div className="faint">
                {detectedInfo && livePitch.hz
                  ? `Detected ${formatDegreeLabel(detectedInfo.degree, trad.family)} (${livePitch.hz.toFixed(1)} Hz) · ${liveComparison ? `${liveComparison.cents >= 0 ? '+' : ''}${liveComparison.cents.toFixed(0)}¢` : ''}${livePitch.droneSuppressed ? ' · Ison suppressed' : ''}`
                  : `Target ${role === 'ison' ? trad.supportPartLabel : trad.melodyPartLabel} · ${beatState.targetHz ? `${beatState.targetHz.toFixed(1)} Hz` : ''}`}
                {micMessage ? ` · ${micMessage}` : ''}
              </div>
            </div>
          </div>

          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              className={`btn-secondary ${micStatus === 'active' ? 'active' : ''}`}
              style={{ minHeight: 38 }}
              onClick={() => toggleMic(false)}
            >
              {micStatus === 'active' ? <MicOff size={15} /> : <Mic size={15} />}
              {micStatus === 'active' ? 'Stop Mic' : 'Mic'}
            </button>
            <button
              className={`btn-secondary ${micStatus === 'simulated' ? 'active' : ''}`}
              style={{ minHeight: 38 }}
              onClick={() => toggleMic(true)}
            >
              <Sparkles size={15} />
              {micStatus === 'simulated' ? 'Stop Demo' : 'Demo Pitch'}
            </button>
          </div>
        </div>

        {/* Transport Controls */}
        <div className="transport-row">
          <button className="btn-primary" onClick={togglePlay}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
            {playing ? 'Pause' : 'Chant & Match'}
          </button>
          <button className="btn-secondary" onClick={restart} aria-label="Restart chant">
            <RotateCcw size={16} /> Restart
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              const freqs = mode.apechemaDegrees.map((d) => baseNiHz * Math.pow(2, (d * 2) / 12 + transpose / 12));
              synth.playSequence(freqs, 320, 620);
            }}
          >
            <Volume2 size={15} /> Intone Tone {mode.tone}
          </button>
          <span className="badge" style={{ marginLeft: 'auto' }}>
            Beat {Math.min(timeline.totalBeats, currentBeat).toFixed(1)} / {timeline.totalBeats}
          </span>
        </div>

        {/* Sliders Row */}
        <div className="row-wrap" style={{ gap: 12 }}>
          <label className="slider-group">
            <span>Tempo {Math.round(tempoScale * 100)}%</span>
            <input type="range" min={0.55} max={1.35} step={0.05} value={tempoScale} onChange={(e) => setTempoScale(Number(e.target.value))} />
          </label>
          <label className="slider-group">
            <span>{trad.supportPartLabel.split(' ')[0]} {Math.round(isonVol * 100)}%</span>
            <input type="range" min={0} max={1} step={0.05} value={isonVol} onChange={(e) => setIsonVol(Number(e.target.value))} />
          </label>
          <label className="slider-group">
            <span>Guide {Math.round(melosVol * 100)}%</span>
            <input type="range" min={0} max={1} step={0.05} value={melosVol} onChange={(e) => setMelosVol(Number(e.target.value))} />
          </label>
          <label className="slider-group">
            <span>Pitch {transpose >= 0 ? `+${transpose}` : transpose} st</span>
            <input type="range" min={-6} max={6} step={1} value={transpose} onChange={(e) => setTranspose(Number(e.target.value))} />
          </label>
        </div>

        {/* Phrase Loop Pills */}
        {timeline.phraseRanges.length > 1 && (
          <div className="row-wrap" style={{ gap: 5 }}>
            <span className="faint" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>
              <Repeat size={12} /> Loop:
            </span>
            <button
              className={`chip-btn ${loopPhrase === null ? 'active' : ''}`}
              style={{ minHeight: 28, fontSize: 11.5 }}
              onClick={() => setLoopPhrase(null)}
            >
              Full Chant
            </button>
            {timeline.phraseRanges.map((pr) => (
              <button
                key={pr.phraseIndex}
                className={`chip-btn ${loopPhrase === pr.phraseIndex ? 'active' : ''}`}
                style={{ minHeight: 28, fontSize: 11.5 }}
                onClick={() => {
                  setLoopPhrase(pr.phraseIndex);
                  beatRef.current = pr.startBeat;
                  setCurrentBeat(pr.startBeat);
                }}
              >
                Phrase {pr.phraseIndex + 1}
              </button>
            ))}
          </div>
        )}

        {/* Session Summary Card */}
        {summary && (
          <div className="card-subtle" style={{ borderColor: 'var(--ok)', background: 'var(--ok-soft)' }}>
            <div className="space-between">
              <strong style={{ fontSize: 14.5 }}>Session Complete — {summary.accuracyPct}% On-Pitch</strong>
              <span className="badge badge-ok">Avg error ±{summary.meanAbsMoria} moria (±{summary.meanAbsCents}¢)</span>
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
              Ison / Shift Score: {summary.isonShiftScore}% · Longest steady streak: {(summary.steadyStreakMs / 1000).toFixed(1)}s
              {summary.hardestPhraseIndex !== null ? ` · Suggested loop: Phrase ${summary.hardestPhraseIndex + 1}` : ''}
            </div>
          </div>
        )}
      </section>

      {/* Parallel Pan-Orthodox Text & Interactive Word Coaching */}
      <section className="card">
        <div className="space-between" style={{ marginBottom: 10 }}>
          <div>
            <div className="section-label" style={{ margin: 0 }}>Parallel Liturgical Text</div>
            <div className="faint">Tap any dotted liturgical word to open its Greek, Russian, Arabic, Romanian, Serbian, Bulgarian, Georgian & Ukrainian card.</div>
          </div>
        </div>

        <div className={`parallel-grid ${selectedLanguages.length > 0 ? 'two-col' : ''}`}>
          {/* English anchor block */}
          <div className="lang-block">
            <div className="lang-header">
              <span>English (Guide)</span>
              <span>{chant.source.split(' · ')[0]}</span>
            </div>
            <div className="lang-script">
              {annotateTextWithGlossary(chant.text.en).map((seg, idx) =>
                seg.glossaryId ? (
                  <button key={idx} className="glossary-term-btn" onClick={() => onOpenWord(seg.glossaryId!)}>
                    {seg.text}
                  </button>
                ) : (
                  <span key={idx}>{seg.text}</span>
                )
              )}
            </div>
          </div>

          {/* User-selected Pan-Orthodox Languages */}
          {selectedLanguages.map((lid) => {
            const lm = LANGUAGE_MAP[lid];
            const lt = chant.text[lid];
            if (!lt) {
              return (
                <div key={lid} className="lang-block">
                  <div className="lang-header">
                    <span>{lm.name}</span>
                    <span>{lm.shortCode}</span>
                  </div>
                  <div className="faint" style={{ fontStyle: 'italic' }}>
                    {chant.title[lid]?.script
                      ? `${chant.title[lid]!.script} — full text available in featured hymns or community corpus pack.`
                      : `No full ${lm.name} text in this official excerpt yet. See glossary terms below.`}
                  </div>
                </div>
              );
            }
            const isRtl = !!(lt.rtl || lm.rtl);
            return (
              <div key={lid} className="lang-block" dir={isRtl ? 'rtl' : 'ltr'}>
                <div className="lang-header" dir="ltr">
                  <span>{lm.name}</span>
                  <span>{lm.nativeName}</span>
                </div>
                <div className="lang-script">
                  {annotateTextWithGlossary(lt.script).map((seg, idx) =>
                    seg.glossaryId ? (
                      <button key={idx} className="glossary-term-btn" onClick={() => onOpenWord(seg.glossaryId!)}>
                        {seg.text}
                      </button>
                    ) : (
                      <span key={idx}>{seg.text}</span>
                    )
                  )}
                </div>
                {showTranslit && lt.translit && (
                  <div className="lang-translit" dir="ltr">{lt.translit}</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Featured Vocabulary Chips */}
        {chant.featuredTerms.length > 0 && (
          <div className="row-wrap" style={{ marginTop: 10, gap: 6 }}>
            <span className="faint" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Key Terms:</span>
            {chant.featuredTerms.map((tid) => {
              const g = GLOSSARY_MAP[tid];
              if (!g) return null;
              return (
                <button
                  key={tid}
                  className="chip-btn"
                  style={{ minHeight: 30, fontSize: 12 }}
                  onClick={() => onOpenWord(tid)}
                >
                  {g.termEn}
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
