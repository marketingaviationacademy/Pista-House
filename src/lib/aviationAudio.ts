/**
 * Subtle Web Audio API aviation ambience and cockpit confirmation sound engine.
 * Operates completely silently with zero UI controls and never delays navigation.
 */

class AviationAudioEngine {
  private ctx: AudioContext | null = null;
  private ambienceGain: GainNode | null = null;
  private ambienceStarted = false;
  private startupPlayed = false;
  private lastConfirmAt = 0;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    return this.ctx;
  }

  /**
   * Attempts to initialize soft cabin/engine ambience and an understated avionics startup tone.
   * Silently defers until first user interaction if browser autoplay policies block audio.
   */
  public tryStartAmbience(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          this.startAmbienceNodes(ctx);
          this.playStartupChimeOnce(ctx);
        })
        .catch(() => {
          // Autoplay blocked; will initialize cleanly on first user interaction.
        });
      return;
    }

    this.startAmbienceNodes(ctx);
    this.playStartupChimeOnce(ctx);
  }

  /**
   * Ensures audio context is resumed on user gesture, then starts ambience if not yet active.
   */
  public unlockFromGesture(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          this.startAmbienceNodes(ctx);
        })
        .catch(() => {
          // Ignore gracefully if restricted.
        });
    } else {
      this.startAmbienceNodes(ctx);
    }
  }

  private startAmbienceNodes(ctx: AudioContext): void {
    if (this.ambienceStarted || ctx.state !== 'running') return;
    this.ambienceStarted = true;

    try {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.042, now + 2.4);
      master.connect(ctx.destination);
      this.ambienceGain = master;

      // Soft filtered aircraft cabin airflow bed (4-second seamless noise buffer)
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, length, sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        // Soft brown-pink hybrid smoothing for gentle pressurized cabin feel
        output[i] = (lastOut + 0.032 * white) / 1.032;
        lastOut = output[i];
        output[i] *= 2.4;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(215, now);
      lowpass.Q.setValueAtTime(0.7, now);

      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.setValueAtTime(48, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.68, now);

      noiseSource.connect(lowpass);
      lowpass.connect(highpass);
      highpass.connect(noiseGain);
      noiseGain.connect(master);
      noiseSource.start(now);

      // Extremely subtle distant prop/turbine harmonic hum
      const humOne = ctx.createOscillator();
      humOne.type = 'sine';
      humOne.frequency.setValueAtTime(76, now);

      const humTwo = ctx.createOscillator();
      humTwo.type = 'sine';
      humTwo.frequency.setValueAtTime(114, now);

      const humGain = ctx.createGain();
      humGain.gain.setValueAtTime(0.08, now);

      // Very gentle slow cabin modulation
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11, now);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(18, now);
      lfo.connect(lfoGain);
      lfoGain.connect(lowpass.frequency);

      humOne.connect(humGain);
      humTwo.connect(humGain);
      humGain.connect(master);

      humOne.start(now);
      humTwo.start(now);
      lfo.start(now);
    } catch {
      this.ambienceStarted = false;
    }
  }

  private playStartupChimeOnce(ctx: AudioContext): void {
    if (this.startupPlayed || ctx.state !== 'running') return;
    this.startupPlayed = true;

    try {
      const now = ctx.currentTime + 0.12;
      const tone = ctx.createOscillator();
      const gain = ctx.createGain();
      tone.type = 'sine';
      tone.frequency.setValueAtTime(523.25, now); // C5
      tone.frequency.exponentialRampToValueAtTime(659.25, now + 0.24); // E5

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

      tone.connect(gain);
      gain.connect(ctx.destination);
      tone.start(now);
      tone.stop(now + 0.7);
    } catch {
      // Ignore audio errors silently.
    }
  }

  /**
   * Step 01: Soft dual-tone cockpit confirmation chime.
   */
  public playStepOneConfirm(): void {
    this.playConfirmationSequence([
      { freq: 880, offset: 0, duration: 0.095, peak: 0.048 },
      { freq: 1174.66, offset: 0.078, duration: 0.145, peak: 0.042 },
    ]);
  }

  /**
   * Step 02: Distinct warm glass-cockpit navigation waypoint confirmation sound.
   */
  public playStepTwoConfirm(): void {
    this.playConfirmationSequence([
      { freq: 659.25, offset: 0, duration: 0.08, peak: 0.042 },
      { freq: 987.77, offset: 0.068, duration: 0.09, peak: 0.045 },
      { freq: 1318.51, offset: 0.135, duration: 0.16, peak: 0.036 },
    ]);
  }

  private playConfirmationSequence(
    notes: Array<{ freq: number; offset: number; duration: number; peak: number }>
  ): void {
    const nowMs = Date.now();
    // Prevent overlapping sounds on rapid double clicks
    if (nowMs - this.lastConfirmAt < 220) return;
    this.lastConfirmAt = nowMs;

    const ctx = this.getContext();
    if (!ctx) return;

    const trigger = () => {
      try {
        const baseTime = ctx.currentTime;
        const softFilter = ctx.createBiquadFilter();
        softFilter.type = 'lowpass';
        softFilter.frequency.setValueAtTime(2400, baseTime);
        softFilter.connect(ctx.destination);

        notes.forEach(({ freq, offset, duration, peak }) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          const start = baseTime + offset;

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);

          noteGain.gain.setValueAtTime(0.0001, start);
          noteGain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

          osc.connect(noteGain);
          noteGain.connect(softFilter);

          osc.start(start);
          osc.stop(start + duration + 0.02);
        });
      } catch {
        // Never interrupt navigation if audio fails.
      }
    };

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          this.startAmbienceNodes(ctx);
          trigger();
        })
        .catch(() => {
          // Silently skip if blocked.
        });
    } else {
      this.startAmbienceNodes(ctx);
      trigger();
    }
  }

  public dispose(): void {
    if (this.ambienceGain && this.ctx) {
      try {
        this.ambienceGain.gain.setValueAtTime(this.ambienceGain.gain.value, this.ctx.currentTime);
        this.ambienceGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.15);
      } catch {
        // Ignore cleanup errors.
      }
    }
    this.ambienceStarted = false;
  }
}

export const aviationAudio = new AviationAudioEngine();
