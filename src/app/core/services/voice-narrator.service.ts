import { Injectable, signal } from '@angular/core';

export type NarrationLang = 'en' | 'hinglish';

const LANG_KEY = 'dsa-voice-lang';
const ENABLED_KEY = 'dsa-voice-enabled';
const SPEED_KEY = 'dsa-voice-speed';

/**
 * Client-side Indian-accent voice narrator powered by Web Speech API.
 * Strictly auto-selects 1st-language Indian English (en-IN) / Hindi (hi-IN)
 * voices with zero foreign-accent auto-fallback and no voice dropdown needed.
 */
@Injectable({ providedIn: 'root' })
export class VoiceNarratorService {
  readonly lang = signal<NarrationLang>(this.loadLang());
  readonly voiceOn = signal<boolean>(this.loadEnabled());
  readonly speed = signal<number>(this.loadSpeed());
  readonly isSpeaking = signal<boolean>(false);
  readonly statusText = signal<string>('Ready · Indian accent auto-selected');
  readonly hasIndianVoice = signal<boolean>(false);

  private readonly synth: SpeechSynthesis | null =
    typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  private voices: SpeechSynthesisVoice[] = [];
  private token = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;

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

  setLang(next: NarrationLang): void {
    this.lang.set(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage errors
    }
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
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch {
        // ignore cancel errors
      }
    }
    this.isSpeaking.set(false);
  }

  speak(text: string, onDone?: () => void): void {
    this.stop();
    const currentToken = this.token;
    const rate = this.speed();

    if (!this.voiceOn() || !this.synth) {
      this.statusText.set(
        this.voiceOn() ? 'Reading mode (speech unavailable)' : 'Voice muted — reading mode',
      );
      const readMs = Math.max(2200, Math.round((text.length * 40) / rate));
      this.timer = setTimeout(() => {
        if (currentToken === this.token && onDone) onDone();
      }, readMs);
      return;
    }

    // Refresh lazily in case browser populated voices asynchronously
    if (!this.voices.length) {
      this.refreshVoices();
    }

    const chosen = this.pickBestIndianVoice(this.lang());
    if (!chosen) {
      // Never auto-fallback to foreign US/UK accents — stay in timed caption mode
      this.statusText.set('No Indian accent voice on device — timed captions mode');
      const readMs = Math.max(2400, Math.round((text.length * 42) / rate));
      this.timer = setTimeout(() => {
        if (currentToken === this.token && onDone) onDone();
      }, readMs);
      return;
    }

    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.voice = chosen;
      utter.lang = chosen.lang || (this.lang() === 'hinglish' ? 'hi-IN' : 'en-IN');
      utter.rate = rate;
      utter.pitch = 1.0;

      utter.onstart = () => {
        if (currentToken !== this.token) return;
        this.isSpeaking.set(true);
        const label = this.lang() === 'hinglish' ? 'Hinglish · IN' : 'English · IN';
        this.statusText.set(`Speaking (${label}, ${rate}x)`);
      };

      utter.onend = () => {
        if (currentToken !== this.token) return;
        this.isSpeaking.set(false);
        this.statusText.set('Ready');
        if (onDone) {
          this.timer = setTimeout(() => {
            if (currentToken === this.token) onDone();
          }, 520);
        }
      };

      utter.onerror = () => {
        if (currentToken !== this.token) return;
        this.isSpeaking.set(false);
        this.statusText.set('Voice blocked — timed captions mode');
        if (onDone) {
          this.timer = setTimeout(() => {
            if (currentToken === this.token) onDone();
          }, 2400);
        }
      };

      this.synth.speak(utter);
    } catch {
      this.isSpeaking.set(false);
      if (onDone) {
        this.timer = setTimeout(() => {
          if (currentToken === this.token) onDone();
        }, 2400);
      }
    }
  }

  private refreshVoices(): void {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
    const indian = this.voices.filter((v) => this.isIndianEnglish(v) || this.isHindi(v));
    this.hasIndianVoice.set(indian.length > 0);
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
    const chosen = this.pickBestIndianVoice(this.lang());
    if (chosen) {
      const mode = this.lang() === 'hinglish' ? 'Hinglish' : 'English';
      this.statusText.set(`Auto ${mode} (IN) ready`);
    } else if (this.voices.length > 0) {
      this.statusText.set('No Indian accent voice on device — timed captions mode');
    } else {
      this.statusText.set('Ready · Indian accent auto-selected');
    }
  }

  private isIndianEnglish(v: SpeechSynthesisVoice): boolean {
    return (
      /en[-_]IN/i.test(v.lang) ||
      (/India|Heera|Ravi|Neerja|Prabhat|Veena|Rishi|Kiran|Sangeeta|Aarav/i.test(v.name) &&
        !/hi[-_]IN/i.test(v.lang))
    );
  }

  private isHindi(v: SpeechSynthesisVoice): boolean {
    return (
      /hi[-_]IN/i.test(v.lang) ||
      /Hindi|हिन्दी|Lekha|Swara|Madhur|Kalpana|Hemant/i.test(v.name)
    );
  }

  private pickBestIndianVoice(lang: NarrationLang): SpeechSynthesisVoice | null {
    const candidates = this.voices.filter((v) => this.isIndianEnglish(v) || this.isHindi(v));
    if (!candidates.length) return null;

    const score = (v: SpeechSynthesisVoice): number => {
      let s = 0;
      const isEnIn = this.isIndianEnglish(v);
      const isHiIn = this.isHindi(v);
      // Auto-pick best 1st-language Indian voice for both English & Hinglish
      if (lang === 'en') {
        s += isEnIn ? 120 : 50;
      } else {
        // For Roman-script Hinglish, en-IN reads mixed English terms cleanly; hi-IN is close 2nd
        s += isEnIn ? 110 : isHiIn ? 95 : 0;
      }
      if (/Natural|Neural|Online/i.test(v.name)) s += 30;
      if (/Google/i.test(v.name)) s += 18;
      if (/Neerja|Prabhat|Heera|Ravi|Swara|Madhur|Lekha/i.test(v.name)) s += 12;
      return s;
    };

    return [...candidates].sort((a, b) => score(b) - score(a))[0] ?? null;
  }

  private loadLang(): NarrationLang {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' || saved === 'hinglish' ? saved : 'hinglish';
    } catch {
      return 'hinglish';
    }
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
      return [0.75, 1, 1.2, 1.45].includes(saved) ? saved : 1;
    } catch {
      return 1;
    }
  }
}
