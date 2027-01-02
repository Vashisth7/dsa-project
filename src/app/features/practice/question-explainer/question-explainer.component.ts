import { Component, OnDestroy, computed, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { PracticeLanguage, PracticeQuestion, PracticeTopicGroup } from '../../../data/practice-questions/types';
import { getTopicConcept } from '../../../data/topic-concepts';
import { getQuestionCuePreset } from '../../../data/concept-cues';
import { getTreeVisualPreset, TreeVisualPreset, TreeVisualStep } from '../../../data/tree-visuals';
import { getSqVisualPreset, SqVisualPreset, SqVisualStep } from '../../../data/stack-queue-visuals';
import { getLlVisualPreset, LlVisualPreset, LlVisualStep } from '../../../data/linked-list-visuals';
import { getGraphVisualPreset, GraphVisualPreset, GraphVisualStep } from '../../../data/graph-visuals';
import { getHeapVisualPreset, HeapVisualPreset, HeapVisualStep } from '../../../data/heap-visuals';
import { getDpVisualPreset, DpVisualPreset, DpVisualStep } from '../../../data/dp-visuals';
import { ConceptCue, ConceptPreset } from '../../../core/services/cue-engine';
import { VoiceNarratorService } from '../../../core/services/voice-narrator.service';
import {
  ConceptVisualizerComponent,
  VisualizerBlockSnapshot,
} from '../concept-visualizer/concept-visualizer.component';
import { TreeVisualizerComponent } from '../tree-visualizer/tree-visualizer.component';
import { StackQueueVisualizerComponent } from '../stack-queue-visualizer/stack-queue-visualizer.component';
import { LinkedListVisualizerComponent } from '../linked-list-visualizer/linked-list-visualizer.component';
import { GraphVisualizerComponent } from '../graph-visualizer/graph-visualizer.component';
import { HeapVisualizerComponent } from '../heap-visualizer/heap-visualizer.component';
import { DpVisualizerComponent } from '../dp-visualizer/dp-visualizer.component';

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
  mode: 'array' | 'string' | 'tokens' | 'none';
  items: string[];
  target: number | null;
  kindLabel: string;
}

@Component({
  selector: 'dsa-question-explainer',
  standalone: true,
  imports: [
    ConceptVisualizerComponent,
    TreeVisualizerComponent,
    StackQueueVisualizerComponent,
    LinkedListVisualizerComponent,
    GraphVisualizerComponent,
    HeapVisualizerComponent,
    DpVisualizerComponent,
  ],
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
          <p>
            @if (!cuePreset() && liveWords().length > 0 && isPlaying()) {
              @for (w of liveWords(); track $index) {
                <span class="qe-cap-word" [class.active]="liveWordIdx() === $index">{{ w }}</span>{{ ' ' }}
              }
            } @else {
              {{ captionText() }}
            }
          </p>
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
              @if (treePreset(); as tp) {
                <dsa-tree-visualizer
                  style="width: 100%;"
                  [preset]="tp"
                  [step]="activeTreeStep()!"
                />
              } @else if (sqPreset(); as sqp) {
                <dsa-stack-queue-visualizer
                  style="width: 100%;"
                  [preset]="sqp"
                  [step]="activeSqStep()!"
                />
              } @else if (llPreset(); as llp) {
                <dsa-linked-list-visualizer
                  style="width: 100%;"
                  [preset]="llp"
                  [step]="activeLlStep()!"
                />
              } @else if (graphPreset(); as grp) {
                <dsa-graph-visualizer
                  style="width: 100%;"
                  [preset]="grp"
                  [step]="activeGraphStep()!"
                />
              } @else if (heapPreset(); as hpp) {
                <dsa-heap-visualizer
                  style="width: 100%;"
                  [preset]="hpp"
                  [step]="activeHeapStep()!"
                />
              } @else if (dpPreset(); as dpp) {
                <dsa-dp-visualizer
                  style="width: 100%;"
                  [preset]="dpp"
                  [step]="activeDpStep()!"
                />
              } @else if (cuePreset(); as preset) {
                <dsa-concept-visualizer
                  style="width: 100%;"
                  [preset]="preset"
                  [hideTransport]="true"
                  [kicker]="'CUE-DRIVEN VISUALIZER'"
                  (cueStart)="onCueStart($event)"
                  (playingChange)="onCuePlayingChange($event)"
                  (blocksChange)="onVizBlocksChange($event)"
                  (completed)="onCueComplete()"
                />
              } @else if (parsed().mode !== 'none' && displayItems().length > 0) {
                <div class="qe-q-visual-head">
                  <span class="qe-q-kicker">{{ parsed().kindLabel }}</span>
                  <strong class="qe-q-title">{{ visualTitle() }}</strong>
                </div>
                <div
                  class="qe-tiles"
                  [class.compact]="displayItems().length >= 7"
                  [class.dense]="displayItems().length >= 9"
                  [class.xdense]="displayItems().length >= 11"
                  [class.wide-tok]="parsed().mode === 'tokens' && displayItems().some((x) => x.length > 3)"
                >
                  @for (item of displayItems(); track $index) {
                    <div class="qe-tile-col">
                      @if (effectiveActiveIndex() === $index) {
                        <span class="qe-ptr">{{ pointerLabel($index, 'primary') }}</span>
                      } @else if (effectiveSecondaryIndex() === $index) {
                        <span class="qe-ptr">{{ pointerLabel($index, 'secondary') }}</span>
                      } @else {
                        <span class="qe-ptr-spacer"></span>
                      }
                      <div
                        class="qe-tile"
                        [class.active]="!currentStep().isFound && (effectiveActiveIndex() === $index || effectiveSecondaryIndex() === $index)"
                        [class.found]="currentStep().isFound && (effectiveActiveIndex() === $index || effectiveSecondaryIndex() === $index)"
                        [class.swap-up]="liveSwapUp() === $index"
                        [class.swap-down]="liveSwapDown() === $index"
                        [class.pulse]="livePulseIdx() === $index"
                        [class.dim]="currentStep().dimmedIndices.includes($index)"
                      >
                        {{ item }}
                      </div>
                      <span class="qe-idx">{{ $index }}</span>
                    </div>
                  }
                </div>
              } @else {
                <div class="qe-q-visual-head">
                  <span class="qe-q-kicker">{{ topic().title.toUpperCase() }}</span>
                  <strong class="qe-q-title">{{ visualTitle() }}</strong>
                </div>
                <div class="qe-concept-summary-box">
                  <div class="qe-summary-row"><span>Input</span><code>{{ question().sampleInput }}</code></div>
                  <div class="qe-summary-row out"><span>Output</span><code>{{ question().sampleOutput }}</code></div>
                </div>
              }
            </div>

            <div class="qe-formula" [class.motion-pop]="liveStatusPulse()">{{ liveFormula() }}</div>

            @if (supportsCustomInput()) {
              <div class="qe-custom-bar">
                <span class="qe-custom-lbl">Try your input</span>
                <input
                  type="text"
                  class="qe-custom-input"
                  [value]="customDraft()"
                  (input)="onCustomDraftInput($event)"
                  (keydown.enter)="applyCustomInput()"
                  [placeholder]="customPlaceholder()"
                  aria-label="Custom sample input"
                />
                <button type="button" class="qe-custom-btn run" (click)="applyCustomInput()">Run</button>
                @if (customOverride()) {
                  <button type="button" class="qe-custom-btn" (click)="clearCustomInput()">Reset</button>
                }
              </div>
              @if (customError(); as cerr) {
                <div class="qe-custom-err">{{ cerr }}</div>
              }
            }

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
  protected readonly vizBlocks = signal<VisualizerBlockSnapshot[] | null>(null);

  // Live word-triggered motion state for ALL 245 fallback questions
  protected readonly liveItems = signal<string[] | null>(null);
  protected readonly liveActiveIdx = signal<number | null>(null);
  protected readonly liveSecondaryIdx = signal<number | null>(null);
  protected readonly liveSwapUp = signal<number | null>(null);
  protected readonly liveSwapDown = signal<number | null>(null);
  protected readonly livePulseIdx = signal<number | null>(null);
  protected readonly liveWordIdx = signal<number>(-1);
  protected readonly liveStatusNote = signal<string | null>(null);
  protected readonly liveStatusPulse = signal<boolean>(false);

  private fallbackWordTimer: ReturnType<typeof setInterval> | null = null;
  private swapClearTimer: ReturnType<typeof setTimeout> | null = null;
  private pulseClearTimer: ReturnType<typeof setTimeout> | null = null;
  private swapStepCursor = 0;

  protected readonly speeds = [0.75, 1, 1.25];
  protected readonly langs: ReadonlyArray<{ id: PracticeLanguage; label: string }> = [
    { id: 'cpp', label: 'C++' },
    { id: 'java', label: 'Java' },
    { id: 'python', label: 'Python' },
  ];

  protected readonly concept = computed(() => getTopicConcept(this.topic().id));
  protected readonly treePreset = computed<TreeVisualPreset | null>(() =>
    this.customOverride() ? null : getTreeVisualPreset(this.question().id),
  );
  protected readonly activeTreeStep = computed<TreeVisualStep | null>(() => {
    const tp = this.treePreset();
    if (!tp) return null;
    return tp.steps[this.stepIndex()] ?? tp.steps[0];
  });
  protected readonly sqPreset = computed<SqVisualPreset | null>(() =>
    this.customOverride() ? null : getSqVisualPreset(this.question().id),
  );
  protected readonly activeSqStep = computed<SqVisualStep | null>(() => {
    const sqp = this.sqPreset();
    if (!sqp) return null;
    return sqp.steps[this.stepIndex()] ?? sqp.steps[0];
  });
  protected readonly llPreset = computed<LlVisualPreset | null>(() =>
    this.customOverride() ? null : getLlVisualPreset(this.question().id),
  );
  protected readonly activeLlStep = computed<LlVisualStep | null>(() => {
    const llp = this.llPreset();
    if (!llp) return null;
    return llp.steps[this.stepIndex()] ?? llp.steps[0];
  });
  protected readonly graphPreset = computed<GraphVisualPreset | null>(() =>
    this.customOverride() ? null : getGraphVisualPreset(this.question().id),
  );
  protected readonly activeGraphStep = computed<GraphVisualStep | null>(() => {
    const grp = this.graphPreset();
    if (!grp) return null;
    return grp.steps[this.stepIndex()] ?? grp.steps[0];
  });
  protected readonly heapPreset = computed<HeapVisualPreset | null>(() =>
    this.customOverride() ? null : getHeapVisualPreset(this.question().id),
  );
  protected readonly activeHeapStep = computed<HeapVisualStep | null>(() => {
    const hpp = this.heapPreset();
    if (!hpp) return null;
    return hpp.steps[this.stepIndex()] ?? hpp.steps[0];
  });
  protected readonly dpPreset = computed<DpVisualPreset | null>(() =>
    this.customOverride() ? null : getDpVisualPreset(this.question().id),
  );
  protected readonly activeDpStep = computed<DpVisualStep | null>(() => {
    const dpp = this.dpPreset();
    if (!dpp) return null;
    return dpp.steps[this.stepIndex()] ?? dpp.steps[0];
  });
  protected readonly cuePreset = computed<ConceptPreset | null>(() =>
    this.customOverride() ||
    this.treePreset() ||
    this.sqPreset() ||
    this.llPreset() ||
    this.graphPreset() ||
    this.heapPreset() ||
    this.dpPreset()
      ? null
      : getQuestionCuePreset(this.question().id),
  );

  // Custom Input Playground signals ("Play With It Yourself")
  protected readonly customDraft = signal<string>('');
  protected readonly customOverride = signal<{ raw: string; output: string } | null>(null);
  protected readonly customError = signal<string | null>(null);

  protected readonly supportsCustomInput = computed<boolean>(() => {
    if (this.treePreset() || this.sqPreset() || this.llPreset() || this.graphPreset() || this.heapPreset() || this.dpPreset()) {
      return false;
    }
    const base = this.parseSampleInput(this.question().sampleInput);
    return base.mode === 'array' || base.mode === 'string';
  });

  protected readonly customPlaceholder = computed<string>(() => {
    const base = this.parseSampleInput(this.question().sampleInput);
    return base.mode === 'string' ? 'e.g. "level" or racecar' : 'e.g. [10, 50, 20, 50]';
  });
  protected readonly parsed = computed<ParsedSample>(() =>
    this.parseSampleInput(this.customOverride()?.raw ?? this.question().sampleInput),
  );
  protected readonly steps = computed<QuestionStep[]>(() => this.buildSteps());
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()] ?? this.steps()[0]);
  protected readonly codeLines = computed(() => this.question().solutions[this.activeLang()].split('\n'));

  protected readonly displayItems = computed<string[]>(() => this.liveItems() ?? this.parsed().items);
  protected readonly effectiveActiveIndex = computed<number | null>(() =>
    this.liveActiveIdx() !== null ? this.liveActiveIdx() : this.currentStep().activeIndex,
  );
  protected readonly effectiveSecondaryIndex = computed<number | null>(() =>
    this.liveSecondaryIdx() !== null ? this.liveSecondaryIdx() : this.currentStep().secondaryIndex,
  );
  protected readonly liveWords = computed<string[]>(() =>
    this.currentStep().voiceEn.split(/\s+/).filter(Boolean),
  );
  protected readonly liveFormula = computed<string>(
    () => this.liveStatusNote() ?? this.currentStep().formula,
  );

  protected readonly visualTitle = computed<string>(() => {
    const q = this.question();
    const shortTitle = q.title.replace(/\.$/, '');
    const custom = this.customOverride();
    return custom ? `${shortTitle} · ${custom.raw} (Custom)` : `${shortTitle} · ${q.sampleInput.split('\n')[0]}`;
  });

  protected readonly codeMiniBlocks = computed(() => {
    const dpp = this.dpPreset();
    const dps = this.activeDpStep();
    if (dpp && dps) {
      const lastRow = dps.grid[dps.grid.length - 1] ?? [];
      return lastRow.slice(0, 8).map((val, ci) => ({
        val,
        state: dps.foundCells?.some((p) => p.r === dps.grid.length - 1 && p.c === ci)
          ? 'found'
          : dps.targetCells?.some((p) => p.r === dps.grid.length - 1 && p.c === ci)
            ? 'active'
            : 'idle',
      }));
    }
    const hpp = this.heapPreset();
    const hps = this.activeHeapStep();
    if (hpp && hps) {
      const h0 = hps.heaps[0];
      return (h0?.array ?? []).slice(0, 6).map((val, idx) => ({
        val,
        state: h0.foundIdxs?.includes(idx) ? 'found' : h0.activeIdxs?.includes(idx) ? 'active' : 'idle',
      }));
    }
    const grp = this.graphPreset();
    const grs = this.activeGraphStep();
    if (grp && grs) {
      const nodes = grs.nodes ?? grp.nodes;
      return nodes.slice(0, 6).map((n) => ({
        val: n.label,
        state: grs.foundNodes?.includes(n.id) ? 'found' : grs.activeNodes?.includes(n.id) ? 'active' : 'idle',
      }));
    }
    const llp = this.llPreset();
    const lls = this.activeLlStep();
    if (llp && lls) {
      const nodes = lls.rows[0]?.nodes ?? [];
      return nodes.slice(0, 6).map((n) => ({
        val: n.val,
        state: n.state === 'found' ? 'found' : n.state === 'active' ? 'active' : 'idle',
      }));
    }
    const sqp = this.sqPreset();
    const sqs = this.activeSqStep();
    if (sqp && sqs) {
      if (sqp.layout === 'circular-queue' && sqs.ring) {
        return sqs.ring.map((r) => ({
          val: r.value ?? '—',
          state: r.state === 'found' ? 'found' : r.state === 'active' ? 'active' : r.value === null ? 'dim' : 'idle',
        }));
      }
      const src = sqs.items?.length ? sqs.items : (sqs.items2 ?? []);
      return src.slice(0, 6).map((it) => ({
        val: it.value,
        state: it.state === 'found' ? 'found' : it.state === 'active' ? 'active' : 'idle',
      }));
    }
    const tp = this.treePreset();
    const ts = this.activeTreeStep();
    if (tp && ts) {
      const panel = tp.panels[0];
      const ps = ts.panelStates?.[0];
      const found = new Set(ps?.foundNodes ?? ts.foundNodes ?? []);
      const active = new Set(ps?.activeNodes ?? ts.activeNodes ?? []);
      const visited = new Set(ps?.visitedNodes ?? ts.visitedNodes ?? []);
      return panel.nodes.map((n) => ({
        val: n.label,
        state: found.has(n.id)
          ? 'found'
          : active.has(n.id)
            ? 'active'
            : visited.has(n.id)
              ? 'idle'
              : 'dim',
      }));
    }
    const cuePreset = this.cuePreset();
    const vizSnap = this.vizBlocks();
    if (cuePreset && vizSnap && vizSnap.length > 0) {
      return vizSnap;
    }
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
    // NEVER leak another topic's generic demo array (e.g. "radar") into a question's strip!
    const items = this.displayItems();
    const st = this.currentStep();
    const aIdx = this.effectiveActiveIndex();
    const sIdx = this.effectiveSecondaryIndex();
    return items.map((val, idx) => ({
      val,
      state:
        st.isFound && (aIdx === idx || sIdx === idx)
          ? 'found'
          : aIdx === idx || sIdx === idx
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
    const dpp = this.dpPreset();
    if (dpp) return { approach: dpp.approach, whyItWorks: dpp.whyItWorks, edgeCases: dpp.edgeCases };
    const hpp = this.heapPreset();
    if (hpp) return { approach: hpp.approach, whyItWorks: hpp.whyItWorks, edgeCases: hpp.edgeCases };
    const grp = this.graphPreset();
    if (grp) return { approach: grp.approach, whyItWorks: grp.whyItWorks, edgeCases: grp.edgeCases };
    const llp = this.llPreset();
    if (llp) return { approach: llp.approach, whyItWorks: llp.whyItWorks, edgeCases: llp.edgeCases };
    const sqp = this.sqPreset();
    if (sqp) {
      return {
        approach: sqp.approach,
        whyItWorks: sqp.whyItWorks,
        edgeCases: sqp.edgeCases,
      };
    }
    const tp = this.treePreset();
    if (tp) {
      return {
        approach: tp.approach,
        whyItWorks: tp.whyItWorks,
        edgeCases: tp.edgeCases,
      };
    }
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
    const dps = this.activeDpStep();
    if (dps?.codeLines[this.activeLang()]?.length) return dps.codeLines[this.activeLang()];
    const hps = this.activeHeapStep();
    if (hps?.codeLines[this.activeLang()]?.length) return hps.codeLines[this.activeLang()];
    const grs = this.activeGraphStep();
    if (grs?.codeLines[this.activeLang()]?.length) return grs.codeLines[this.activeLang()];
    const lls = this.activeLlStep();
    if (lls?.codeLines[this.activeLang()]?.length) return lls.codeLines[this.activeLang()];
    const sqs = this.activeSqStep();
    if (sqs) {
      const langLines = sqs.codeLines[this.activeLang()];
      if (langLines && langLines.length > 0) return langLines;
    }
    const ts = this.activeTreeStep();
    if (ts) {
      const langLines = ts.codeLines[this.activeLang()];
      if (langLines && langLines.length > 0) return langLines;
    }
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
        this.vizBlocks.set(null);
        this.resetLiveMotion();
        this.customOverride.set(null);
        this.customDraft.set('');
        this.customError.set(null);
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

  protected onVizBlocksChange(blocks: VisualizerBlockSnapshot[]): void {
    this.vizBlocks.set(blocks);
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
    this.resetLiveMotion();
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
    this.resetLiveMotion();
    this.stepIndex.set(target);
  }

  protected jumpTo(idx: number): void {
    const viz = this.conceptViz();
    if (this.cuePreset() && viz) {
      // Jump to clicked step and continue playing automatically through the last step
      viz.jumpToCue(idx, true);
      return;
    }
    this.stopAll();
    this.resetLiveMotion();
    this.stepIndex.set(Math.max(0, Math.min(this.steps().length - 1, idx)));
    this.isPlaying.set(true);
    this.runCurrentStep();
  }

  protected pointerLabel(index: number, slot: 'primary' | 'secondary'): string {
    const t = this.topic().id;
    if (t === 'searching') return slot === 'primary' ? 'M' : 'H';
    if (t === 'two-pointers' || t === 'strings') return slot === 'primary' ? 'L' : 'R';
    return slot === 'primary' ? `i=${index}` : 'j';
  }

  private stopAll(): void {
    this.clearLiveTimers();
    this.conceptViz()?.pause();
    this.narrator.stop();
    this.isPlaying.set(false);
  }

  private clearLiveTimers(): void {
    if (this.fallbackWordTimer !== null) {
      clearInterval(this.fallbackWordTimer);
      this.fallbackWordTimer = null;
    }
    if (this.swapClearTimer !== null) {
      clearTimeout(this.swapClearTimer);
      this.swapClearTimer = null;
    }
    if (this.pulseClearTimer !== null) {
      clearTimeout(this.pulseClearTimer);
      this.pulseClearTimer = null;
    }
  }

  private resetLiveMotion(): void {
    this.clearLiveTimers();
    this.liveItems.set(null);
    this.liveActiveIdx.set(null);
    this.liveSecondaryIdx.set(null);
    this.liveSwapUp.set(null);
    this.liveSwapDown.set(null);
    this.livePulseIdx.set(null);
    this.liveWordIdx.set(-1);
    this.liveStatusNote.set(null);
    this.liveStatusPulse.set(false);
    this.swapStepCursor = 0;
  }

  private runCurrentStep(): void {
    const step = this.currentStep();
    const words = step.voiceEn.split(/\s+/).filter(Boolean);
    const rate = Math.max(0.75, this.narrator.speed());
    const estMs = Math.max(2400, Math.round((step.voiceEn.length * 52) / rate));
    const stepMs = Math.max(170, Math.floor((estMs * 0.9) / Math.max(words.length, 1)));
    let sawBoundary = false;
    let cursor = 0;
    let sweepIdx = 0;

    // Reset per-step motion markers (especially liveActiveIdx/liveSecondaryIdx so Step 6
    // never inherits a stale highlight from Step 5!).
    this.liveActiveIdx.set(null);
    this.liveSecondaryIdx.set(null);
    this.liveSwapUp.set(null);
    this.liveSwapDown.set(null);
    this.livePulseIdx.set(null);
    this.liveWordIdx.set(-1);
    this.liveStatusNote.set(null);
    if (this.stepIndex() === 0) {
      this.liveItems.set(null);
      this.swapStepCursor = 0;
    }

    const onSpoken = (word: string, wordIdx: number) => {
      if (!this.isPlaying()) return;
      this.liveWordIdx.set(wordIdx);
      sweepIdx = this.driveMotionFromWord(word, wordIdx, words.length, sweepIdx);
    };

    this.fallbackWordTimer = setInterval(() => {
      if (sawBoundary || !this.isPlaying() || cursor >= words.length) {
        if (this.fallbackWordTimer !== null) {
          clearInterval(this.fallbackWordTimer);
          this.fallbackWordTimer = null;
        }
        return;
      }
      onSpoken(words[cursor], cursor);
      cursor++;
    }, stepMs);

    this.narrator.speak(
      step.voiceEn,
      () => {
        if (this.fallbackWordTimer !== null) {
          clearInterval(this.fallbackWordTimer);
          this.fallbackWordTimer = null;
        }
        if (!this.isPlaying()) return;
        if (this.stepIndex() < this.steps().length - 1) {
          this.stepIndex.update((i) => i + 1);
          this.runCurrentStep();
        } else {
          this.liveWordIdx.set(-1);
          this.isPlaying.set(false);
        }
      },
      (word, wordIdx) => {
        sawBoundary = true;
        onSpoken(word, wordIdx);
      },
    );
  }

  /**
   * Drives live cube movement across ALL 245 fallback questions as each
   * explanation word is spoken (with zero false result highlights).
   */
  private driveMotionFromWord(word: string, wordIdx: number, totalWords: number, sweepIdx: number): number {
    const p = this.parsed();
    const n = p.items.length;
    const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    const titleLower = this.question().title.toLowerCase();
    const isReverseLike = /\b(reverse|palindrome|mirror|rotate|swap)\b/.test(titleLower);

    // Non-array/string conceptual questions: pulse the formula card on key words
    if (n === 0 || (p.mode !== 'array' && p.mode !== 'string')) {
      if (/\b(start|loop|check|update|compare|swap|push|pop|result|return|output|done)\b/.test(clean)) {
        this.triggerStatusPulse();
      }
      return sweepIdx;
    }

    const st = this.currentStep();

    // Step 6 (final result): never hijack highlights with positional/comparison words!
    if (st.isFound) {
      if (/\b(return|output|answer|result|done|finally)\b/.test(clean)) {
        this.triggerStatusPulse();
      }
      return sweepIdx;
    }

    // Reverse / Swap motion: physically swap mirror pairs when action words are spoken!
    if (
      isReverseLike &&
      /\b(swap|swapping|exchange|flip|reverse|reversed|trade|mirror|symmetric|symmetrically)\b/.test(clean) &&
      n >= 2 &&
      !st.isFound
    ) {
      const pairCount = Math.floor(n / 2);
      if (this.swapStepCursor < pairCount) {
        const l = this.swapStepCursor;
        const r = n - 1 - this.swapStepCursor;
        const arr = [...(this.liveItems() ?? p.items)];
        const tmp = arr[l];
        arr[l] = arr[r];
        arr[r] = tmp;
        this.liveItems.set(arr);
        this.liveActiveIdx.set(l);
        this.liveSecondaryIdx.set(r);
        this.liveSwapUp.set(l);
        this.liveSwapDown.set(r);
        this.liveStatusNote.set(
          p.mode === 'string'
            ? `⚡ swap('${tmp}', '${arr[l]}') → "${arr.join('')}"`
            : `⚡ swap(${tmp}, ${arr[l]}) → [${arr.join(', ')}]`,
        );
        this.triggerStatusPulse();
        this.swapStepCursor++;
        if (this.swapClearTimer) clearTimeout(this.swapClearTimer);
        this.swapClearTimer = setTimeout(() => {
          this.liveSwapUp.set(null);
          this.liveSwapDown.set(null);
        }, 620);
        return sweepIdx;
      }
    }

    // Step 4 (Main loop): smoothly sweep active pointer across every element!
    if (st.codeHint === 'loop' && n >= 2) {
      const bucket = Math.min(n - 1, Math.floor((wordIdx / Math.max(1, totalWords)) * n));
      if (bucket !== sweepIdx || wordIdx === 0) {
        this.liveActiveIdx.set(bucket);
        this.liveSecondaryIdx.set(null);
        this.livePulseIdx.set(bucket);
        this.liveStatusNote.set(`Scanning index ${bucket} (value ${this.displayItems()[bucket]})`);
        this.clearPulseSoon();
        return bucket;
      }
      return sweepIdx;
    }

    // Positional/action cue words move pointers immediately
    if (/\b(left|first|start|begin|low|front)\b/.test(clean)) {
      this.liveActiveIdx.set(0);
      this.livePulseIdx.set(0);
      this.clearPulseSoon();
    } else if (/\b(right|last|end|high|back)\b/.test(clean)) {
      this.liveActiveIdx.set(n - 1);
      this.livePulseIdx.set(n - 1);
      this.clearPulseSoon();
    } else if (/\b(mid|middle|center|half)\b/.test(clean)) {
      const mid = Math.floor(n / 2);
      this.liveActiveIdx.set(mid);
      this.livePulseIdx.set(mid);
      this.clearPulseSoon();
    } else if (/\b(compare|check|greater|smaller|less|equal|match|condition|update|max|min)\b/.test(clean)) {
      const a = Math.min(n - 1, Math.max(0, this.effectiveActiveIndex() ?? 0));
      const b = n > 1 ? Math.min(n - 1, (a + 1) % n) : null;
      this.liveActiveIdx.set(a);
      this.liveSecondaryIdx.set(b);
      this.livePulseIdx.set(a);
      this.clearPulseSoon();
    } else if (/\b(return|output|answer|result|done|finally)\b/.test(clean)) {
      if (st.isFound) {
        this.liveActiveIdx.set(st.activeIndex);
        this.liveSecondaryIdx.set(null);
        this.triggerStatusPulse();
      }
    }

    return sweepIdx;
  }

  private clearPulseSoon(): void {
    if (this.pulseClearTimer) clearTimeout(this.pulseClearTimer);
    this.pulseClearTimer = setTimeout(() => {
      this.livePulseIdx.set(null);
    }, 420);
  }

  private triggerStatusPulse(): void {
    this.liveStatusPulse.set(true);
    setTimeout(() => this.liveStatusPulse.set(false), 380);
  }

  private parseSampleInput(raw: string): ParsedSample {
    const targetMatch = raw.match(/target\s*=\s*(-?\d+)/i);
    const target = targetMatch ? Number(targetMatch[1]) : null;
    const firstLine = raw.split('\n')[0];

    // 1. Numeric / decimal / null arrays (up to 16 items!)
    const arrMatch = raw.match(/\[\s*(-?\d+(?:\.\d+)?|null)(?:\s*,\s*(-?\d+(?:\.\d+)?|null)){1,15}\s*\]/i);
    if (arrMatch) {
      const items = arrMatch[0]
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim());
      return { mode: 'array', items, target, kindLabel: 'ARRAY TRACE' };
    }

    // 2. Binary strings in bit-manipulation questions (e.g. "binary: 11101" or "(1001)")
    const binMatch = raw.match(/(?:binary:\s*|\()([01]{3,12})\)?/i);
    if (binMatch && /\b(bit|binary|xor|set|flip|palindrome)\b/i.test(this.question().title)) {
      return { mode: 'string', items: binMatch[1].split(''), target, kindLabel: 'BINARY BITS' };
    }

    // 3. Quoted strings (up to 16 chars kept in full; longer trimmed cleanly with "…")
    const strMatch = firstLine.match(/["']([^"']{2,})["']/);
    if (strMatch) {
      const s = strMatch[1];
      const items = s.length <= 12 ? s.split('') : [...s.slice(0, 11).split(''), '…'];
      return {
        mode: 'string',
        items: items.map((ch) => (ch === ' ' ? '␣' : ch)),
        target,
        kindLabel: 'STRING TRACE',
      };
    }

    // 4. Linked-list arrow sequences (e.g. "3 -> 2 -> 0 -> -4")
    const llMatch = firstLine.match(/(-?\d+(?:\s*(?:->|→|<->)\s*-?\d+){1,7})/);
    if (llMatch) {
      const items = llMatch[1].split(/\s*(?:->|→|<->)\s*/).map((s) => s.trim());
      return { mode: 'tokens', items, target, kindLabel: 'LINKED LIST NODES' };
    }

    // 5. Stack / Queue / Heap / List operation sequences (keep max 5 so it always fits inside the box!)
    const ops = firstLine.match(/\b(?:push|pop|enqueue|enQueue|dequeue|insertHead|insertTail|insert|addNum|put|get|peek|top|front|Rear|getMin|findMedian)\([^)]*\)/g);
    if (ops && ops.length >= 2) {
      return { mode: 'tokens', items: ops.slice(0, 5), target, kindLabel: 'OPERATIONS' };
    }

    // 6. Digit-focused problems (sum of digits, reverse a number, Armstrong, addDigits)
    const digitNum = firstLine.match(/\bn\s*=\s*-?(\d{2,9})\b/i);
    if (digitNum && /\b(digit|reverse a number|armstrong|palindrome)\b/i.test(this.question().title)) {
      return { mode: 'string', items: digitNum[1].split(''), target, kindLabel: 'DIGITS TRACE' };
    }

    // 7. Sequence / DP / Recursion single parameter n (e.g. n = 5 → 1..5 or 0..5)
    const nMatch = firstLine.match(/^\s*n\s*=\s*(\d+)\s*$/i);
    if (nMatch) {
      const nVal = Number(nMatch[1]);
      if (nVal >= 2 && nVal <= 10) {
        const items = Array.from({ length: nVal }, (_, i) => String(i + 1));
        return { mode: 'tokens', items, target, kindLabel: `STEPS (n = ${nVal})` };
      }
    }

    // 8. Tuple / pair lists (e.g. [(0, 1), (0, 2), (1, 2), (2, 3)])
    const pairs = firstLine.match(/\(\s*-?\d+\s*,\s*-?\d+\s*\)/g);
    if (pairs && pairs.length >= 2) {
      return { mode: 'tokens', items: pairs.slice(0, 7).map((p) => p.replace(/\s+/g, '')), target, kindLabel: 'PAIRS / EDGES' };
    }

    // 9. Numeric arguments (e.g. "a = 48, b = 18", "n = 29, 25", "x = 16; x = 27")
    const nums = firstLine.match(/-?\d+(?:\.\d+)?/g);
    if (nums && nums.length >= 1) {
      return { mode: 'tokens', items: nums.slice(0, 8), target, kindLabel: 'VALUES TRACE' };
    }

    return { mode: 'none', items: [], target, kindLabel: this.topic().title.toUpperCase() };
  }

  protected onCustomDraftInput(ev: Event): void {
    this.customDraft.set((ev.target as HTMLInputElement).value);
    this.customError.set(null);
  }

  protected applyCustomInput(): void {
    const raw = this.customDraft().trim();
    if (!raw) {
      this.customError.set('Enter a string (e.g. level) or numbers (e.g. 10, 50, 20, 50).');
      return;
    }
    const base = this.parseSampleInput(this.question().sampleInput);
    let formatted = raw;
    let computedOut = 'custom input traced';
    const title = this.question().title.toLowerCase();

    if (base.mode === 'string') {
      const clean = raw.replace(/^["']|["']$/g, '').trim();
      if (clean.length < 2 || clean.length > 16) {
        this.customError.set('String must be 2 to 16 characters.');
        return;
      }
      formatted = `"${clean}"`;
      if (title.includes('reverse')) {
        computedOut = `"${clean.split('').reverse().join('')}"`;
      } else if (title.includes('palindrome')) {
        const rev = clean.toLowerCase().replace(/[^a-z0-9]/g, '');
        computedOut = String(rev === rev.split('').reverse().join(''));
      } else if (title.includes('duplicate')) {
        computedOut = `"${Array.from(new Set(clean.split(''))).join('')}"`;
      } else if (title.includes('vowel')) {
        const v = (clean.match(/[aeiou]/gi) ?? []).length;
        const c = (clean.match(/[a-z]/gi) ?? []).length - v;
        computedOut = `Vowels: ${v}, Consonants: ${c}`;
      } else {
        computedOut = `length=${clean.length}`;
      }
    } else {
      const stripped = raw.replace(/^\s*\[|\]\s*$/g, '');
      const parts = stripped.split(/[,\s]+/).filter(Boolean);
      const nums = parts.map(Number);
      if (nums.length < 2 || nums.length > 12 || nums.some((n) => Number.isNaN(n))) {
        this.customError.set('Enter 2 to 12 valid numbers (e.g. 10, 50, 20, 50).');
        return;
      }
      formatted = `[${nums.join(', ')}]`;
      if (title.includes('second largest')) {
        const uniq = Array.from(new Set(nums)).sort((a, b) => b - a);
        computedOut = uniq.length >= 2 ? String(uniq[1]) : '-1';
      } else if (title.includes('largest') && title.includes('smallest')) {
        computedOut = `Min: ${Math.min(...nums)}, Max: ${Math.max(...nums)}`;
      } else if (title.includes('reverse')) {
        computedOut = `[${[...nums].reverse().join(', ')}]`;
      } else if (title.includes('sorted') && title.includes('check')) {
        const sorted = nums.every((v, i) => i === 0 || v >= nums[i - 1]);
        computedOut = String(sorted);
      } else if (title.includes('sort')) {
        computedOut = `[${[...nums].sort((a, b) => a - b).join(', ')}]`;
      } else if (title.includes('sum')) {
        computedOut = String(nums.reduce((a, b) => a + b, 0));
      } else if (title.includes('max')) {
        computedOut = String(Math.max(...nums));
      } else if (title.includes('min')) {
        computedOut = String(Math.min(...nums));
      } else {
        computedOut = `n=${nums.length}`;
      }
    }

    this.stopAll();
    this.resetLiveMotion();
    this.customError.set(null);
    this.customOverride.set({ raw: formatted, output: computedOut });
    this.stepIndex.set(0);
  }

  protected clearCustomInput(): void {
    this.stopAll();
    this.resetLiveMotion();
    this.customOverride.set(null);
    this.customDraft.set('');
    this.customError.set(null);
    this.stepIndex.set(0);
  }

  private buildSteps(): QuestionStep[] {
    const dpp = this.dpPreset();
    if (dpp) {
      return dpp.steps.map((s) => ({
        label: s.label, formula: s.formula, voiceEn: s.narration, voiceHinglish: s.narration,
        codeWhat: s.codeWhat, codeHow: s.codeHow, activeIndex: null, secondaryIndex: null,
        dimmedIndices: [], isFound: Boolean(s.isFinal), codeHint: s.isFinal ? 'done' : 'check',
      }));
    }
    const hpp = this.heapPreset();
    if (hpp) {
      return hpp.steps.map((s) => ({
        label: s.label, formula: s.formula, voiceEn: s.narration, voiceHinglish: s.narration,
        codeWhat: s.codeWhat, codeHow: s.codeHow, activeIndex: null, secondaryIndex: null,
        dimmedIndices: [], isFound: Boolean(s.isFinal), codeHint: s.isFinal ? 'done' : 'check',
      }));
    }
    const grp = this.graphPreset();
    if (grp) {
      return grp.steps.map((s) => ({
        label: s.label, formula: s.formula, voiceEn: s.narration, voiceHinglish: s.narration,
        codeWhat: s.codeWhat, codeHow: s.codeHow, activeIndex: null, secondaryIndex: null,
        dimmedIndices: [], isFound: Boolean(s.isFinal), codeHint: s.isFinal ? 'done' : 'check',
      }));
    }
    const llp = this.llPreset();
    if (llp) {
      return llp.steps.map((s) => ({
        label: s.label, formula: s.formula, voiceEn: s.narration, voiceHinglish: s.narration,
        codeWhat: s.codeWhat, codeHow: s.codeHow, activeIndex: null, secondaryIndex: null,
        dimmedIndices: [], isFound: Boolean(s.isFinal), codeHint: s.isFinal ? 'done' : 'check',
      }));
    }
    const sqp = this.sqPreset();
    if (sqp) {
      return sqp.steps.map((s) => ({
        label: s.label,
        formula: s.formula,
        voiceEn: s.narration,
        voiceHinglish: s.narration,
        codeWhat: s.codeWhat,
        codeHow: s.codeHow,
        activeIndex: null,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: Boolean(s.isFinal),
        codeHint: s.isFinal ? 'done' : 'check',
      }));
    }
    const tp = this.treePreset();
    if (tp) {
      return tp.steps.map((s) => ({
        label: s.label,
        formula: s.formula,
        voiceEn: s.narration,
        voiceHinglish: s.narration,
        codeWhat: s.codeWhat,
        codeHow: s.codeHow,
        activeIndex: null,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: Boolean(s.isFinal),
        codeHint: s.isFinal ? 'done' : 'check',
      }));
    }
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

    // Honest 6-step mentor-style walkthrough for remaining questions:
    // NEVER highlight an arbitrary index (like lastIdx or midIdx) as the answer!
    const firstIdx = n > 0 ? 0 : null;
    const secondIdx = n > 1 ? 1 : firstIdx;
    const lastIdx = n > 1 ? n - 1 : firstIdx;
    const activeOutput = this.customOverride()?.output ?? q.sampleOutput;
    const activeInput = this.customOverride()?.raw ?? q.sampleInput;
    const resultIdx = this.resolveExactResultIndex(p, q.title, activeOutput);
    const c = this.concept();
    const lines = this.codeLines();
    const mainSetupLine = lines.find((l) => /int |vector<|map|set|deque|queue|stack|low|left|ans|res|max|min|sum|dp/i.test(l))?.trim() ?? 'Initialize variables';
    const mainLoopLine = lines.find((l) => /\b(for|while)\b/.test(l))?.trim() ?? 'Traverse the input';
    const mainCheckLine = lines.find((l) => /\b(if|else|swap|push|append|put)\b/.test(l))?.trim() ?? 'Apply core update rule';
    const mainReturnLine = lines.find((l) => /\b(return|print|cout|println)\b/.test(l))?.trim() ?? 'Return final answer';
    const isDualPtr = t.id === 'two-pointers' || t.id === 'strings';

    return [
      {
        label: '1. Real Example & Target Output',
        formula:
          p.mode === 'array' && p.items.length > 0
            ? `arr = [${p.items.join(', ')}] → ${activeOutput}`
            : p.mode === 'string' && p.items.length > 0
              ? `s = "${p.items.join('')}" → ${activeOutput}`
              : `${activeInput} → ${activeOutput}`,
        voiceEn: `Start with our example: ${activeInput}. The answer we want is ${activeOutput}. ${q.explanation}`,
        voiceHinglish: '',
        codeWhat:
          p.mode === 'array' && p.items.length > 0
            ? `Input: arr = [${p.items.join(', ')}]. Target output: ${activeOutput}.`
            : `Input: ${activeInput}. Target output: ${activeOutput}.`,
        codeHow: `Tracing concrete values like ${p.items.length ? p.items[0] : q.sampleInput} keeps every index and edge case clear before writing code.`,
        activeIndex: firstIdx,
        secondaryIndex: isDualPtr ? lastIdx : null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'setup',
      },
      {
        label: `2. Why ${t.title} Works Here`,
        formula: `${c.headline} → target ${q.timeComplexity}`,
        voiceEn: `Why use ${t.title} for this problem? ${c.takeawayEn} Instead of doing redundant nested work, this pattern organizes our traversal cleanly so we reach ${activeOutput} in ${q.timeComplexity} time.`,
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
        formula: `Core check: ${mainCheckLine}`,
        voiceEn: `Here is the most important line in the entire solution: ${mainCheckLine}. At each element, this condition decides whether to update our best answer, move a pointer, or store state for later.`,
        voiceHinglish: '',
        codeWhat: `Execute the core rule: ${mainCheckLine}`,
        codeHow: `This single decision maintains the problem invariant at every step so when the loop finishes, our tracked state holds the exact right answer.`,
        activeIndex: null,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: false,
        codeHint: 'check',
      },
      {
        label: `6. Final Output & Complexity`,
        formula: `Done ✓ Output: ${activeOutput} · Time ${q.timeComplexity} · Space ${q.spaceComplexity}`,
        voiceEn: `Finally, return the answer: ${activeOutput}. Why is this solution interview-ready? It runs in ${q.timeComplexity} time and uses ${q.spaceComplexity} extra space, cleanly handling boundary cases like empty inputs, single items, and extreme values.`,
        voiceHinglish: '',
        codeWhat: `Emit the final result with: ${mainReturnLine} → ${activeOutput}`,
        codeHow: `Time complexity is ${q.timeComplexity} from the traversal pattern, and extra space is ${q.spaceComplexity} for the helper variables or structures used.`,
        activeIndex: resultIdx,
        secondaryIndex: null,
        dimmedIndices: [],
        isFound: true,
        codeHint: 'done',
      },
    ];
  }

  /**
   * Returns a result index ONLY when the output unambiguously identifies a single element
   * in the parsed input array (prevents highlighting wrong elements like the last index).
   */
  private resolveExactResultIndex(p: ParsedSample, title: string, sampleOutput: string): number | null {
    if (p.mode !== 'array' || p.items.length === 0) return null;
    const trimmed = sampleOutput.trim();
    const numMatch = trimmed.match(/^-?\d+$/);
    if (!numMatch) return null;
    const val = numMatch[0];
    const t = title.toLowerCase();

    // Never treat aggregate counts/sums/lengths/distances as an element value.
    if (/\b(count|sum|product|length|size|distance|steps|ways|profit|area|difference|xor|avg|average|total|number of|how many|frequency|depth|height|diameter|perimeter|missing|moves|swaps|operations|cost|water)\b/.test(t)) {
      return null;
    }

    // Direct value-selection problems: highlight only when that value occurs uniquely.
    if (/\b(second largest|second smallest|largest|smallest|maximum|minimum|max element|min element|majority element|single number|unique element|kth largest|kth smallest|duplicate)\b/.test(t)) {
      const matches: number[] = [];
      p.items.forEach((item, idx) => {
        if (item.trim() === val) matches.push(idx);
      });
      return matches.length === 1 ? matches[0] : null;
    }

    // Index-returning search problems: validate bounds.
    if (/\b(index of|find the index|binary search|search insert|peak element)\b/.test(t)) {
      const idx = Number(val);
      return Number.isInteger(idx) && idx >= 0 && idx < p.items.length ? idx : null;
    }

    return null;
  }
}
