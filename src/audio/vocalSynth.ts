import type { TimbreId } from '../types/chant';

function createFormantChain(ctx: AudioContext, destination: AudioNode): AudioNode {
  const input = ctx.createGain();
  input.gain.value = 0.85;

  // Warm liturgical /ɔ/ vowel formants (F1 ~ 500 Hz, F2 ~ 900 Hz, F3 ~ 2300 Hz)
  const formants = [
    { freq: 490, q: 4.5, gain: 0.72 },
    { freq: 890, q: 5.5, gain: 0.42 },
    { freq: 2250, q: 7.0, gain: 0.14 }
  ];

  const warmth = ctx.createBiquadFilter();
  warmth.type = 'lowpass';
  warmth.frequency.value = 1850;
  warmth.Q.value = 0.7;
  warmth.connect(destination);

  for (const f of formants) {
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = f.freq;
    bp.Q.value = f.q;
    const g = ctx.createGain();
    g.gain.value = f.gain;
    input.connect(bp);
    bp.connect(g);
    g.connect(warmth);
  }
  return input;
}

export class VocalSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  // Continuous Ison / Bass drone voice
  private isonGain: GainNode | null = null;
  private isonOscs: OscillatorNode[] = [];
  private isonTargetHz = 130.81;
  private isonActive = false;
  private isonVolume = 0.5;
  private timbre: TimbreId = 'choir';

  // Melos guide voice
  private melosGain: GainNode | null = null;
  private melosOsc: OscillatorNode | null = null;
  private melosVibrato: OscillatorNode | null = null;
  private melosVibratoGain: GainNode | null = null;
  private melosActive = false;
  private melosVolume = 0.65;

  // Optional middle harmony voice (Georgian Kartuli Galoba: Modzakhili)
  private midGain: GainNode | null = null;
  private midOsc: OscillatorNode | null = null;
  private midActive = false;

  ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.75;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  setTimbre(timbre: TimbreId): void {
    this.timbre = timbre;
    if (this.isonActive) {
      const hz = this.isonTargetHz;
      this.stopIson(true);
      this.startIson(hz);
    }
  }

  setIsonVolume(vol: number): void {
    this.isonVolume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.isonGain && this.isonActive) {
      this.isonGain.gain.setTargetAtTime(this.isonVolume * 0.45, this.ctx.currentTime, 0.03);
    }
  }

  setMelosVolume(vol: number): void {
    this.melosVolume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.melosGain && this.melosActive) {
      this.melosGain.gain.setTargetAtTime(this.melosVolume * 0.42, this.ctx.currentTime, 0.03);
    }
    if (this.ctx && this.midGain && this.midActive) {
      this.midGain.gain.setTargetAtTime(this.melosVolume * 0.24, this.ctx.currentTime, 0.03);
    }
  }

  startIson(hz: number): void {
    const ctx = this.ensureContext();
    this.isonTargetHz = hz;

    if (this.isonActive && this.isonOscs.length > 0 && this.isonGain) {
      const now = ctx.currentTime;
      const ratios = this.timbre === 'choir' ? [1.0, 1.003, 0.997, 0.5] : this.timbre === 'organ' ? [1.0, 2.0, 0.5] : [1.0];
      this.isonOscs.forEach((osc, i) => {
        osc.frequency.setTargetAtTime(hz * (ratios[i] ?? 1), now, 0.028);
      });
      this.isonGain.gain.setTargetAtTime(this.isonVolume * 0.45, now, 0.04);
      return;
    }

    this.stopIson(true);
    const outGain = ctx.createGain();
    outGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    outGain.connect(this.masterGain!);

    const sink: AudioNode = this.timbre === 'sine' ? outGain : createFormantChain(ctx, outGain);
    const oscs: OscillatorNode[] = [];

    if (this.timbre === 'choir') {
      const specs: Array<{ type: OscillatorType; ratio: number; gain: number }> = [
        { type: 'sawtooth', ratio: 1.0, gain: 0.34 },
        { type: 'sawtooth', ratio: 1.003, gain: 0.22 },
        { type: 'triangle', ratio: 0.997, gain: 0.28 },
        { type: 'sine', ratio: 0.5, gain: 0.24 }
      ];
      for (const s of specs) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = s.type;
        osc.frequency.value = hz * s.ratio;
        g.gain.value = s.gain;
        osc.connect(g);
        g.connect(sink);
        osc.start();
        oscs.push(osc);
      }
    } else if (this.timbre === 'organ') {
      const specs: Array<{ type: OscillatorType; ratio: number; gain: number }> = [
        { type: 'triangle', ratio: 1.0, gain: 0.42 },
        { type: 'sine', ratio: 2.0, gain: 0.16 },
        { type: 'sine', ratio: 0.5, gain: 0.28 }
      ];
      for (const s of specs) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = s.type;
        osc.frequency.value = hz * s.ratio;
        g.gain.value = s.gain;
        osc.connect(g);
        g.connect(sink);
        osc.start();
        oscs.push(osc);
      }
    } else {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = hz;
      osc.connect(sink);
      osc.start();
      oscs.push(osc);
    }

    outGain.gain.exponentialRampToValueAtTime(Math.max(0.0002, this.isonVolume * 0.45), ctx.currentTime + 0.11);
    this.isonGain = outGain;
    this.isonOscs = oscs;
    this.isonActive = true;
  }

  stopIson(immediate = false): void {
    const oscs = this.isonOscs;
    const gain = this.isonGain;
    this.isonOscs = [];
    this.isonGain = null;
    this.isonActive = false;
    if (!this.ctx || !gain) return;
    const now = this.ctx.currentTime;
    const fade = immediate ? 0.02 : 0.14;
    try {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0.0001, now, fade / 3);
      setTimeout(() => {
        oscs.forEach((o) => {
          try { o.stop(); o.disconnect(); } catch { /* already stopped */ }
        });
        try { gain.disconnect(); } catch { /* already disconnected */ }
      }, fade * 1000 + 60);
    } catch { /* ignore */ }
  }

  playMelosNote(hz: number, articulate = true): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    if (!this.melosActive || !this.melosOsc || !this.melosGain) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.connect(this.masterGain!);
      const formant = createFormantChain(ctx, g);

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = hz;

      const vib = ctx.createOscillator();
      const vibG = ctx.createGain();
      vib.frequency.value = 5.1;
      vibG.gain.value = hz * 0.0038; // gentle ±6.5 cents natural vocal vibrato
      vib.connect(vibG);
      vibG.connect(osc.frequency);

      osc.connect(formant);
      osc.start();
      vib.start();

      this.melosGain = g;
      this.melosOsc = osc;
      this.melosVibrato = vib;
      this.melosVibratoGain = vibG;
      this.melosActive = true;
    }

    this.melosOsc.frequency.setTargetAtTime(hz, now, 0.018);
    if (this.melosVibratoGain) {
      this.melosVibratoGain.gain.setTargetAtTime(hz * 0.0038, now, 0.03);
    }
    const target = Math.max(0.0002, this.melosVolume * 0.42);
    if (articulate) {
      this.melosGain.gain.cancelScheduledValues(now);
      this.melosGain.gain.setValueAtTime(Math.max(0.0002, target * 0.55), now);
      this.melosGain.gain.setTargetAtTime(target, now + 0.012, 0.04);
    } else {
      this.melosGain.gain.setTargetAtTime(target, now, 0.03);
    }
  }

  stopMelos(): void {
    const osc = this.melosOsc;
    const vib = this.melosVibrato;
    const g = this.melosGain;
    this.melosOsc = null;
    this.melosVibrato = null;
    this.melosVibratoGain = null;
    this.melosGain = null;
    this.melosActive = false;
    if (!this.ctx || !g) return;
    const now = this.ctx.currentTime;
    try {
      g.gain.cancelScheduledValues(now);
      g.gain.setTargetAtTime(0.0001, now, 0.04);
      setTimeout(() => {
        try { osc?.stop(); osc?.disconnect(); } catch { /* ignore */ }
        try { vib?.stop(); vib?.disconnect(); } catch { /* ignore */ }
        try { g.disconnect(); } catch { /* ignore */ }
      }, 180);
    } catch { /* ignore */ }
  }

  playMiddleHarmonyNote(hz: number): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    if (!this.midActive || !this.midOsc || !this.midGain) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.connect(this.masterGain!);
      const formant = createFormantChain(ctx, g);
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = hz;
      osc.connect(formant);
      osc.start();
      this.midGain = g;
      this.midOsc = osc;
      this.midActive = true;
    }
    this.midOsc.frequency.setTargetAtTime(hz, now, 0.02);
    this.midGain.gain.setTargetAtTime(Math.max(0.0002, this.melosVolume * 0.24), now, 0.04);
  }

  stopMiddleHarmony(): void {
    const osc = this.midOsc;
    const g = this.midGain;
    this.midOsc = null;
    this.midGain = null;
    this.midActive = false;
    if (!this.ctx || !g) return;
    try {
      g.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
      setTimeout(() => {
        try { osc?.stop(); osc?.disconnect(); } catch { /* ignore */ }
        try { g.disconnect(); } catch { /* ignore */ }
      }, 160);
    } catch { /* ignore */ }
  }

  /** Play a short sequence of frequencies (used for Apechema, scales, and neume demos). */
  async playSequence(freqs: number[], stepMs = 340, holdLastMs = 680): Promise<void> {
    this.ensureContext();
    for (let i = 0; i < freqs.length; i++) {
      this.playMelosNote(freqs[i], true);
      const wait = i === freqs.length - 1 ? holdLastMs : stepMs;
      await new Promise((r) => setTimeout(r, wait));
    }
    this.stopMelos();
  }

  stopAll(): void {
    this.stopIson(false);
    this.stopMelos();
    this.stopMiddleHarmony();
  }

  dispose(): void {
    this.stopAll();
    if (this.ctx) {
      this.ctx.close().catch(() => undefined);
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
