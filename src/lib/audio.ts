"use client";

class MiraculousSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined" || this.muted) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = "sine"
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const gain = ctx.createGain();
    const shimmerGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle harmonic overtone (octave + fifth sparkle)
    shimmer.type = "triangle";
    shimmer.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.exponentialRampToValueAtTime(gainPeak * 0.22, now + 0.02);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.7);

    osc.connect(gain);
    shimmer.connect(shimmerGain);
    gain.connect(ctx.destination);
    shimmerGain.connect(ctx.destination);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + duration + 0.05);
    shimmer.stop(now + duration + 0.05);
  }

  playBoxOpenChime() {
    // Mystical ascending C-major/Lydian pentatonic sweep
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx * 0.085, 1.35, 0.075, "sine");
    });
  }

  playAnswerChime(optionIndex: number) {
    const scale = [523.25, 587.33, 659.25, 783.99];
    const base = scale[optionIndex % scale.length];
    this.playTone(base, 0, 0.42, 0.055, "sine");
    this.playTone(base * 1.5, 0.04, 0.35, 0.025, "triangle");
  }

  playActCompleteChime() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      this.playTone(n, idx * 0.07, 0.8, 0.055, "sine");
    });
  }

  playRevealFanfare(isCosmic: boolean) {
    const chord = isCosmic
      ? [220, 277.18, 329.63, 440, 554.37, 659.25, 880, 1108.73, 1318.51]
      : [293.66, 369.99, 440, 587.33, 739.99, 880, 1174.66];
    chord.forEach((n, idx) => {
      this.playTone(n, idx * 0.065, 2.0, 0.07, idx % 2 === 0 ? "sine" : "triangle");
    });
  }
}

export const soundEngine = new MiraculousSoundEngine();
