"use client";

export type BgmMood = "stella" | "mystery" | "mountain" | "finale";

/**
 * Procedural Web Audio soundtrack & SFX engine so "带上你的耳机" works reliably
 * offline & on mobile without external audio file failures.
 */
class AdventureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmTimer: number | null = null;
  private stepIdx = 0;
  private currentMood: BgmMood = "stella";
  private muted = false;
  private started = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.42;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlockAndStart(mood: BgmMood = "stella") {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.started = true;
    this.setMood(mood);
  }

  public setMuted(mute: boolean) {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.42, this.ctx.currentTime, 0.08);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMood(mood: BgmMood) {
    if (!this.started) return;
    if (this.currentMood === mood && this.bgmTimer !== null) return;
    this.currentMood = mood;
    this.stepIdx = 0;
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }

    const patterns: Record<BgmMood, { notes: number[]; tempoMs: number; wave: OscillatorType; pad: number[] }> = {
      // Dreamy celesta waltz in F major (StellaLou)
      stella: {
        notes: [349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 523.25, 392.0, 493.88, 587.33, 698.46, 659.25, 587.33, 523.25, 440.0],
        tempoMs: 520,
        wave: "sine",
        pad: [174.61, 261.63],
      },
      // Playful curious bell pattern (LinaBell)
      mystery: {
        notes: [329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 369.99, 440.0, 329.63, 440.0, 523.25, 659.25, 587.33, 493.88, 440.0, 392.0],
        tempoMs: 440,
        wave: "triangle",
        pad: [164.81, 246.94],
      },
      // Ethereal snowline harmonics (Mountain)
      mountain: {
        notes: [293.66, 440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 440.0, 261.63, 392.0, 493.88, 659.25, 587.33, 493.88, 392.0, 329.63],
        tempoMs: 640,
        wave: "sine",
        pad: [146.83, 220.0],
      },
      // Warm romantic finale progression (C major / A minor)
      finale: {
        notes: [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 783.99, 440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 659.25],
        tempoMs: 480,
        wave: "sine",
        pad: [130.81, 196.0],
      },
    };

    const cfg = patterns[mood];
    const playStep = () => {
      const ctx = this.ctx;
      if (!ctx || !this.masterGain || this.muted) return;
      const now = ctx.currentTime;
      const freq = cfg.notes[this.stepIdx % cfg.notes.length];

      // Soft bell voice
      this.playTone(freq, now, cfg.tempoMs / 1000 * 1.6, 0.085, cfg.wave);
      // Warm harmonic overtone
      this.playTone(freq * 2, now, cfg.tempoMs / 1000 * 0.9, 0.018, "sine");

      // Soft bass pad every 8 steps
      if (this.stepIdx % 8 === 0) {
        const padFreq = cfg.pad[(this.stepIdx / 8) % cfg.pad.length];
        this.playTone(padFreq, now, (cfg.tempoMs / 1000) * 7.2, 0.055, "sine", 0.35);
      }

      this.stepIdx++;
    };

    playStep();
    this.bgmTimer = window.setInterval(playStep, cfg.tempoMs);
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    type: OscillatorType = "sine",
    attack = 0.025
  ) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.value = 2600;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  public playTick() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    this.playTone(880, ctx.currentTime, 0.14, 0.045, "sine", 0.008);
  }

  public playDialClick() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    this.playTone(520, ctx.currentTime, 0.06, 0.06, "triangle", 0.004);
  }

  public playStarNote(index: number) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const f = scale[index % scale.length];
    this.playTone(f, ctx.currentTime, 0.65, 0.11, "sine", 0.01);
  }

  public playSuccess() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, now + i * 0.09, 0.55, 0.1, "sine", 0.012);
    });
  }

  public playError() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    this.playTone(260, now, 0.18, 0.07, "triangle", 0.01);
    this.playTone(215, now + 0.11, 0.24, 0.06, "triangle", 0.01);
  }
}

export const audioEngine = new AdventureAudioEngine();
