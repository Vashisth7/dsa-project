import {
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { VoiceNarratorService } from '../../../core/services/voice-narrator.service';

export interface LabPredictOption {
  label: string;
  correct: boolean;
  feedback: string;
}

export interface LabPrediction {
  question: string;
  options: LabPredictOption[];
}

export interface LabBankView {
  kind: 'bank';
  alice: number;
  bob: number;
  transferAmount?: number;
  status: 'idle' | 'pending' | 'crash' | 'rollback' | 'commit';
  statusBadge: string;
  showInvariantWarning?: boolean;
  lockActive?: boolean;
}

export interface LabOopView {
  kind: 'oop';
  pillar: 'Encapsulation' | 'Abstraction' | 'Inheritance' | 'Polymorphism';
  className: string;
  balance: number;
  attemptText?: string;
  attemptState: 'none' | 'rejected' | 'allowed' | 'inherited' | 'dispatched';
  attemptNote?: string;
  extraField?: string;
}

export interface LabStep {
  badge: string;
  sentence: string;
  narration: string;
  activeLine: number;
  view: LabBankView | LabOopView;
  prediction?: LabPrediction;
}

export interface InteractiveLabConfig {
  id: string;
  kicker: string;
  title: string;
  codeLabel: string;
  codeLines: string[];
  allowVoice: boolean;
  steps: LabStep[];
}

@Component({
  selector: 'dsa-interactive-lab',
  standalone: true,
  styleUrl: './interactive-lab.component.css',
  template: `
    <div class="ilab-shell" role="region" [attr.aria-label]="config().title">
      <!-- Consistent Unified Controls Bar (Play / Back / Next / Speed / Voice) -->
      <div class="ilab-toolbar">
        <div class="ilab-title-wrap">
          <span class="ilab-kicker">{{ config().kicker }}</span>
          <h4 class="ilab-title">{{ config().title }}</h4>
        </div>

        <div class="ilab-controls">
          <button
            type="button"
            class="ilab-btn primary"
            [class.running]="isPlaying()"
            (click)="togglePlay()"
          >
            {{ isPlaying() ? '⏸ Pause' : '▶ Play' }}
          </button>
          <button
            type="button"
            class="ilab-btn"
            (click)="prev()"
            [disabled]="stepIndex() <= 0"
          >
            Back
          </button>
          <button
            type="button"
            class="ilab-btn"
            (click)="next()"
            [disabled]="stepIndex() >= config().steps.length - 1"
          >
            Next
          </button>

          <div class="ilab-speeds" role="group" aria-label="Playback speed">
            @for (s of speeds; track s) {
              <button
                type="button"
                class="ilab-speed-btn"
                [class.active]="speed() === s"
                (click)="setSpeed(s)"
              >
                {{ s }}x
              </button>
            }
          </div>

          @if (config().allowVoice) {
            <button
              type="button"
              class="ilab-btn voice"
              [class.on]="narrator.voiceOn()"
              (click)="toggleVoice()"
              [attr.aria-label]="narrator.voiceOn() ? 'Mute voice' : 'Unmute voice'"
            >
              {{ narrator.voiceOn() ? '🔊 Voice' : '🔇 Muted' }}
            </button>
          }
          <span class="ilab-counter">{{ stepIndex() + 1 }} / {{ config().steps.length }}</span>
        </div>
      </div>

      <!-- Focused Workspace: Picture FIRST (left on desktop, top on phone) + Synced Code -->
      <div class="ilab-grid">
        <!-- LIVE PICTURE PANEL -->
        <div class="ilab-visual-panel">
          @if (currentStep().view.kind === 'bank') {
            @let bv = $any(currentStep().view);
            <div class="bank-scene" [attr.data-status]="bv.status">
              <div class="bank-status-row">
                <span class="bank-badge" [attr.data-status]="bv.status">{{ bv.statusBadge }}</span>
                @if (bv.lockActive) {
                  <span class="bank-lock-chip">🔒 Rows locked</span>
                }
              </div>

              <div class="bank-accounts">
                <div class="bank-card" [class.highlight]="bv.status === 'pending' || bv.status === 'commit'" [class.error]="bv.status === 'crash'">
                  <span class="bank-owner">Alice</span>
                  <strong class="bank-bal">₹{{ bv.alice }}</strong>
                  <small class="bank-sub">Sender Account</small>
                </div>

                <div class="bank-transfer-lane" aria-hidden="true">
                  @if (bv.status === 'pending') {
                    <span class="transfer-pill moving">−₹{{ bv.transferAmount ?? 300 }} →</span>
                  } @else if (bv.status === 'crash') {
                    <span class="transfer-pill crash">💥 CRASH!</span>
                  } @else if (bv.status === 'rollback') {
                    <span class="transfer-pill rollback">↺ +₹{{ bv.transferAmount ?? 300 }}</span>
                  } @else if (bv.status === 'commit') {
                    <span class="transfer-pill ok">✓ ₹{{ bv.transferAmount ?? 300 }}</span>
                  } @else {
                    <span class="transfer-pill idle">₹{{ bv.transferAmount ?? 300 }}</span>
                  }
                </div>

                <div class="bank-card" [class.highlight]="bv.status === 'commit'" [class.error]="bv.status === 'crash'">
                  <span class="bank-owner">Bob</span>
                  <strong class="bank-bal">₹{{ bv.bob }}</strong>
                  <small class="bank-sub">Receiver Account</small>
                </div>
              </div>

              <div class="bank-invariant" [class.broken]="bv.showInvariantWarning">
                <span>Total Bank Balance:</span>
                <strong>₹{{ bv.alice + bv.bob }}</strong>
                <small>
                  {{ bv.showInvariantWarning ? '⚠ ₹300 missing until rollback!' : 'Expected: ₹1500 ✓' }}
                </small>
              </div>
            </div>
          } @else {
            @let ov = $any(currentStep().view);
            <div class="oop-scene" [attr.data-state]="ov.attemptState">
              <div class="oop-top-row">
                <span class="oop-pillar-chip">{{ ov.pillar }}</span>
                <span class="oop-class-tag">{{ ov.className }}</span>
              </div>

              <div class="oop-vault" [class.rejected]="ov.attemptState === 'rejected'" [class.allowed]="ov.attemptState === 'allowed' || ov.attemptState === 'dispatched'">
                <div class="oop-vault-lock">
                  <span>{{ ov.attemptState === 'rejected' ? '⛔' : '🔒' }}</span>
                  <small>private field</small>
                </div>
                <strong class="oop-bal">balance = ₹{{ ov.balance }}</strong>
                @if (ov.extraField) {
                  <span class="oop-extra">{{ ov.extraField }}</span>
                }
              </div>

              @if (ov.attemptText) {
                <div class="oop-attempt" [attr.data-state]="ov.attemptState">
                  <code>{{ ov.attemptText }}</code>
                  <span>{{ ov.attemptNote }}</span>
                </div>
              }
            </div>
          }

          <!-- ONE Short Focused Sentence Directly Under the Picture -->
          <p class="ilab-sentence" aria-live="polite">
            <span class="ilab-step-pill">{{ currentStep().badge }}</span>
            {{ currentStep().sentence }}
          </p>

          <!-- Optional "What happens next?" Student Prediction Gate -->
          @if (currentStep().prediction; as pred) {
            <div class="ilab-predict">
              <span class="ilab-predict-kicker">PREDICT — WHAT HAPPENS NEXT?</span>
              <p class="ilab-predict-q">{{ pred.question }}</p>
              <div class="ilab-predict-opts">
                @for (opt of pred.options; track opt.label; let oi = $index) {
                  <button
                    type="button"
                    class="ilab-opt"
                    [class.picked]="pickedOption() === oi"
                    [class.correct]="pickedOption() === oi && opt.correct"
                    [class.wrong]="pickedOption() === oi && !opt.correct"
                    (click)="pickPrediction(oi)"
                  >
                    {{ opt.label }}
                  </button>
                }
              </div>
              @if (pickedOption() !== null) {
                @let chosen = pred.options[pickedOption()!];
                <p class="ilab-feedback" [class.ok]="chosen.correct" [class.no]="!chosen.correct">
                  {{ chosen.correct ? '✓ Correct! ' : 'Not quite — ' }}{{ chosen.feedback }}
                </p>
              }
            </div>
          }
        </div>

        <!-- SYNCED CODE PANEL (Right on desktop, stacked BELOW picture on phone) -->
        <div class="ilab-code-panel">
          <div class="ilab-code-bar">
            <span>{{ config().codeLabel }}</span>
            <span class="ilab-line-tag">Line {{ currentStep().activeLine + 1 }}</span>
          </div>
          <div class="ilab-code-lines">
            @for (line of config().codeLines; track $index; let li = $index) {
              <div
                class="ilab-code-line"
                [class.active]="currentStep().activeLine === li"
                [class.dim]="currentStep().activeLine !== li"
              >
                <span class="ilab-ln">{{ li + 1 }}</span>
                <span class="ilab-code-txt">{{ line }}</span>
                @if (currentStep().activeLine === li) {
                  <span class="ilab-now-badge">◀ Now</span>
                }
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Step Dots Timeline -->
      <div class="ilab-step-dots" role="tablist" aria-label="Lab steps">
        @for (st of config().steps; track $index; let si = $index) {
          <button
            type="button"
            role="tab"
            class="ilab-dot"
            [class.active]="stepIndex() === si"
            [class.done]="stepIndex() > si"
            [attr.aria-selected]="stepIndex() === si"
            (click)="jumpTo(si)"
          >
            {{ si + 1 }}. {{ st.badge }}
          </button>
        }
      </div>
    </div>
  `,
})
export class InteractiveLabComponent implements OnDestroy {
  readonly config = input.required<InteractiveLabConfig>();

  protected readonly narrator = inject(VoiceNarratorService);
  protected readonly speeds = [0.75, 1, 1.25];

  protected readonly stepIndex = signal<number>(0);
  protected readonly isPlaying = signal<boolean>(false);
  protected readonly localSpeed = signal<number>(1);
  protected readonly pickedMap = signal<Record<number, number>>({});

  private timer: ReturnType<typeof setTimeout> | null = null;
  private runToken = 0;

  protected readonly speed = computed(() =>
    this.config().allowVoice ? this.narrator.speed() : this.localSpeed(),
  );

  protected readonly currentStep = computed(
    () => this.config().steps[this.stepIndex()] ?? this.config().steps[0],
  );

  protected readonly pickedOption = computed<number | null>(() => {
    const val = this.pickedMap()[this.stepIndex()];
    return val === undefined ? null : val;
  });

  constructor() {
    effect(() => {
      this.config();
      untracked(() => {
        this.stopAll();
        this.stepIndex.set(0);
        this.pickedMap.set({});
      });
    });
  }

  ngOnDestroy(): void {
    this.stopAll();
  }

  protected setSpeed(rate: number): void {
    this.localSpeed.set(rate);
    if (this.config().allowVoice) {
      this.narrator.setSpeed(rate);
    }
  }

  protected toggleVoice(): void {
    if (!this.config().allowVoice) return;
    this.narrator.toggleVoice();
  }

  protected pickPrediction(optionIdx: number): void {
    this.pickedMap.update((prev) => ({ ...prev, [this.stepIndex()]: optionIdx }));
  }

  protected togglePlay(): void {
    if (this.isPlaying()) {
      this.stopAll();
      return;
    }
    if (this.stepIndex() >= this.config().steps.length - 1) {
      this.stepIndex.set(0);
    }
    const token = ++this.runToken;
    this.isPlaying.set(true);
    this.runStep(token, this.stepIndex());
  }

  protected prev(): void {
    this.stopAll();
    this.stepIndex.update((i) => Math.max(0, i - 1));
    this.speakCurrent();
  }

  protected next(): void {
    this.stopAll();
    this.stepIndex.update((i) => Math.min(this.config().steps.length - 1, i + 1));
    this.speakCurrent();
  }

  protected jumpTo(idx: number): void {
    this.stopAll();
    const token = ++this.runToken;
    this.isPlaying.set(true);
    this.runStep(token, Math.max(0, Math.min(this.config().steps.length - 1, idx)));
  }

  private runStep(token: number, idx: number): void {
    if (token !== this.runToken || !this.isPlaying()) return;
    const all = this.config().steps;
    if (idx >= all.length) {
      this.isPlaying.set(false);
      return;
    }
    this.stepIndex.set(idx);
    const step = all[idx];

    // Pause cleanly at unanswered prediction checkpoints so students can predict!
    const needsPrediction = Boolean(step.prediction && this.pickedMap()[idx] === undefined);

    if (this.config().allowVoice && this.narrator.voiceOn()) {
      this.narrator.speak(step.narration, () => {
        if (token !== this.runToken || !this.isPlaying()) return;
        if (needsPrediction) {
          this.isPlaying.set(false);
          return;
        }
        this.timer = setTimeout(() => {
          if (token !== this.runToken || !this.isPlaying()) return;
          this.runStep(token, idx + 1);
        }, 420);
      });
    } else {
      if (needsPrediction) {
        this.isPlaying.set(false);
        return;
      }
      const delayMs = Math.round(2800 / Math.max(0.75, this.speed()));
      this.timer = setTimeout(() => {
        if (token !== this.runToken || !this.isPlaying()) return;
        this.runStep(token, idx + 1);
      }, delayMs);
    }
  }

  private speakCurrent(): void {
    if (!this.config().allowVoice || !this.narrator.voiceOn()) return;
    this.narrator.speak(this.currentStep().narration);
  }

  private stopAll(): void {
    this.runToken++;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.config().allowVoice) {
      this.narrator.stop();
    }
    this.isPlaying.set(false);
  }
}
