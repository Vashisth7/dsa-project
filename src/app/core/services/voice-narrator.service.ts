import { Injectable, signal } from '@angular/core';

export type NarrationLang = 'en' | 'hinglish';

const ENABLED_KEY = 'dsa-voice-enabled';
const SPEED_KEY = 'dsa-voice-speed';

/**
 * Fast, continuous English female voice narrator powered by Web Speech API.
 * Hardened against Chromium/Edge speech hangs & stalls:
 * - Holds a strong reference to the active SpeechSynthesisUtterance (prevents GC killing onend).
 * - Delays speak() by 60ms ONLY when cancel() interrupted active speech (avoids cancel→speak race).
 * - Runs a single-settle guard so onend/onerror/watchdog never double-fire callbacks.
 * - Includes a stall watchdog so auto-advancing UIs never freeze if Chromium drops onend.
 * - Uses gentle pause/resume keepalive only on long utterances (>130 chars).
 */
@Injectable({ providedIn: 'root' })
export class VoiceNarratorService {
  readonly lang = signal<NarrationLang>('en');
  readonly voiceOn = signal<boolean>(this.loadEnabled());
  readonly speed = signal<number>(this.loadSpeed());
  readonly isSpeaking = signal<boolean>(false);
  readonly statusText = signal<string>('Ready · Female English voice');
  readonly hasIndianVoice = signal<boolean>(false);

  private readonly synth: SpeechSynthesis | null =
    typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  private voices: SpeechSynthesisVoice[] = [];
  private cachedVoice: SpeechSynthesisVoice | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private token = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private startTimer: ReturnType<typeof setTimeout> | null = null;
  private watchdogTimer: ReturnType<typeof setTimeout> | null = null;
  private keepAliveTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    if (this.synth) {
      this.refreshVoices();
      if ('onvoiceschanged' in this.synth) {
        this.synth.onvoiceschanged = () => this.refreshVoices();
      }
    } else {
      this.statusText.set('Timed captions active (speech unavailable)');
    }
  }

  setLang(_next: NarrationLang): void {
    this.lang.set('en');
    this.updateReadyStatus();
  }

  toggleVoice(): void {
    const next = !this.voiceOn();
    this.voiceOn.set(next);
    try {
      localStorage.setItem(ENABLED_KEY, String(next));
    } catch {
      // ignore storage errors
    }
    if (!next) {
      this.stop();
      this.statusText.set('Voice muted — timed captions active');
    } else {
      this.updateReadyStatus();
    }
  }

  setSpeed(next: number): void {
    this.speed.set(next);
    try {
      localStorage.setItem(SPEED_KEY, String(next));
    } catch {
      // ignore storage errors
    }
  }

  stop(): void {
    this.token++;
    this.clearTimers();
    this.activeUtterance = null;
    if (this.synth && (this.synth.speaking || this.synth.pending)) {
      try {
        this.synth.cancel();
      } catch {
        // ignore cancel errors
      }
    }
    this.isSpeaking.set(false);
  }

  speak(
    text: string,
    onDone?: () => void,
    onWord?: (word: string, wordIndex: number) => void,
  ): void {
    const wasBusy = Boolean(this.synth && (this.synth.speaking || this.synth.pending));
    this.stop();
    const currentToken = this.token;
    const rate = this.speed();
    const cleanText = text.replace(/\s+/g, ' ').trim();
    if (!cleanText) {
      onDone?.();
      return;
    }

    if (!this.voiceOn() || !this.synth) {
      this.statusText.set(
        this.voiceOn() ? 'Reading mode (speech unavailable)' : 'Voice muted — reading mode',
      );
      const readMs = Math.max(2200, Math.round((cleanText.length * 46) / rate));
      this.timer = setTimeout(() => {
        if (currentToken === this.token && onDone) onDone();
      }, readMs);
      return;
    }

    if (!this.voices.length) {
      this.refreshVoices();
    }

    const chosen = this.cachedVoice ?? this.pickBestFemaleEnglishVoice();
    this.cachedVoice = chosen;
    if (!chosen) {
      this.statusText.set('No female English voice on device — timed captions mode');
      const readMs = Math.max(2400, Math.round((cleanText.length * 46) / rate));
      this.timer = setTimeout(() => {
        if (currentToken === this.token && onDone) onDone();
      }, readMs);
      return;
    }

    const beginUtterance = () => {
      if (currentToken !== this.token || !this.synth) return;

      const shortName = this.shortVoiceName(chosen);
      const words = cleanText.split(/\s+/).filter(Boolean);
      const estMs = Math.max(2400, Math.round((cleanText.length * 64) / Math.max(0.75, rate)));
      let settled = false;

      const settle = (ok: boolean, errorCode?: string) => {
        if (settled || currentToken !== this.token) return;
        settled = true;
        this.clearTimers();
        this.activeUtterance = null;
        this.isSpeaking.set(false);

        if (ok) {
          this.statusText.set(`Voice ready · ${shortName}`);
          if (onDone) {
            this.timer = setTimeout(() => {
              if (currentToken === this.token) onDone();
            }, 260);
          }
          return;
        }

        // Ignore expected cancellations without flashing an error or ghost callback.
        if (errorCode === 'canceled' || errorCode === 'interrupted') {
          this.updateReadyStatus();
          return;
        }

        this.statusText.set('Voice skipped — continuing captions');
        if (onDone) {
          this.timer = setTimeout(() => {
            if (currentToken === this.token) onDone();
          }, 1200);
        }
      };

      this.isSpeaking.set(true);
      this.statusText.set(`Speaking (${shortName}, ${rate}x)`);

      try {
        // Recover if Chromium was ever left in a stuck paused state.
        if (this.synth.paused) {
          try {
            this.synth.resume();
          } catch {
            // ignore
          }
        }

        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.voice = chosen;
        utter.lang = chosen.lang || 'en-US';
        utter.rate = rate;
        utter.pitch = 1.03;
        this.activeUtterance = utter;

        if (onWord) {
          utter.onboundary = (ev) => {
            if (settled || currentToken !== this.token) return;
            if (ev.name && ev.name !== 'word') return;
            const charIdx = Math.max(0, Math.min(cleanText.length, ev.charIndex || 0));
            const prefix = cleanText.slice(0, charIdx).trim();
            const idx = Math.min(words.length - 1, prefix ? prefix.split(/\s+/).length : 0);
            onWord(words[idx] ?? '', idx);
          };
        }

        utter.onend = () => settle(true);
        utter.onerror = (ev) => settle(false, ev?.error);

        // Stall watchdog: if Chromium silently drops onend or stops speaking, never hang forever.
        const maxWaitMs = Math.max(9000, Math.round(estMs * 2.1) + 4000);
        this.watchdogTimer = setTimeout(() => {
          if (settled || currentToken !== this.token || !this.synth) return;
          if (!this.synth.speaking && !this.synth.pending) {
            settle(true);
          } else {
            // Hard recovery if speaking flag itself froze past generous deadline.
            try {
              this.synth.cancel();
            } catch {
              // ignore
            }
            settle(true);
          }
        }, maxWaitMs);

        // Chrome/Edge >15s long-speech stall workaround: gentle keepalive ONLY on longer text.
        if (cleanText.length > 130) {
          this.keepAliveTimer = setInterval(() => {
            if (settled || currentToken !== this.token || !this.synth || !this.synth.speaking) {
              this.clearKeepAlive();
              return;
            }
            try {
              if (!this.synth.paused) {
                this.synth.pause();
                this.synth.resume();
              }
            } catch {
              // ignore
            }
          }, 12000);
        }

        this.synth.speak(utter);
      } catch {
        settle(false, 'synthesis-failed');
      }
    };

    // Wait 60ms ONLY if cancel() interrupted active speech to avoid Chromium's cancel→speak drop bug.
    if (wasBusy) {
      this.startTimer = setTimeout(beginUtterance, 60);
    } else {
      beginUtterance();
    }
  }

  private clearTimers(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.startTimer !== null) {
      clearTimeout(this.startTimer);
      this.startTimer = null;
    }
    if (this.watchdogTimer !== null) {
      clearTimeout(this.watchdogTimer);
      this.watchdogTimer = null;
    }
    this.clearKeepAlive();
  }

  private clearKeepAlive(): void {
    if (this.keepAliveTimer !== null) {
      clearInterval(this.keepAliveTimer);
      this.keepAliveTimer = null;
    }
  }

  private refreshVoices(): void {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
    this.cachedVoice = this.pickBestFemaleEnglishVoice();
    this.hasIndianVoice.set(Boolean(this.cachedVoice && /en[-_]IN/i.test(this.cachedVoice.lang)));
    this.updateReadyStatus();
  }

  private updateReadyStatus(): void {
    if (!this.voiceOn()) {
      this.statusText.set('Voice muted — timed captions active');
      return;
    }
    if (!this.synth) {
      this.statusText.set('Timed captions active (speech unavailable)');
      return;
    }
    if (this.cachedVoice) {
      this.statusText.set(`Voice ready · ${this.shortVoiceName(this.cachedVoice)}`);
    } else if (this.voices.length > 0) {
      this.statusText.set('No English voice on device — timed captions mode');
    } else {
      this.statusText.set('Ready · English voice auto-selected');
    }
  }

  private shortVoiceName(v: SpeechSynthesisVoice): string {
    return (
      v.name
        .replace(/^Microsoft\s+/i, '')
        .replace(/\s*(Desktop|Online|Natural|\(Natural\)).*$/i, '')
        .trim() || v.name
    );
  }

  private isEnglishVoice(v: SpeechSynthesisVoice): boolean {
    return /^en([-_]|$)/i.test(v.lang);
  }

  private isKnownMaleVoice(v: SpeechSynthesisVoice): boolean {
    return /\b(male|david|mark|george|ravi|prabhat|rishi|madhur|hemant|daniel|alex|guy|ryan|james|william|connor|eric|andrew|brian|christopher|steffan|roger|sam|liam|thomas|oliver|fred|aarav|aaron|arthur|gordon|richard)\b/i.test(
      v.name,
    );
  }

  private isKnownFemaleVoice(v: SpeechSynthesisVoice): boolean {
    return /\b(female|neerja|heera|veena|kiran|sangeeta|swara|lekha|kalpana|zira|aria|jenny|emma|ava|sonia|libby|natasha|clara|hazel|susan|samantha|karen|moira|tessa|victoria|kate|serena|martha|michelle|ana|sarah|emily|ashley|cora|elizabeth|molly|mia|catherine|allison|google\s+uk\s+english\s+female|google\s+us\s+english)\b/i.test(
      v.name,
    );
  }

  private pickBestFemaleEnglishVoice(): SpeechSynthesisVoice | null {
    const score = (v: SpeechSynthesisVoice): number => {
      let s = 0;
      if (/en[-_]IN/i.test(v.lang)) s += 120;
      else if (/en[-_]US/i.test(v.lang)) s += 80;
      else if (/en[-_]GB/i.test(v.lang)) s += 75;
      else s += 60;

      if (/Natural|Neural|Online/i.test(v.name)) s += 40;
      if (/Google/i.test(v.name)) s += 20;
      if (/Neerja|Aria|Jenny|Emma|Ava|Sonia|Heera|Zira/i.test(v.name)) s += 15;
      return s;
    };

    const allEnglish = this.voices.filter((v) => this.isEnglishVoice(v));
    const nonMaleEnglish = allEnglish.filter((v) => !this.isKnownMaleVoice(v));
    const femaleOnly = nonMaleEnglish.filter((v) => this.isKnownFemaleVoice(v));

    // Prefer known female English voices first, then neutral/unknown English,
    // and only fall back to any English voice so speech never silently fails.
    const pool = femaleOnly.length
      ? femaleOnly
      : nonMaleEnglish.length
        ? nonMaleEnglish
        : allEnglish;
    return [...pool].sort((a, b) => score(b) - score(a))[0] ?? null;
  }

  private loadEnabled(): boolean {
    try {
      const saved = localStorage.getItem(ENABLED_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  }

  private loadSpeed(): number {
    try {
      const saved = Number(localStorage.getItem(SPEED_KEY));
      return [0.75, 1, 1.25].includes(saved) ? saved : 1;
    } catch {
      return 1;
    }
  }
}
