import { Mic, MicOff, Square, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  degreeToHz,
  EIGHT_MODES,
  findNearestDegree,
  formatDegreeLabel,
  getModeInfo,
  getScaleDegreesList,
  resolveGenusForTuning,
  VOICE_PRESET_MAP
} from '../audio/byzantineScales';
import { MicEngine, type MicStatus } from '../audio/micEngine';
import type { VocalSynthEngine } from '../audio/vocalSynth';
import { TRADITION_MAP } from '../data/traditions';
import type { PitchDetectionResult, TimbreId, TraditionId, VoiceRangeId } from '../types/chant';

interface Props {
  traditionId: TraditionId;
  voiceRange: VoiceRangeId;
  speakerMode: boolean;
  timbre: TimbreId;
  synth: VocalSynthEngine;
  onTimbreChange: (t: TimbreId) => void;
}

export function IsonPadStudio({ traditionId, voiceRange, speakerMode, timbre, synth, onTimbreChange }: Props) {
  const trad = TRADITION_MAP[traditionId];
  const [tone, setTone] = useState(1);
  const [activeDeg, setActiveDeg] = useState<number | null>(null);
  const [transpose, setTranspose] = useState(0);
  const [volume, setVolume] = useState(0.65);
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [live, setLive] = useState<PitchDetectionResult>({ hz: null, confidence: 0, rms: 0, droneSuppressed: false });
  const micRef = useRef<MicEngine | null>(null);

  const mode = getModeInfo(tone);
  const genus = resolveGenusForTuning(mode.genus, trad.tuningSystem);
  const baseNiHz = VOICE_PRESET_MAP[voiceRange].baseNiHz;

  const pads = useMemo(() => getScaleDegreesList(genus, trad.family), [genus, trad.family]);

  useEffect(() => {
    synth.setTimbre(timbre);
  }, [synth, timbre]);

  useEffect(() => {
    synth.setIsonVolume(volume);
  }, [synth, volume]);

  // Update drone pitch dynamically if tone/voice/transpose changes while holding
  useEffect(() => {
    if (activeDeg !== null) {
      const hz = degreeToHz(activeDeg, genus, baseNiHz, transpose);
      synth.startIson(hz);
      micRef.current?.setContextHints({ speakerMode, activeDroneHz: hz });
    }
  }, [activeDeg, genus, baseNiHz, transpose, synth, speakerMode]);

  useEffect(() => {
    return () => {
      micRef.current?.stop();
      synth.stopAll();
    };
  }, [synth]);

  const pressPad = (degree: number) => {
    if (activeDeg === degree) {
      setActiveDeg(null);
      synth.stopIson(false);
    } else {
      setActiveDeg(degree);
      const hz = degreeToHz(degree, genus, baseNiHz, transpose);
      synth.startIson(hz);
    }
  };

  const stopDrone = () => {
    setActiveDeg(null);
    synth.stopAll();
  };

  const playApechema = () => {
    const freqs = mode.apechemaDegrees.map((d) => degreeToHz(d, genus, baseNiHz, transpose));
    synth.playSequence(freqs, 300, 650);
  };

  const toggleTuner = async () => {
    if (!micRef.current) micRef.current = new MicEngine();
    if (micStatus === 'active') {
      micRef.current.stop();
      setMicStatus('idle');
      setLive({ hz: null, confidence: 0, rms: 0, droneSuppressed: false });
      return;
    }
    micRef.current.setContextHints({
      speakerMode,
      activeDroneHz: activeDeg !== null ? degreeToHz(activeDeg, genus, baseNiHz, transpose) : null
    });
    await micRef.current.start({
      onPitch: setLive,
      onStatus: (s) => setMicStatus(s)
    });
  };

  const nearest = live.hz ? findNearestDegree(live.hz, genus, baseNiHz, transpose) : null;
  const clampedCents = nearest ? Math.max(-50, Math.min(50, nearest.cents)) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <section className="card">
        <div className="space-between" style={{ marginBottom: 8 }}>
          <div>
            <div className="section-label">Chant Stand Companion</div>
            <h1 className="serif-title" style={{ fontSize: 22 }}>
              {trad.supportPartLabel} Pad & Live Tuner
            </h1>
            <p className="muted" style={{ margin: '3px 0 0' }}>
              {trad.shortName} tuning: {genus} ({trad.tuningSystem === 'moria72' ? '72-moria' : trad.tuningSystem === 'georgianJust' ? 'Georgian pure fifth 702¢' : '12-TET'}).
            </p>
          </div>
          <div className="row-wrap">
            <button className="btn-secondary" onClick={playApechema}>
              <Volume2 size={15} /> Intone {trad.toneTerm} {tone}
            </button>
            {activeDeg !== null && (
              <button className="btn-primary" onClick={stopDrone}>
                <Square size={14} /> Silence
              </button>
            )}
          </div>
        </div>

        {/* Mode / Tone Selector */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 6,
            marginBottom: 10
          }}
        >
          {EIGHT_MODES.map((m) => (
            <button
              key={m.tone}
              className={`seg-btn ${tone === m.tone ? 'active' : ''}`}
              style={{ minHeight: 38, padding: '6px 8px' }}
              onClick={() => setTone(m.tone)}
            >
              Tone {m.tone}
            </button>
          ))}
        </div>

        <div className="card-subtle" style={{ marginBottom: 12 }}>
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 14.5 }}>{mode.nameEn}</strong>{' '}
          <span className="muted">· {mode.greekName} · {mode.russianName}</span>
          <div className="faint" style={{ marginTop: 2 }}>{mode.character}</div>
        </div>

        {/* 8-Pad Grid */}
        <div className="ison-pads-grid">
          {pads.map((p) => {
            const hz = degreeToHz(p.degree, genus, baseNiHz, transpose);
            const isActive = activeDeg === p.degree;
            return (
              <button
                key={p.degree}
                className={`ison-pad-btn ${isActive ? 'active' : ''}`}
                onClick={() => pressPad(p.degree)}
                aria-pressed={isActive}
              >
                <span className="ison-pad-name">{p.label}</span>
                <span className="ison-pad-sub">{p.greekLabel} · {p.moria.toFixed(1)} m</span>
                <span className="ison-pad-sub">{hz.toFixed(1)} Hz</span>
              </button>
            );
          })}
        </div>

        {/* Timbre / Volume / Pitch Controls */}
        <div className="row-wrap" style={{ marginTop: 14, gap: 12 }}>
          <div className="segmented" style={{ flex: '1 1 220px' }}>
            {(['choir', 'organ', 'sine'] as TimbreId[]).map((tb) => (
              <button
                key={tb}
                className={`seg-btn ${timbre === tb ? 'active' : ''}`}
                style={{ minHeight: 36, fontSize: 12 }}
                onClick={() => onTimbreChange(tb)}
              >
                {tb === 'choir' ? 'Male Choir' : tb === 'organ' ? 'Warm Organ' : 'Pure Tone'}
              </button>
            ))}
          </div>
          <label className="slider-group">
            <span>Vol {Math.round(volume * 100)}%</span>
            <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
          </label>
          <label className="slider-group">
            <span>Pitch {transpose >= 0 ? `+${transpose}` : transpose} st</span>
            <input type="range" min={-6} max={6} step={1} value={transpose} onChange={(e) => setTranspose(Number(e.target.value))} />
          </label>
        </div>
      </section>

      {/* Live Moria / Cents Tuner Card */}
      <section className="card">
        <div className="space-between" style={{ marginBottom: 10 }}>
          <div>
            <div className="section-label">Live Intonation Tuner</div>
            <h2 className="serif-title" style={{ fontSize: 19 }}>
              {nearest && live.hz
                ? `${formatDegreeLabel(nearest.degree, trad.family)} (${live.hz.toFixed(1)} Hz)`
                : 'Enable Mic to Check Your Pitch'}
            </h2>
          </div>
          <button className={`btn-secondary ${micStatus === 'active' ? 'active' : ''}`} onClick={toggleTuner}>
            {micStatus === 'active' ? <MicOff size={15} /> : <Mic size={15} />}
            {micStatus === 'active' ? 'Stop Tuner' : 'Start Tuner'}
          </button>
        </div>

        {/* Clean visual cents/moria meter bar */}
        <div
          style={{
            position: 'relative',
            height: 36,
            borderRadius: 999,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-strong)',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: 'var(--accent)', transform: 'translateX(-1px)' }} />
          <div style={{ position: 'absolute', left: '38%', right: '38%', top: 0, bottom: 0, background: 'var(--ok-soft)' }} />
          {nearest && live.hz && (
            <div
              style={{
                position: 'absolute',
                top: 4,
                bottom: 4,
                width: 14,
                borderRadius: 999,
                left: `calc(${50 + clampedCents}% - 7px)`,
                background: Math.abs(nearest.cents) <= 16 ? 'var(--ok)' : Math.abs(nearest.cents) <= 30 ? 'var(--accent)' : 'var(--rubric)',
                transition: 'left 0.08s linear'
              }}
            />
          )}
        </div>
        <div className="space-between faint" style={{ marginTop: 6 }}>
          <span>−50¢ (−3 moria)</span>
          <span>
            {nearest && live.hz
              ? `${nearest.cents >= 0 ? '+' : ''}${nearest.cents.toFixed(0)}¢ · ${nearest.moria >= 0 ? '+' : ''}${nearest.moria.toFixed(2)} moria`
              : 'Centered = exact scale tone'}
          </span>
          <span>+50¢ (+3 moria)</span>
        </div>
      </section>
    </div>
  );
}
