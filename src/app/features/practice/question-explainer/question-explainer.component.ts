import { Component, OnDestroy, computed, effect, inject, input, output, signal } from '@angular/core';
import { PracticeLanguage, PracticeQuestion, PracticeTopicGroup } from '../../../data/practice-questions/types';
import { getTopicConcept } from '../../../data/topic-concepts';
import { NarrationLang, VoiceNarratorService } from '../../../core/services/voice-narrator.service';
import { TopicConceptVisualComponent } from '../topic-concept-visual/topic-concept-visual.component';

interface QuestionStep {
  label: string;
  formula: string;
  voiceEn: string;
  voiceHinglish: string;
  activeIndex: number | null;
  secondaryIndex: number | null;
  dimmedIndices: number[];
  isFound: boolean;
  codeHint: 'setup' | 'loop' | 'check' | 'done';
}

interface ParsedSample {
  mode: 'array' | 'string' | 'topic';
  items: string[];
  target: number | null;
}

@Component({
  selector: 'dsa-question-explainer',
  standalone: true,
  imports: [TopicConceptVisualComponent],
  styleUrl: './question-explainer.component.css',
  template: `
    <div class="qe-wrap">
      <!-- Global Voice Bar: NO dropdown — only English (IN) & Hinglish (IN) 1st-language auto voice -->
      <div class="qe-voice-bar">
        <div class="qe-eq" [class.paused]="!narrator.isSpeaking()" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>

        <div class="qe-caption">
          <div class="qe-caption-top">
            <strong>{{ captionTitle() }}</strong>
            <span>{{ narrator.statusText() }}</span>
          </div>
          <p>{{ captionText() }}</p>
        </div>

        <div class="qe-voice-controls">
          <button type="button" class="qe-chip-btn" (click)="narrator.toggleVoice()">
            <span class="qe-dot" [class.on]="narrator.voiceOn()"></span>
            {{ narrator.voiceOn() ? 'Voice On' : 'Muted' }}
          </button>

          <div class="qe-seg" role="group" aria-label="Narration language">
            <button type="button" [class.active]="narrator.lang() === 'en'" (click)="switchLang('en')">
              EN
            </button>
            <button type="button" [class.active]="narrator.lang() === 'hinglish'" (click)="switchLang('hinglish')">
              Hinglish
            </button>
          </div>

          <div class="qe-seg" role="group" aria-label="Voice speed">
            @for (s of speeds; track s) {
              <button type="button" [class.active]="narrator.speed() === s" (click)="narrator.setSpeed(s)">
                {{ s }}x
              </button>
            }
          </div>
        </div>
      </div>

      <!-- QUESTION VISUAL ANIMATION + VOICE + CODE SYNC (Topic concept stays ONLY at the top of the topic!) -->
      <div class="qe-question-wrap">
        <div class="qe-transport-bar">
          <div class="qe-transport-left">
            <button type="button" class="qe-btn-ghost" (click)="prev()" [disabled]="stepIndex() === 0">
              ← Prev
            </button>
            <button type="button" class="qe-btn-primary" (click)="togglePlay()">
              {{ isPlaying() ? '⏸ Pause' : stepIndex() === steps().length - 1 ? '↺ Replay' : '▶ Play Question' }}
            </button>
            <button type="button" class="qe-btn-ghost" (click)="next()" [disabled]="stepIndex() === steps().length - 1">
              Next →
            </button>
          </div>
          <span class="qe-step-badge">STEP {{ stepIndex() + 1 }} / {{ steps().length }}</span>

          <div class="qe-timeline" role="tablist" aria-label="Walkthrough steps">
            @for (s of steps(); track $index) {
              <button
                type="button"
                [class.active]="stepIndex() === $index"
                [class.reached]="$index < stepIndex()"
                [attr.aria-label]="'Step ' + ($index + 1) + ': ' + s.label"
                (click)="jumpTo($index)"
              ></button>
            }
          </div>
        </div>

        <div class="qe-studio-grid">
          <!-- LEFT: Question Visual Animation -->
          <div class="qe-panel qe-panel-pad">
            <div class="qe-panel-head">
              <h5>Question Visual Animation</h5>
              <div class="qe-legend">
                <span><i style="background: var(--accent)"></i>Active</span>
                <span><i style="background: #10b981"></i>Result</span>
              </div>
            </div>

            <div class="qe-stage-box">
              @if (parsed().mode === 'array' || parsed().mode === 'string') {
                <div class="qe-tiles">
                  @for (item of parsed().items; track $index) {
                    <div class="qe-tile-col">
                      @if (currentStep().activeIndex === $index) {
                        <span class="qe-ptr">{{ pointerLabel($index, 'primary') }}</span>
                      } @else if (currentStep().secondaryIndex === $index) {
                        <span class="qe-ptr">{{ pointerLabel($index, 'secondary') }}</span>
                      } @else {
                        <span class="qe-ptr-spacer"></span>
                      }
                      <div
                        class="qe-tile"
                        [class.active]="!currentStep().isFound && (currentStep().activeIndex === $index || currentStep().secondaryIndex === $index)"
                        [class.found]="currentStep().isFound && (currentStep().activeIndex === $index || currentStep().secondaryIndex === $index)"
                        [class.dim]="currentStep().dimmedIndices.includes($index)"
                      >
                        {{ item }}
                      </div>
                      <span class="qe-idx">{{ $index }}</span>
                    </div>
                  }
                </div>
              } @else {
                <dsa-topic-concept-visual [visualType]="concept().visualType" />
              }
            </div>

            <div class="qe-formula">{{ currentStep().formula }}</div>

            <div class="qe-io-grid">
              <div class="qe-io-card">
                <span>Sample Input</span>
                <code>{{ question().sampleInput }}</code>
              </div>
              <div class="qe-io-card out">
                <span>Expected Output</span>
                <code>{{ question().sampleOutput }}</code>
              </div>
            </div>

            <div class="qe-meta-row">
              <span class="qe-meta-pill"><strong>Time</strong>{{ question().timeComplexity }}</span>
              <span class="qe-meta-pill"><strong>Space</strong>{{ question().spaceComplexity }}</span>
            </div>
          </div>

          <!-- RIGHT: Synced Code + Execution Trace (Equal Height, Zero Blank Space) -->
          <div class="qe-panel">
            <div class="qe-code-bar">
              <div class="qe-code-tabs" role="tablist">
                @for (lang of langs; track lang.id) {
                  <button
                    type="button"
                    class="qe-code-tab"
                    [class.active]="activeLang() === lang.id"
                    (click)="langChange.emit(lang.id)"
                  >
                    {{ lang.label }}
                  </button>
                }
              </div>
              <button type="button" class="qe-copy-btn" (click)="copyClick.emit()">
                {{ copied() ? '✓ Copied' : 'Copy' }}
              </button>
            </div>

            <div class="qe-code-body">
              @for (line of codeLines(); track $index) {
                <div class="qe-code-line" [class.active]="isHighlightedLine($index)">
                  <span class="qe-ln">{{ $index + 1 }}</span>
                  <span>{{ line }}</span>
                </div>
              }
            </div>

            <div class="qe-trace">
              <span class="qe-trace-title">Execution Trace · Click to jump</span>
              <div class="qe-trace-list">
                @for (s of steps(); track $index) {
                  <button
                    type="button"
                    class="qe-trace-item"
                    [class.active]="stepIndex() === $index"
                    [class.done]="$index < stepIndex()"
                    (click)="jumpTo($index)"
                  >
                    <span class="qe-trace-dot">{{ $index < stepIndex() ? '✓' : stepIndex() === $index ? '▶' : $index + 1 }}</span>
                    <span>{{ s.label }}</span>
                  </button>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class QuestionExplainerComponent implements OnDestroy {
  readonly topic = input.required<PracticeTopicGroup>();
  readonly question = input.required<PracticeQuestion>();
  readonly activeLang = input.required<PracticeLanguage>();
  readonly copied = input<boolean>(false);

  readonly langChange = output<PracticeLanguage>();
  readonly copyClick = output<void>();

  protected readonly narrator = inject(VoiceNarratorService);
  protected readonly stepIndex = signal<number>(0);
  protected readonly isPlaying = signal<boolean>(false);

  protected readonly speeds = [0.75, 1, 1.2, 1.45];
  protected readonly langs: ReadonlyArray<{ id: PracticeLanguage; label: string }> = [
    { id: 'cpp', label: 'C++' },
    { id: 'java', label: 'Java' },
    { id: 'python', label: 'Python' },
  ];

  protected readonly concept = computed(() => getTopicConcept(this.topic().id));
  protected readonly parsed = computed<ParsedSample>(() => this.parseSampleInput(this.question().sampleInput));
  protected readonly steps = computed<QuestionStep[]>(() => this.buildSteps());
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()] ?? this.steps()[0]);
  protected readonly codeLines = computed(() => this.question().solutions[this.activeLang()].split('\n'));

  protected readonly captionTitle = computed(() =>
    `${this.question().title} · ${this.currentStep().label}`,
  );

  protected readonly captionText = computed(() =>
    this.narrator.lang() === 'hinglish'
      ? this.currentStep().voiceHinglish
      : this.currentStep().voiceEn,
  );

  private activeLineIndex = computed<number>(() => {
    const lines = this.codeLines();
    const hint = this.currentStep().codeHint;
    if (hint === 'setup') {
      const idx = lines.findIndex((l) => /def |static |vector<|int\[|class |Map<|unordered_map|while |for /.test(l));
      return idx >= 0 ? idx : 0;
    }
    if (hint === 'loop') {
      const idx = lines.findIndex((l) => /\b(for|while)\b/.test(l));
      return idx >= 0 ? idx : Math.min(2, lines.length - 1);
    }
    if (hint === 'check') {
      const idx = lines.findIndex((l) => /\bif\b|swap|mid|minVal|maxVal|put\(|append\(/.test(l));
      return idx >= 0 ? idx : Math.min(4, lines.length - 1);
    }
    const idx = lines.findIndex((l) => /\breturn\b|\bprint\b|cout|System\.out/.test(l));
    return idx >= 0 ? idx : lines.length - 1;
  });

  constructor() {
    effect(() => {
      // Reset to step 0 whenever question changes
      this.question();
      this.stopAll();
      this.stepIndex.set(0);
    });
  }

  ngOnDestroy(): void {
    this.stopAll();
  }

  protected isHighlightedLine(index: number): boolean {
    return index === this.activeLineIndex();
  }

  protected switchLang(lang: NarrationLang): void {
    this.narrator.setLang(lang);
    if (this.isPlaying()) {
      this.runCurrentStep();
    }
  }

  protected togglePlay(): void {
    if (this.isPlaying()) {
      this.stopAll();
      return;
    }
    if (this.stepIndex() === this.steps().length - 1) {
      this.stepIndex.set(0);
    }
    this.isPlaying.set(true);
    this.runCurrentStep();
  }

  protected prev(): void {
    this.stopAll();
    this.stepIndex.update((i) => Math.max(0, i - 1));
  }

  protected next(): void {
    this.stopAll();
    this.stepIndex.update((i) => Math.min(this.steps().length - 1, i + 1));
  }

  protected jumpTo(idx: number): void {
    const wasPlaying = this.isPlaying();
    this.stopAll();
    this.stepIndex.set(idx);
    if (wasPlaying) {
      this.isPlaying.set(true);
      this.runCurrentStep();
    }
  }

  protected pointerLabel(index: number, slot: 'primary' | 'secondary'): string {
    const t = this.topic().id;
    if (t === 'searching') return slot === 'primary' ? 'M' : 'H';
    if (t === 'two-pointers' || t === 'strings') return slot === 'primary' ? 'L' : 'R';
    return slot === 'primary' ? `i=${index}` : 'j';
  }

  private stopAll(): void {
    this.narrator.stop();
    this.isPlaying.set(false);
  }

  private runCurrentStep(): void {
    const step = this.currentStep();
    const text = this.narrator.lang() === 'hinglish' ? step.voiceHinglish : step.voiceEn;
    this.narrator.speak(text, () => {
      if (!this.isPlaying()) return;
      if (this.stepIndex() < this.steps().length - 1) {
        this.stepIndex.update((i) => i + 1);
        this.runCurrentStep();
      } else {
        this.isPlaying.set(false);
      }
    });
  }

  private parseSampleInput(raw: string): ParsedSample {
    const targetMatch = raw.match(/target\s*=\s*(-?\d+)/i);
    const target = targetMatch ? Number(targetMatch[1]) : null;

    const arrMatch = raw.match(/\[\s*(-?\d+(?:\s*,\s*-?\d+){1,10})\s*\]/);
    if (arrMatch) {
      const items = arrMatch[1].split(',').map((s) => s.trim());
      return { mode: 'array', items, target };
    }

    const strMatch = raw.match(/["']([^"']{2,10})["']/);
    if (strMatch) {
      return { mode: 'string', items: strMatch[1].split(''), target };
    }

    return { mode: 'topic', items: [], target };
  }

  private buildSteps(): QuestionStep[] {
    const q = this.question();
    const t = this.topic();
    const p = this.parsed();
    const n = p.items.length;

    // Specialized step-by-step animation for Binary Search style inputs
    if (t.id === 'searching' && p.mode === 'array' && p.target !== null && n >= 2) {
      const nums = p.items.map(Number);
      const steps: QuestionStep[] = [];
      let low = 0;
      let high = nums.length - 1;
      steps.push({
        label: `Understand goal & set range [0..${high}]`,
        formula: `Input: [${nums.join(', ')}] · target = ${p.target} · range [${low}..${high}]`,
        voiceEn: `Now let's solve ${q.title}. Set low to 0 and high to ${high} for target ${p.target}.`,
        voiceHinglish: `Ab question dekhte hain: ${q.title}. Target ${p.target} dhoondhne ke liye low ko 0 aur high ko ${high} par rakhte hain.`,
        activeIndex: low,
        secondaryIndex: high,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'setup',
      });

      let guard = 0;
      while (low <= high && guard < 6) {
        guard++;
        const mid = Math.floor((low + high) / 2);
        const val = nums[mid];
        const dimmed = nums.map((_, i) => i).filter((i) => i < low || i > high);
        if (val === p.target) {
          steps.push({
            label: `Match at mid = ${mid} (${val})`,
            formula: `nums[${mid}] (${val}) == target (${p.target}) → ${q.sampleOutput}`,
            voiceEn: `Found it! The middle value at index ${mid} equals ${p.target}. Output is ${q.sampleOutput}.`,
            voiceHinglish: `Mil gaya! Middle index ${mid} par value ${val} exact target ${p.target} se match ho gayi. Final output: ${q.sampleOutput}.`,
            activeIndex: mid,
            secondaryIndex: null,
            dimmedIndices: dimmed,
            isFound: true,
            codeHint: 'done',
          });
          return steps;
        }
        if (val < p.target) {
          steps.push({
            label: `mid=${mid} (${val} < ${p.target}) → discard left`,
            formula: `${val} < ${p.target} → move low to ${mid + 1}`,
            voiceEn: `At index ${mid}, ${val} is smaller than ${p.target}, so discard the left half and search right.`,
            voiceHinglish: `Index ${mid} par ${val} chhota hai ${p.target} se, isliye left half chhod kar right half mein search karte hain.`,
            activeIndex: mid,
            secondaryIndex: high,
            dimmedIndices: nums.map((_, i) => i).filter((i) => i <= mid || i > high),
            isFound: false,
            codeHint: 'check',
          });
          low = mid + 1;
        } else {
          steps.push({
            label: `mid=${mid} (${val} > ${p.target}) → discard right`,
            formula: `${val} > ${p.target} → move high to ${mid - 1}`,
            voiceEn: `At index ${mid}, ${val} is bigger than ${p.target}, so discard the right half and search left.`,
            voiceHinglish: `Index ${mid} par ${val} bada hai ${p.target} se, isliye right half chhod kar left half mein search karte hain.`,
            activeIndex: mid,
            secondaryIndex: low,
            dimmedIndices: nums.map((_, i) => i).filter((i) => i < low || i >= mid),
            isFound: false,
            codeHint: 'check',
          });
          high = mid - 1;
        }
      }
      steps.push({
        label: 'Finish & return result',
        formula: `Output: ${q.sampleOutput}`,
        voiceEn: `Search finished with output ${q.sampleOutput}. Time complexity is ${q.timeComplexity}.`,
        voiceHinglish: `Search poori ho gayi! Output hai ${q.sampleOutput}, aur time complexity ${q.timeComplexity}.`,
        activeIndex: null,
        secondaryIndex: null,
        dimmedIndices: nums.map((_, i) => i),
        isFound: true,
        codeHint: 'done',
      });
      return steps;
    }

    // Universal 4-step animated walkthrough for every other question (all 245+ covered!)
    const firstIdx = n > 0 ? 0 : null;
    const midIdx = n > 2 ? Math.floor(n / 2) : n > 1 ? 1 : firstIdx;
    const lastIdx = n > 1 ? n - 1 : firstIdx;

    return [
      {
        label: 'Understand the goal & input',
        formula: `Goal: ${q.title} · Input: ${q.sampleInput}`,
        voiceEn: `Now let's solve ${q.title}. ${q.explanation}`,
        voiceHinglish: `Ab question dekhte hain: ${q.title}. Iska main idea ye hai — ${q.explanation}`,
        activeIndex: firstIdx,
        secondaryIndex: t.id === 'two-pointers' || t.id === 'strings' ? lastIdx : null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'setup',
      },
      {
        label: `Apply ${t.title} pattern`,
        formula:
          p.mode === 'array'
            ? `Inspecting elements starting at index 0 (${p.items[0]})`
            : p.mode === 'string'
              ? `Scanning characters "${p.items.join('')}" using ${t.title}`
              : `Step into the core ${t.title} logic`,
        voiceEn: `We initialize our variables and start iterating with the ${t.title} pattern.`,
        voiceHinglish: `Ab hum variables set karke ${t.title} pattern ke saath loop ya main logic shuru karte hain.`,
        activeIndex: firstIdx,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'loop',
      },
      {
        label: 'Process & update state',
        formula:
          p.mode === 'array' && midIdx !== null
            ? `Update state around index ${midIdx} (value ${p.items[midIdx]})`
            : p.mode === 'string' && midIdx !== null
              ? `Compare / update around '${p.items[midIdx]}'`
              : `Core operation updates answer toward ${q.sampleOutput}`,
        voiceEn: `At each step we update our state carefully while checking edge cases, keeping time at ${q.timeComplexity}.`,
        voiceHinglish: `Har step par hum state aur condition update karte jaate hain. Time complexity rehti hai ${q.timeComplexity}.`,
        activeIndex: midIdx,
        secondaryIndex: t.id === 'two-pointers' || t.id === 'strings' ? lastIdx : null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'check',
      },
      {
        label: `Final result: ${q.sampleOutput}`,
        formula: `Done ✓ Output: ${q.sampleOutput} · ${q.timeComplexity} · ${q.spaceComplexity}`,
        voiceEn: `All done! Expected output is ${q.sampleOutput}. Time complexity is ${q.timeComplexity}, and space is ${q.spaceComplexity}.`,
        voiceHinglish: `Bas ho gaya! Final output hai ${q.sampleOutput}. Time complexity ${q.timeComplexity} aur space complexity ${q.spaceComplexity}.`,
        activeIndex: lastIdx,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: true,
        codeHint: 'done',
      },
    ];
  }
}
