import { Component, OnDestroy, computed, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { PracticeLanguage, PracticeQuestion, PracticeTopicGroup } from '../../../data/practice-questions/types';
import { getTopicConcept } from '../../../data/topic-concepts';
import { getConceptPreset, getQuestionCuePreset } from '../../../data/concept-cues';
import { ConceptCue, ConceptPreset } from '../../../core/services/cue-engine';
import { VoiceNarratorService } from '../../../core/services/voice-narrator.service';
import { TopicConceptVisualComponent } from '../topic-concept-visual/topic-concept-visual.component';
import { ConceptVisualizerComponent } from '../concept-visualizer/concept-visualizer.component';

interface QuestionStep {
  label: string;
  formula: string;
  voiceEn: string;
  voiceHinglish: string;
  codeWhat: string;
  codeHow: string;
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
  imports: [TopicConceptVisualComponent, ConceptVisualizerComponent],
  styleUrl: './question-explainer.component.css',
  template: `
    <div class="qe-wrap">
      <!-- Global Voice Bar (English only — natural human narration) -->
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

          <div class="qe-seg" role="group" aria-label="Voice speed">
            @for (s of speeds; track s) {
              <button type="button" [class.active]="narrator.speed() === s" (click)="setSpeed(s)">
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
              @if (cuePreset(); as preset) {
                <dsa-concept-visualizer
                  style="width: 100%;"
                  [preset]="preset"
                  [hideTransport]="true"
                  [kicker]="'CUE-DRIVEN VISUALIZER'"
                  (cueStart)="onCueStart($event)"
                  (playingChange)="onCuePlayingChange($event)"
                  (completed)="onCueComplete()"
                />
              } @else if (parsed().mode === 'array' || parsed().mode === 'string') {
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
              } @else if (fallback3dPreset(); as topicPreset) {
                <dsa-concept-visualizer
                  style="width: 100%;"
                  [preset]="topicPreset"
                  [hideTransport]="true"
                  [kicker]="'3D CONCEPT PREVIEW'"
                />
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

            @if (activeApproach(); as info) {
              <div class="qe-approach-card">
                <div class="qe-approach-block">
                  <span class="qe-mini-kicker">APPROACH</span>
                  <p>{{ info.approach }}</p>
                </div>
                <div class="qe-approach-block">
                  <span class="qe-mini-kicker why">WHY IT WORKS</span>
                  <p>{{ info.whyItWorks }}</p>
                </div>
                @if (info.edgeCases.length) {
                  <div class="qe-approach-block">
                    <span class="qe-mini-kicker edge">EDGE CASES</span>
                    <ul class="qe-edge-list">
                      @for (ec of info.edgeCases; track ec) {
                        <li>{{ ec }}</li>
                      }
                    </ul>
                  </div>
                }
              </div>
            }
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

            <!-- Inline Live 3D Animation Strip right inside the Code panel -->
            <div class="qe-code-mini-stage" aria-label="Live 3D state synced with highlighted code">
              <div class="qe-mini-3d-row">
                @for (item of codeMiniBlocks(); track $index) {
                  <span
                    class="qe-mini-cube"
                    [class.hot]="item.state === 'active'"
                    [class.result]="item.state === 'found'"
                    [class.dim]="item.state === 'dim'"
                  >
                    {{ item.val }}
                  </span>
                }
              </div>
              <span class="qe-mini-formula">{{ currentStep().formula }}</span>
            </div>

            <div class="qe-code-body">
              @for (line of codeLines(); track $index) {
                <div class="qe-code-line" [class.active]="isHighlightedLine($index)">
                  <span class="qe-ln">{{ $index + 1 }}</span>
                  <span class="qe-code-text">{{ line }}</span>
                  @if (isHighlightedLine($index)) {
                    <span class="qe-inline-badge">◀ Step {{ stepIndex() + 1 }}</span>
                  }
                </div>
              }
            </div>

            @if (currentLineGuide(); as guide) {
              <div class="qe-line-guide" role="region" aria-label="Highlighted line explanation">
                <div class="qe-line-guide-head">
                  <span class="qe-mini-kicker">MAIN LINE EXPLAINED</span>
                  <span class="qe-line-step">Step {{ stepIndex() + 1 }} / {{ steps().length }}</span>
                </div>
                <div class="qe-guide-row">
                  <strong>What happens:</strong>
                  <span>{{ guide.what }}</span>
                </div>
                <div class="qe-guide-row how">
                  <strong>How &amp; why:</strong>
                  <span>{{ guide.how }}</span>
                </div>
              </div>
            }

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

  private readonly conceptViz = viewChild(ConceptVisualizerComponent);

  protected readonly narrator = inject(VoiceNarratorService);
  protected readonly stepIndex = signal<number>(0);
  protected readonly isPlaying = signal<boolean>(false);
  protected readonly activeCue = signal<ConceptCue | null>(null);

  protected readonly speeds = [0.75, 1, 1.25];
  protected readonly langs: ReadonlyArray<{ id: PracticeLanguage; label: string }> = [
    { id: 'cpp', label: 'C++' },
    { id: 'java', label: 'Java' },
    { id: 'python', label: 'Python' },
  ];

  protected readonly concept = computed(() => getTopicConcept(this.topic().id));
  protected readonly cuePreset = computed<ConceptPreset | null>(() =>
    getQuestionCuePreset(this.question().id),
  );
  protected readonly fallback3dPreset = computed<ConceptPreset | null>(() =>
    getConceptPreset(this.topic().id),
  );
  protected readonly parsed = computed<ParsedSample>(() => this.parseSampleInput(this.question().sampleInput));
  protected readonly steps = computed<QuestionStep[]>(() => this.buildSteps());
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()] ?? this.steps()[0]);
  protected readonly codeLines = computed(() => this.question().solutions[this.activeLang()].split('\n'));

  protected readonly codeMiniBlocks = computed(() => {
    const cuePreset = this.cuePreset();
    const p = this.parsed();
    const cue = this.activeCue();
    if (cuePreset) {
      const activeSet = new Set<number>();
      if (cue?.target !== undefined) activeSet.add(cue.target);
      if (cue?.targets) cue.targets.forEach((ti) => activeSet.add(ti));
      const dim = Boolean(cue?.dimNonActive || cue?.action === 'compare');
      const winLo = cue?.pointers?.['lo'];
      const winHi = cue?.pointers?.['hi'];
      const hasWindow = typeof winLo === 'number' && typeof winHi === 'number';
      return cuePreset.data.array.map((val, idx) => ({
        val,
        state:
          cue?.action === 'showFinal' && activeSet.has(idx)
            ? 'found'
            : activeSet.has(idx)
              ? 'active'
              : (hasWindow && (idx < winLo || idx > winHi)) || dim
                ? 'dim'
                : 'idle',
      }));
    }
    const items = p.items.length > 0 ? p.items : (this.fallback3dPreset()?.data.array ?? []);
    const st = this.currentStep();
    return items.map((val, idx) => ({
      val,
      state:
        st.isFound && (st.activeIndex === idx || st.secondaryIndex === idx)
          ? 'found'
          : st.activeIndex === idx || st.secondaryIndex === idx
            ? 'active'
            : st.dimmedIndices.includes(idx)
              ? 'dim'
              : 'idle',
    }));
  });

  protected readonly captionTitle = computed(() =>
    `${this.question().title} · ${this.currentStep().label}`,
  );

  protected readonly captionText = computed(() =>
    this.activeCue()?.narration ?? this.currentStep().voiceEn,
  );

  protected readonly activeApproach = computed(() => {
    const preset = this.cuePreset();
    if (preset?.approach) {
      return {
        approach: preset.approach,
        whyItWorks: preset.whyItWorks ?? this.concept().takeawayEn,
        edgeCases: preset.edgeCases ?? [],
      };
    }
    const q = this.question();
    const c = this.concept();
    return {
      approach: `${q.explanation} We use the ${this.topic().title} pattern (${c.headline}) to reach ${q.sampleOutput} cleanly.`,
      whyItWorks: `${c.takeawayEn} On this problem that keeps runtime at ${q.timeComplexity} and extra memory at ${q.spaceComplexity}.`,
      edgeCases: [
        'Check empty, single-element, or boundary inputs first.',
        `Verify negative values, duplicates, or zero values match ${q.sampleOutput}.`,
        c.bulletsEn[c.bulletsEn.length - 1]?.text ?? `Keep complexity within ${q.timeComplexity} time.`,
      ],
    };
  });

  protected readonly currentLineGuide = computed(() => {
    const cue = this.activeCue();
    if (this.cuePreset() && (cue?.codeWhat || cue?.codeHow)) {
      return {
        what: cue.codeWhat ?? '',
        how: cue.codeHow ?? '',
      };
    }
    const step = this.currentStep();
    return {
      what: step.codeWhat,
      how: step.codeHow,
    };
  });

  private activeLineIndices = computed<number[]>(() => {
    const cue = this.activeCue();
    if (this.cuePreset() && cue?.codeLines) {
      const langLines = cue.codeLines[this.activeLang()];
      if (langLines && langLines.length > 0) return langLines;
    }

    const lines = this.codeLines();
    const hint = this.currentStep().codeHint;
    if (hint === 'setup') {
      const idx = lines.findIndex((l) => /def |static |vector<|int\[|class |Map<|unordered_map|while |for /.test(l));
      return [idx >= 0 ? idx : 0];
    }
    if (hint === 'loop') {
      const idx = lines.findIndex((l) => /\b(for|while)\b/.test(l));
      return [idx >= 0 ? idx : Math.min(2, lines.length - 1)];
    }
    if (hint === 'check') {
      const idx = lines.findIndex((l) => /\bif\b|swap|mid|minVal|maxVal|put\(|append\(/.test(l));
      return [idx >= 0 ? idx : Math.min(4, lines.length - 1)];
    }
    const idx = lines.findIndex((l) => /\breturn\b|\bprint\b|cout|System\.out/.test(l));
    return [idx >= 0 ? idx : lines.length - 1];
  });

  constructor() {
    this.narrator.setLang('en');
    effect(() => {
      // Reset to step 0 whenever question changes (only track question/preset, never side-effect signals)
      this.question();
      const initialCue = this.cuePreset()?.cues[0] ?? null;
      untracked(() => {
        this.stopAll();
        this.stepIndex.set(0);
        this.activeCue.set(initialCue);
      });
    });
  }

  ngOnDestroy(): void {
    this.stopAll();
  }

  protected isHighlightedLine(index: number): boolean {
    return this.activeLineIndices().includes(index);
  }

  protected onCueStart(ev: { cue: ConceptCue; index: number }): void {
    this.stepIndex.set(ev.index);
    this.activeCue.set(ev.cue);
  }

  protected onCuePlayingChange(playing: boolean): void {
    this.isPlaying.set(playing);
  }

  protected onCueComplete(): void {
    this.isPlaying.set(false);
  }

  protected setSpeed(rate: number): void {
    this.narrator.setSpeed(rate);
    this.conceptViz()?.setSpeedRate(rate);
  }

  protected togglePlay(): void {
    const viz = this.conceptViz();
    if (this.cuePreset() && viz) {
      viz.togglePlay();
      return;
    }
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
    const target = Math.max(0, this.stepIndex() - 1);
    const viz = this.conceptViz();
    if (this.cuePreset() && viz) {
      viz.jumpToCue(target, false);
      return;
    }
    this.stopAll();
    this.stepIndex.set(target);
  }

  protected next(): void {
    const target = Math.min(this.steps().length - 1, this.stepIndex() + 1);
    const viz = this.conceptViz();
    if (this.cuePreset() && viz) {
      viz.jumpToCue(target, false);
      return;
    }
    this.stopAll();
    this.stepIndex.set(target);
  }

  protected jumpTo(idx: number): void {
    const viz = this.conceptViz();
    if (this.cuePreset() && viz) {
      // Seek cleanly and restart English narration immediately
      viz.jumpToCue(idx, this.isPlaying());
      return;
    }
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
    this.conceptViz()?.pause();
    this.narrator.stop();
    this.isPlaying.set(false);
  }

  private runCurrentStep(): void {
    const step = this.currentStep();
    this.narrator.speak(step.voiceEn, () => {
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
    const cuePreset = this.cuePreset();
    if (cuePreset) {
      return cuePreset.cues.map((c) => ({
        label: c.label ?? c.action,
        formula: c.equation ?? c.label ?? '',
        voiceEn: c.narration,
        voiceHinglish: c.narration,
        codeWhat: c.codeWhat ?? c.label ?? '',
        codeHow: c.codeHow ?? c.narration,
        activeIndex: c.target ?? c.targets?.[0] ?? null,
        secondaryIndex: c.targets?.[1] ?? null,
        dimmedIndices: [],
        isFound: c.action === 'showFinal',
        codeHint: c.action === 'showFinal' ? 'done' : c.action === 'compare' ? 'check' : 'setup',
      }));
    }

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
        voiceEn: `Let us solve ${q.title}. Because the input is ordered, we can use binary search instead of checking every element one by one. Place low at index 0 and high at index ${high} so our starting window covers the entire array for target ${p.target}.`,
        voiceHinglish: '',
        codeWhat: `Set search bounds low = 0 and high = ${high} for target ${p.target}.`,
        codeHow: `Covering the full array ensures we never skip a candidate. Every check cuts this active window roughly in half.`,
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
            voiceEn: `We checked the middle index ${mid} and found ${val}, which matches target ${p.target} exactly! We stop right here and return ${q.sampleOutput}, finishing in logarithmic O of log n time.`,
            voiceHinglish: '',
            codeWhat: `Verify nums[${mid}] == ${p.target} and return immediately.`,
            codeHow: `Matching at mid ends the search early without scanning the remaining elements.`,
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
            voiceEn: `At middle index ${mid}, the value ${val} is smaller than our target ${p.target}. Since everything to the left is even smaller, we safely discard the entire left half and move low to ${mid + 1}.`,
            voiceHinglish: '',
            codeWhat: `Move low forward to mid + 1 (${mid + 1}).`,
            codeHow: `Using mid + 1 skips index ${mid} itself because we already proved ${val} is too small.`,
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
            voiceEn: `At middle index ${mid}, the value ${val} is greater than target ${p.target}. Everything to the right is even larger, so we discard the right half completely and move high to ${mid - 1}.`,
            voiceHinglish: '',
            codeWhat: `Move high inward to mid - 1 (${mid - 1}).`,
            codeHow: `Using mid - 1 skips index ${mid} itself because ${val} is strictly larger than ${p.target}.`,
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
        voiceEn: `Our search window closed cleanly with output ${q.sampleOutput}. Cutting the search space in half each iteration gives ${q.timeComplexity} time and ${q.spaceComplexity} extra space.`,
        voiceHinglish: '',
        codeWhat: `Return final result: ${q.sampleOutput}.`,
        codeHow: `Loop termination guarantees no unchecked candidate remains inside the original bounds.`,
        activeIndex: null,
        secondaryIndex: null,
        dimmedIndices: nums.map((_, i) => i),
        isFound: true,
        codeHint: 'done',
      });
      return steps;
    }

    // Rich 6-step mentor-style walkthrough for EVERY remaining question (all 245 covered!)
    const firstIdx = n > 0 ? 0 : null;
    const secondIdx = n > 1 ? 1 : firstIdx;
    const midIdx = n > 2 ? Math.floor(n / 2) : secondIdx;
    const lastIdx = n > 1 ? n - 1 : firstIdx;
    const c = this.concept();
    const lines = this.codeLines();
    const mainSetupLine = lines.find((l) => /int |vector<|map|set|deque|queue|stack|low|left|ans|res|max|min|sum|dp/i.test(l))?.trim() ?? 'Initialize variables';
    const mainLoopLine = lines.find((l) => /\b(for|while)\b/.test(l))?.trim() ?? 'Traverse the input';
    const mainCheckLine = lines.find((l) => /\b(if|else|swap|push|append|put)\b/.test(l))?.trim() ?? 'Apply core update rule';
    const mainReturnLine = lines.find((l) => /\b(return|print|cout|println)\b/.test(l))?.trim() ?? 'Return final answer';
    const isDualPtr = t.id === 'two-pointers' || t.id === 'strings';

    return [
      {
        label: '1. Understand the Goal & Intuition',
        formula: `Goal: ${q.title} · Input: ${q.sampleInput}`,
        voiceEn: `Let us break down ${q.title}. ${q.explanation} Before jumping straight into code, look at our sample input: ${q.sampleInput}. Our target output is ${q.sampleOutput}.`,
        voiceHinglish: '',
        codeWhat: `Read the goal carefully and note what ${q.sampleInput} should produce.`,
        codeHow: `Defining the exact input-output contract first prevents off-by-one bugs and ensures we pick the optimal pattern before typing a single line.`,
        activeIndex: firstIdx,
        secondaryIndex: isDualPtr ? lastIdx : null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'setup',
      },
      {
        label: `2. Why ${t.title} Works Here`,
        formula: `${c.headline} → target ${q.timeComplexity}`,
        voiceEn: `Why use ${t.title} for this problem? ${c.takeawayEn} Instead of doing redundant nested work, this pattern organizes our traversal cleanly so we reach ${q.sampleOutput} in ${q.timeComplexity} time.`,
        voiceHinglish: '',
        codeWhat: `Choose the ${t.title} strategy (${q.timeComplexity} time, ${q.spaceComplexity} space).`,
        codeHow: c.bulletsEn[0]?.text ?? `${c.takeawayEn}`,
        activeIndex: firstIdx,
        secondaryIndex: isDualPtr ? lastIdx : null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'setup',
      },
      {
        label: '3. Initialize State & Variables',
        formula:
          p.mode === 'array' && firstIdx !== null
            ? `Setup state starting at index 0 (value ${p.items[0]})`
            : p.mode === 'string' && firstIdx !== null
              ? `Setup pointers on "${p.items.join('')}"`
              : `Setup initial variables before traversal`,
        voiceEn: `Next, we initialize the variables we need to track progress: ${mainSetupLine}. Initializing properly up front protects us against empty inputs, negative values, and starting boundary bugs.`,
        voiceHinglish: '',
        codeWhat: `Set up starting variables: ${mainSetupLine}`,
        codeHow: `Good initial values guarantee our very first comparison or update is valid, even on negative numbers or single-element edge cases.`,
        activeIndex: firstIdx,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'setup',
      },
      {
        label: '4. Step Through the Main Loop',
        formula:
          p.mode === 'array' && secondIdx !== null
            ? `Loop visits elements (${p.items[0]} → ${p.items[secondIdx]} → …)`
            : p.mode === 'string'
              ? `Loop scans characters of "${p.items.join('')}"`
              : `Loop processes each step of ${t.title}`,
        voiceEn: `Now we enter the core loop: ${mainLoopLine}. Notice how we move through the data step by step instead of restarting from scratch, which keeps our runtime predictable at ${q.timeComplexity}.`,
        voiceHinglish: '',
        codeWhat: `Repeatedly drive the traversal using: ${mainLoopLine}`,
        codeHow: `Each iteration makes strict progress toward termination, ensuring the algorithm finishes cleanly without infinite loops.`,
        activeIndex: secondIdx,
        secondaryIndex: isDualPtr ? lastIdx : null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'loop',
      },
      {
        label: '5. Key Decision & State Update',
        formula:
          p.mode === 'array' && midIdx !== null
            ? `Core check around index ${midIdx} (value ${p.items[midIdx]})`
            : p.mode === 'string' && midIdx !== null
              ? `Compare / update around '${p.items[midIdx]}'`
              : `Core check updates state toward ${q.sampleOutput}`,
        voiceEn: `Here is the most important line in the entire solution: ${mainCheckLine}. At each element, this condition decides whether to update our best answer, move a pointer, or store state for later.`,
        voiceHinglish: '',
        codeWhat: `Execute the core rule: ${mainCheckLine}`,
        codeHow: `This single decision maintains the problem invariant at every step so when the loop finishes, our tracked state holds the exact right answer.`,
        activeIndex: midIdx,
        secondaryIndex: isDualPtr ? lastIdx : null,
        dimmedIndices: n > 3 ? p.items.map((_, i) => i).filter((i) => i !== midIdx && (!isDualPtr || i !== lastIdx)) : [],
        isFound: false,
        codeHint: 'check',
      },
      {
        label: `6. Final Output & Complexity`,
        formula: `Done ✓ Output: ${q.sampleOutput} · Time ${q.timeComplexity} · Space ${q.spaceComplexity}`,
        voiceEn: `Finally, return the answer: ${q.sampleOutput}. Why is this solution interview-ready? It runs in ${q.timeComplexity} time and uses ${q.spaceComplexity} extra space, cleanly handling boundary cases like empty inputs, single items, and extreme values.`,
        voiceHinglish: '',
        codeWhat: `Emit the final result with: ${mainReturnLine} → ${q.sampleOutput}`,
        codeHow: `Time complexity is ${q.timeComplexity} from the traversal pattern, and extra space is ${q.spaceComplexity} for the helper variables or structures used.`,
        activeIndex: lastIdx,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: true,
        codeHint: 'done',
      },
    ];
  }
}
