export type ConceptCueAction =
  | 'highlight'
  | 'compare'
  | 'swap'
  | 'showArrow'
  | 'colorChange'
  | 'pulse'
  | 'reveal'
  | 'showFinal';

export type ConceptCueColor = 'blue' | 'green' | 'amber' | 'neutral';

export interface ConceptArrow {
  from: number;
  to: number;
  label?: string;
}

export interface ConceptWordTrigger {
  /** Case-insensitive word/phrase match (e.g. 'swap', 'inward', '34') */
  match?: string;
  /** Optional 0-based word index inside cue.narration */
  wordIndex?: number;
  action: 'highlight' | 'compare' | 'swap' | 'pulse' | 'showFinal' | 'movePointers';
  target?: number;
  targets?: number[];
  color?: ConceptCueColor;
  pointers?: Record<string, number>;
  vars?: Record<string, string | number>;
  equation?: string;
  label?: string;
}

export interface ConceptCue {
  t: number;
  end?: number;
  action: ConceptCueAction;
  target?: number;
  targets?: number[];
  color?: ConceptCueColor;
  label?: string;
  equation?: string;
  reveal?: string;
  arrow?: ConceptArrow;
  dimNonActive?: boolean;
  pointers?: Record<string, number>;
  vars?: Record<string, string | number>;
  codeLines?: Partial<Record<'cpp' | 'java' | 'python', number[]>>;
  codeWhat?: string;
  codeHow?: string;
  wordTriggers?: ConceptWordTrigger[];
  narration: string;
}

export interface ConceptPresetData {
  array: Array<number | string>;
  pointers?: Record<string, number>;
  vars?: Record<string, string | number>;
  bars?: boolean;
}

export interface ConceptPreset {
  id: string;
  title: string;
  duration: number;
  approach?: string;
  whyItWorks?: string;
  edgeCases?: string[];
  data: ConceptPresetData;
  cues: ConceptCue[];
}

export interface CueSpeechAdapter {
  speak(
    text: string,
    onDone?: () => void,
    onWord?: (word: string, wordIndex: number) => void,
  ): void;
  stop(): void;
  setSpeed(rate: number): void;
  isMuted(): boolean;
  setMuted(muted: boolean): void;
}

export interface CueEngineEvents {
  onCueStart: (cue: ConceptCue, index: number, meta: { seek: boolean }) => void;
  onCueEnd: (cue: ConceptCue, index: number) => void;
  onComplete: () => void;
  onWord: (word: string, wordIndex: number, cue: ConceptCue) => void;
  onTrigger: (trigger: ConceptWordTrigger, cue: ConceptCue, cueIndex: number) => void;
  onTick: (time: number, duration: number) => void;
  onStateChange: (state: CueEngineStateEvent) => void;
}

export type CueEngineStateEvent =
  | { type: 'loaded' | 'reset'; config: ConceptPreset }
  | { type: 'playing' | 'paused' | 'completed'; playing: boolean }
  | { type: 'speed'; speed: number }
  | { type: 'mute'; muted: boolean };

/**
 * Pure, framework-agnostic CueEngine (zero DOM IDs, English-only narration).
 * Public API:
 *   loadPreset(id) / loadCues(config)
 *   play() / pause() / seek(time) / reset()
 *   setSpeed(0.75–1.25) / mute(flag?)
 *   on(event, handler) / destroy()
 */
export class CueEngine {
  private presets: Record<string, ConceptPreset>;
  private speech: CueSpeechAdapter | null;

  config: ConceptPreset | null = null;
  time = 0;
  speed = 1.0;
  muted = false;
  playing = false;
  activeCueIndex = -1;

  private rafId: number | null = null;
  private lastTs = 0;
  private wordFallbackTimer: ReturnType<typeof setInterval> | null = null;

  private mutedWordTimer: ReturnType<typeof setInterval> | null = null;
  private readonly listeners: { [K in keyof CueEngineEvents]: Set<CueEngineEvents[K]> } = {
    onCueStart: new Set(),
    onCueEnd: new Set(),
    onComplete: new Set(),
    onWord: new Set(),
    onTrigger: new Set(),
    onTick: new Set(),
    onStateChange: new Set(),
  };

  private firedTriggerKeys = new Set<string>();

  constructor(presets: Record<string, ConceptPreset> = {}, speech: CueSpeechAdapter | null = null) {
    this.presets = presets;
    this.speech = speech;
    if (speech) {
      this.muted = speech.isMuted();
    }
  }

  on<K extends keyof CueEngineEvents>(event: K, handler: CueEngineEvents[K]): () => void {
    this.listeners[event].add(handler);
    return () => {
      this.listeners[event].delete(handler);
    };
  }

  private emit<K extends keyof CueEngineEvents>(
    event: K,
    ...args: Parameters<CueEngineEvents[K]>
  ): void {
    for (const fn of this.listeners[event]) {
      (fn as (...a: Parameters<CueEngineEvents[K]>) => void)(...args);
    }
  }

  loadPreset(presetId: string): this {
    const preset = this.presets[presetId];
    if (!preset) {
      throw new Error(`Unknown ConceptPreset id: "${presetId}"`);
    }
    return this.loadCues(preset);
  }

  loadCues(topicConfig: ConceptPreset): this {
    this.pause();
    const cloned: ConceptPreset = JSON.parse(JSON.stringify(topicConfig));
    cloned.cues = [...cloned.cues].sort((a, b) => a.t - b.t);
    cloned.duration =
      typeof cloned.duration === 'number' && cloned.duration > 0
        ? cloned.duration
        : cloned.cues.length
          ? Math.max(...cloned.cues.map((c) => c.end ?? c.t + 2.8))
          : 12;

    this.config = cloned;
    this.time = 0;
    this.activeCueIndex = -1;
    this.emit('onStateChange', { type: 'loaded', config: cloned });
    this.emit('onTick', 0, cloned.duration);
    return this;
  }

  play(): void {
    if (!this.config || !this.config.cues.length) return;
    if (this.time >= this.config.duration - 0.02 || this.activeCueIndex >= this.config.cues.length) {
      this.reset();
    }
    this.playing = true;
    this.lastTs = performance.now();
    this.emit('onStateChange', { type: 'playing', playing: true });

    const startIdx = this.activeCueIndex >= 0 ? this.activeCueIndex : 0;
    if (this.activeCueIndex < 0) {
      this.activeCueIndex = 0;
      this.emit('onCueStart', this.config.cues[0], 0, { seek: false });
    }

    if (!this.muted && this.speech) {
      // Voice-driven continuous chaining: NEVER cut off a sentence mid-word!
      this.speakCue(this.config.cues[startIdx], true);
    } else {
      this.startMutedWordTrack(this.config.cues[startIdx], startIdx);
    }

    this.rafId = requestAnimationFrame((now) => this.tick(now));
  }

  pause(): void {
    this.playing = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.stopSpeech();
    this.emit('onStateChange', { type: 'paused', playing: false });
  }

  seek(targetTime: number, options: { speak?: boolean } = { speak: true }): void {
    if (!this.config) return;
    const clamped = Math.max(0, Math.min(this.config.duration, Number(targetTime) || 0));
    const prevIdx = this.activeCueIndex;
    this.time = clamped;

    const nextIdx = this.findCueIndexAt(clamped);
    if (prevIdx !== -1 && prevIdx !== nextIdx) {
      this.emit('onCueEnd', this.config.cues[prevIdx], prevIdx);
    }
    this.activeCueIndex = nextIdx;
    this.emit('onTick', this.time, this.config.duration);

    if (nextIdx !== -1) {
      const cue = this.config.cues[nextIdx];
      this.emit('onCueStart', cue, nextIdx, { seek: true });
      if (options.speak && !this.muted) {
        this.speakCue(cue, false);
      } else {
        this.stopSpeech();
      }
    } else {
      this.stopSpeech();
    }
  }

  reset(): void {
    if (!this.config) return;
    const prevIdx = this.activeCueIndex;
    this.pause();
    if (prevIdx !== -1) {
      this.emit('onCueEnd', this.config.cues[prevIdx], prevIdx);
    }
    this.time = 0;
    this.activeCueIndex = -1;
    this.emit('onStateChange', { type: 'reset', config: this.config });
    this.emit('onTick', 0, this.config.duration);
  }

  setSpeed(rate: number): void {
    const clamped = Math.max(0.75, Math.min(1.25, Number(rate) || 1));
    this.speed = clamped;
    this.speech?.setSpeed(clamped);
    this.emit('onStateChange', { type: 'speed', speed: clamped });
  }

  mute(force?: boolean): boolean {
    const next = typeof force === 'boolean' ? force : !this.muted;
    this.muted = next;
    this.speech?.setMuted(next);
    if (next) this.stopSpeech();
    this.emit('onStateChange', { type: 'mute', muted: next });
    return next;
  }

  getNarrationText(cue: ConceptCue | undefined): string {
    if (!cue) return '';
    return cue.narration || cue.label || '';
  }

  destroy(): void {
    this.pause();
    (Object.keys(this.listeners) as Array<keyof CueEngineEvents>).forEach((k) => {
      this.listeners[k].clear();
    });
  }

  private findCueIndexAt(t: number): number {
    if (!this.config) return -1;
    let idx = -1;
    for (let i = 0; i < this.config.cues.length; i++) {
      if (this.config.cues[i].t <= t) idx = i;
    }
    return idx;
  }

  private tick(now: number): void {
    if (!this.playing || !this.config) return;
    const dt = Math.min(0.1, (now - this.lastTs) / 1000) * this.speed;
    this.lastTs = now;

    // When unmuted with speech adapter, voice completion drives cue transitions cleanly
    // so sentences are NEVER cut off mid-word. Clock still advances smoothly within the cue.
    if (!this.muted && this.speech) {
      const idx = Math.max(0, this.activeCueIndex);
      const cue = this.config.cues[idx];
      const cueEnd = cue?.end ?? this.config.duration;
      this.time = Math.min(cueEnd - 0.05, this.time + dt);
      this.emit('onTick', this.time, this.config.duration);
      this.rafId = requestAnimationFrame((ts) => this.tick(ts));
      return;
    }

    this.time += dt;

    if (this.time >= this.config.duration) {
      this.finishPlayback();
      return;
    }

    const nextIdx = this.findCueIndexAt(this.time);
    if (nextIdx !== this.activeCueIndex) {
      if (this.activeCueIndex !== -1) {
        this.emit('onCueEnd', this.config.cues[this.activeCueIndex], this.activeCueIndex);
      }
      this.activeCueIndex = nextIdx;
      if (nextIdx !== -1) {
        this.emit('onCueStart', this.config.cues[nextIdx], nextIdx, { seek: false });
        if (this.muted || !this.speech) {
          this.startMutedWordTrack(this.config.cues[nextIdx], nextIdx);
        }
      }
    }

    this.emit('onTick', this.time, this.config.duration);
    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  private advanceToNextCueFromVoice(): void {
    if (!this.playing || !this.config) return;
    const prevIdx = this.activeCueIndex;
    if (prevIdx !== -1) {
      this.emit('onCueEnd', this.config.cues[prevIdx], prevIdx);
    }
    const nextIdx = prevIdx + 1;
    if (nextIdx >= this.config.cues.length) {
      this.time = this.config.duration;
      this.emit('onTick', this.time, this.config.duration);
      this.finishPlayback();
      return;
    }
    this.activeCueIndex = nextIdx;
    const nextCue = this.config.cues[nextIdx];
    this.time = nextCue.t;
    this.emit('onTick', this.time, this.config.duration);
    this.emit('onCueStart', nextCue, nextIdx, { seek: false });
    this.speakCue(nextCue, true);
  }

  private finishPlayback(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.playing = false;
    this.emit('onStateChange', { type: 'completed', playing: false });
    this.emit('onComplete');
  }

  private stopSpeech(): void {
    if (this.wordFallbackTimer !== null) {
      clearInterval(this.wordFallbackTimer);
      this.wordFallbackTimer = null;
    }
    if (this.mutedWordTimer !== null) {
      clearInterval(this.mutedWordTimer);
      this.mutedWordTimer = null;
    }
    this.speech?.stop();
  }

  private startMutedWordTrack(cue: ConceptCue | undefined, cueIdx: number): void {
    if (this.mutedWordTimer !== null) {
      clearInterval(this.mutedWordTimer);
      this.mutedWordTimer = null;
    }
    if (!cue) return;
    const text = this.getNarrationText(cue);
    if (!text) return;
    const words = text.split(/\s+/).filter(Boolean);
    if (!words.length) return;
    this.firedTriggerKeys.clear();
    const cueDurMs = Math.max(1200, ((cue.end ?? cue.t + 2.8) - cue.t) * 1000) / Math.max(0.75, this.speed);
    const stepMs = Math.max(140, Math.floor((cueDurMs * 0.86) / words.length));
    let wIdx = 0;
    this.mutedWordTimer = setInterval(() => {
      if (!this.playing || wIdx >= words.length) {
        if (this.mutedWordTimer !== null) {
          clearInterval(this.mutedWordTimer);
          this.mutedWordTimer = null;
        }
        return;
      }
      this.dispatchWordAndTriggers(words[wIdx], wIdx, cue, cueIdx);
      wIdx++;
    }, stepMs);
  }

  private dispatchWordAndTriggers(word: string, wordIndex: number, cue: ConceptCue, cueIdx: number): void {
    this.emit('onWord', word, wordIndex, cue);
    const triggers = cue.wordTriggers?.length
      ? cue.wordTriggers
      : this.deriveAutoTriggers(cue);
    if (!triggers.length) return;
    const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    triggers.forEach((tr, ti) => {
      const key = `${cueIdx}:${ti}`;
      if (this.firedTriggerKeys.has(key)) return;
      const idxHit = typeof tr.wordIndex === 'number' && tr.wordIndex === wordIndex;
      const matchToken = tr.match?.toLowerCase().replace(/[^a-z0-9]/g, '') ?? '';
      const textHit = Boolean(matchToken && (clean === matchToken || clean.includes(matchToken)));
      if (idxHit || textHit) {
        this.firedTriggerKeys.add(key);
        this.emit('onTrigger', tr, cue, cueIdx);
      }
    });
  }

  /**
   * Automatically attaches word-synced visual motion to any cue that didn't
   * specify explicit wordTriggers, ensuring every one of the 19 topic presets
   * reacts live as its narration speaks.
   */
  private deriveAutoTriggers(cue: ConceptCue): ConceptWordTrigger[] {
    if (cue.action === 'swap' && cue.targets && cue.targets.length >= 2) {
      return [
        {
          match: 'swap',
          action: 'swap',
          targets: [cue.targets[0], cue.targets[1]],
        },
      ];
    }
    if (cue.action === 'compare' && cue.targets && cue.targets.length >= 2) {
      return [
        { match: 'compare', action: 'compare', targets: [cue.targets[0], cue.targets[1]], color: 'amber' },
        { match: 'with', action: 'compare', targets: [cue.targets[0], cue.targets[1]], color: 'amber' },
      ];
    }
    if (cue.action === 'highlight' && cue.target !== undefined) {
      return [
        { match: 'index', action: 'pulse', target: cue.target, color: cue.color ?? 'amber' },
      ];
    }
    if (cue.action === 'showFinal') {
      return [
        {
          match: 'return',
          action: 'showFinal',
          target: cue.target,
          targets: cue.targets,
          color: 'green',
        },
      ];
    }
    return [];
  }

  private speakCue(cue: ConceptCue, autoAdvance: boolean): void {
    this.stopSpeech();
    const text = this.getNarrationText(cue);
    if (!text) {
      if (autoAdvance) this.advanceToNextCueFromVoice();
      return;
    }

    const words = text.split(/\s+/).filter(Boolean);
    const estMs = Math.max(2400, Math.round((text.length * 52) / this.speed));
    const cueIdx = this.activeCueIndex;
    this.firedTriggerKeys.clear();
    let sawBoundary = false;

    const handleWord = (word: string, wordIndex: number) => {
      this.dispatchWordAndTriggers(word, wordIndex, cue, cueIdx);
    };

    const stepMs = Math.max(150, Math.floor((estMs * 0.9) / Math.max(words.length, 1)));
    let wIdx = 0;

    this.wordFallbackTimer = setInterval(() => {
      if (sawBoundary || wIdx >= words.length) {
        if (this.wordFallbackTimer !== null) {
          clearInterval(this.wordFallbackTimer);
          this.wordFallbackTimer = null;
        }
        return;
      }
      handleWord(words[wIdx], wIdx);
      wIdx++;
    }, stepMs);

    this.speech?.speak(
      text,
      () => {
        if (this.wordFallbackTimer !== null) {
          clearInterval(this.wordFallbackTimer);
          this.wordFallbackTimer = null;
        }
        if (autoAdvance && this.playing && !this.muted) {
          this.advanceToNextCueFromVoice();
        }
      },
      (word, wordIndex) => {
        sawBoundary = true;
        handleWord(word, wordIndex);
      },
    );
  }
}
