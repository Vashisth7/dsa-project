import {
  Component,
  ElementRef,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Problem, Topic } from '../../../data/dsa-data';

interface WalkthroughFrame {
  title: string;
  detail: string;
  memory: string[];
  activeIndex: number | null;
  mapEntries: string[];
  arrayValues: number[];
  grid: number[][];
  activeCell: string | null;
}

interface DiagramNode {
  label: string;
  value: string;
}

@Component({
  selector: 'dsa-memory-walkthrough',
  standalone: true,
  template: `
    <section class="memory-walkthrough" [attr.aria-labelledby]="'walkthrough-' + problem().id">
      <header class="walkthrough-header">
        <div>
          <p class="walkthrough-eyebrow">VISUAL EXPLANATION</p>
          <h5 [id]="'walkthrough-' + problem().id">How {{ problem().title }} works in memory</h5>
        </div>
        <span class="walkthrough-step-count">STEP {{ stepIndex() + 1 }} / {{ frames().length }}</span>
      </header>

      <div class="walkthrough-stage" aria-live="polite">
        @if (isTwoSum() || isBinarySearch()) {
          <div class="memory-label">{{ isTwoSum() ? 'ARRAY · nums' : 'SORTED ARRAY · nums' }}</div>
          <div class="memory-array" aria-label="Array memory cells">
            @for (value of frame().arrayValues; track $index) {
              <div class="memory-cell" [class.active]="frame().activeIndex === $index">
                <span class="cell-index">{{ $index }}</span>
                <strong>{{ value }}</strong>
              </div>
            }
          </div>
          <div class="memory-registers">
            @for (entry of frame().memory; track $index) {
              <div class="memory-register">
                <span>{{ entry.split(':')[0] }}</span>
                <strong>{{ entry.split(':').slice(1).join(':') }}</strong>
              </div>
            }
          </div>
          @if (isTwoSum()) {
            <div class="memory-label map-label">HASH MAP · value → index</div>
            <div class="memory-map">
              @if (frame().mapEntries.length) {
                @for (entry of frame().mapEntries; track entry) {
                  <span class="map-entry">{{ entry }}</span>
                }
              } @else {
                <span class="map-empty">empty</span>
              }
            </div>
          }
        } @else if (isFloodFill()) {
          <div class="memory-label">IMAGE · row × column</div>
          <div class="memory-grid" aria-label="Flood fill image memory cells">
            @for (row of frame().grid; track $index; let rowIndex = $index) {
              @for (value of row; track $index; let columnIndex = $index) {
                <div
                  class="grid-cell"
                  [class.filled]="value === 2"
                  [class.active]="frame().activeCell === rowIndex + ',' + columnIndex"
                >
                  {{ value }}
                </div>
              }
            }
          </div>
          <div class="memory-registers">
            @for (entry of frame().memory; track $index) {
              <div class="memory-register">
                <span>{{ entry.split(':')[0] }}</span>
                <strong>{{ entry.split(':').slice(1).join(':') }}</strong>
              </div>
            }
          </div>
        } @else {
          <div
            class="memory-diagram"
            role="img"
            [attr.aria-label]="'Memory flow for ' + problem().title + ': input, pattern, current step, and explanation'"
          >
            @for (node of diagramNodes(); track node.label; let index = $index) {
              <div class="memory-diagram-node" [class.active]="index === stepIndex()">
                <span class="diagram-node-index">0{{ index + 1 }}</span>
                <span class="diagram-node-label">{{ node.label }}</span>
                <strong>{{ node.value }}</strong>
              </div>
            }
          </div>
          <div class="concept-progress" aria-hidden="true">
            @for (item of frames(); track $index) {
              <span [class.reached]="$index <= stepIndex()"></span>
            }
          </div>
        }
      </div>

      <div class="walkthrough-caption">
        <span class="caption-index">{{ (stepIndex() + 1).toString().padStart(2, '0') }}</span>
        <div>
          <strong>{{ frame().title }}</strong>
          <p>{{ frame().detail }}</p>
        </div>
      </div>

      <div class="walkthrough-controls">
        <div class="step-controls">
          <button type="button" class="walkthrough-button" (click)="previous()" [disabled]="stepIndex() === 0">
            Previous
          </button>
          <button
            type="button"
            class="walkthrough-button primary"
            (click)="togglePlayback()"
            [attr.aria-label]="isPlaying() ? 'Pause walkthrough' : 'Play walkthrough'"
          >
            {{ isPlaying() ? 'Pause' : stepIndex() === frames().length - 1 ? 'Replay' : 'Play' }}
          </button>
          <button
            type="button"
            class="walkthrough-button"
            (click)="next()"
            [disabled]="stepIndex() === frames().length - 1"
          >
            Next
          </button>
        </div>
        @if (canExportVideo()) {
          <button
            type="button"
            class="walkthrough-button export-button"
            (click)="exportDemoVideo()"
            [disabled]="isExporting()"
          >
            {{ isExporting() ? 'Recording…' : 'Download demo video' }}
          </button>
        }
      </div>
      @if (exportError()) {
        <p class="walkthrough-error" role="alert">{{ exportError() }}</p>
      }

      <canvas #videoCanvas class="video-canvas" width="960" height="540" aria-hidden="true"></canvas>
    </section>
  `,
  styles: `
    :host {
      display: block;
      margin: 20px 0;
    }

    .memory-walkthrough {
      padding: 18px;
      border: 1px solid #34343e;
      border-radius: 12px;
      background: linear-gradient(140deg, #19191f, #131317);
      color: #ededed;
    }

    .walkthrough-header,
    .walkthrough-controls,
    .step-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .walkthrough-eyebrow,
    .memory-label {
      margin: 0 0 6px;
      color: #9999a5;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 1.2px;
    }

    .walkthrough-header h5 {
      margin: 0;
      font-size: 15px;
      font-weight: 650;
    }

    .walkthrough-step-count {
      flex: 0 0 auto;
      color: #a7a7b3;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10px;
    }

    .walkthrough-stage {
      min-height: 150px;
      margin-top: 16px;
      padding: 16px;
      border: 1px solid #2a2a32;
      border-radius: 10px;
      background: #101014;
    }

    .memory-array,
    .memory-registers,
    .memory-map {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .memory-grid {
      display: grid;
      width: max-content;
      grid-template-columns: repeat(3, 42px);
      gap: 5px;
    }

    .grid-cell {
      display: grid;
      width: 42px;
      height: 42px;
      place-items: center;
      border: 1px solid #373740;
      border-radius: 7px;
      background: #383840;
      color: #ededed;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 13px;
      transition: background 180ms ease, box-shadow 180ms ease;
    }

    .grid-cell.filled {
      background: #5558da;
    }

    .grid-cell.active {
      box-shadow: 0 0 0 2px #a5a6ff;
    }

    .memory-cell {
      position: relative;
      display: grid;
      width: 48px;
      height: 48px;
      place-items: center;
      border: 1px solid #363640;
      border-radius: 8px;
      background: #1b1b22;
      transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;
    }

    .memory-cell.active {
      transform: translateY(-3px);
      border-color: #8587ff;
      background: #282943;
      box-shadow: 0 0 18px #6366f133;
    }

    .memory-cell strong {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 14px;
    }

    .cell-index {
      position: absolute;
      top: 3px;
      left: 5px;
      color: #777783;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 8px;
    }

    .memory-registers {
      margin-top: 12px;
    }

    .memory-register,
    .map-entry {
      display: grid;
      gap: 3px;
      padding: 7px 9px;
      border: 1px solid #30303a;
      border-radius: 7px;
      background: #1a1a21;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10px;
    }

    .memory-register span,
    .map-empty {
      color: #92929e;
      font-size: 9px;
    }

    .map-label {
      margin-top: 13px;
    }

    .map-entry {
      color: #b7b7ff;
    }

    .concept-memory {
      display: flex;
      max-width: 600px;
      align-items: flex-start;
      gap: 12px;
      margin: 7px auto;
      padding: 16px;
      border: 1px solid #343442;
      border-radius: 10px;
      background: #191920;
    }

    .concept-memory-icon {
      display: grid;
      width: 34px;
      height: 34px;
      flex: 0 0 auto;
      place-items: center;
      border-radius: 9px;
      background: #6366f126;
      color: #a5a6ff;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
    }

    .concept-memory-content {
      display: grid;
      gap: 6px;
    }

    .concept-memory-content > span {
      color: #92929e;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .concept-memory-content strong {
      font-size: 13px;
    }

    .concept-memory-content p {
      margin: 0;
      color: #b2b2bd;
      font-size: 12px;
      line-height: 1.5;
    }

    .memory-diagram {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
      align-items: stretch;
      margin: 8px 0;
    }

    .memory-diagram-node {
      position: relative;
      display: grid;
      min-width: 0;
      min-height: 106px;
      align-content: start;
      gap: 8px;
      padding: 11px;
      border: 1px solid #34343e;
      border-radius: 9px;
      background: #19191f;
      transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;
    }

    .memory-diagram-node:not(:last-child)::after {
      position: absolute;
      top: 50%;
      right: -15px;
      width: 10px;
      height: 10px;
      border-top: 1px solid #7779f5;
      border-right: 1px solid #7779f5;
      content: '';
      transform: translateY(-50%) rotate(45deg);
    }

    .memory-diagram-node.active {
      transform: translateY(-3px);
      border-color: #7779f5;
      background: #242439;
      box-shadow: 0 0 18px #6366f122;
    }

    .diagram-node-index,
    .diagram-node-label {
      color: #a5a6ff;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 9px;
      font-weight: 650;
      letter-spacing: 0.35px;
    }

    .diagram-node-index {
      color: #7d7d8a;
    }

    .memory-diagram-node strong {
      display: -webkit-box;
      overflow: hidden;
      color: #d9d9e3;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.45;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
    }

    .concept-progress {
      display: flex;
      gap: 5px;
      margin-top: 15px;
    }

    .concept-progress span {
      height: 3px;
      flex: 1;
      border-radius: 3px;
      background: #32323b;
    }

    .concept-progress span.reached {
      background: #7779f5;
    }

    @media (max-width: 600px) {
      .memory-diagram {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .memory-diagram-node {
        min-height: 88px;
      }

      .memory-diagram-node:not(:last-child)::after {
        display: none;
      }
    }

    .walkthrough-caption {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-top: 15px;
    }

    .caption-index {
      color: #a5a6ff;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
    }

    .walkthrough-caption strong {
      font-size: 12px;
    }

    .walkthrough-caption p {
      margin: 4px 0 0;
      color: #aaaab5;
      font-size: 12px;
      line-height: 1.55;
    }

    .walkthrough-controls {
      flex-wrap: wrap;
      justify-content: flex-start;
      margin-top: 15px;
    }

    .step-controls {
      justify-content: flex-start;
    }

    .walkthrough-button {
      min-height: 34px;
      padding: 0 10px;
      border: 1px solid #373740;
      border-radius: 7px;
      background: #1c1c23;
      color: #e6e6ec;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
    }

    .walkthrough-button.primary {
      border-color: #6366f1;
      background: #5558da;
      color: white;
    }

    .walkthrough-button:hover:not(:disabled) {
      border-color: #8587ff;
    }

    .walkthrough-button:disabled {
      cursor: not-allowed;
      opacity: 0.45;
    }

    .walkthrough-error {
      margin: 10px 0 0;
      color: #ff9a9a;
      font-size: 12px;
    }

    .video-canvas {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }

  `,
})
export class MemoryWalkthroughComponent implements OnChanges, OnDestroy {
  readonly topic = input.required<Topic>();
  readonly problem = input.required<Problem>();
  protected readonly stepIndex = signal(0);
  protected readonly isPlaying = signal(false);
  protected readonly isExporting = signal(false);
  protected readonly exportError = signal('');
  protected readonly frames = computed(() => this.createFrames());
  protected readonly frame = computed(() => this.frames()[this.stepIndex()] ?? this.frames()[0]);
  protected readonly diagramNodes = computed<DiagramNode[]>(() => {
    const topicLabels: Record<string, string[]> = {
      arrays: ['ARRAY INPUT', 'INDEX', 'CURRENT VALUE', 'RESULT'],
      strings: ['STRING', 'CHAR INDEX', 'MATCH STATE', 'RESULT'],
      hashing: ['KEY', 'HASH', 'BUCKET', 'LOOKUP'],
      'two-pointers': ['LEFT POINTER', 'CANDIDATE', 'RIGHT POINTER', 'BEST RESULT'],
      'sliding-window': ['WINDOW START', 'WINDOW END', 'WINDOW STATE', 'BEST WINDOW'],
      'linked-lists': ['HEAD', 'CURRENT NODE', 'NEXT POINTER', 'NEW HEAD'],
      'stacks-queues': ['INPUT', 'TOP / FRONT', 'PUSH / POP', 'OUTPUT'],
      'binary-search': ['LOW', 'MID', 'HIGH', 'SEARCH RANGE'],
      trees: ['ROOT', 'CURRENT NODE', 'CHILD NODES', 'RETURN VALUE'],
      graphs: ['QUEUE / STACK', 'CURRENT VERTEX', 'VISITED SET', 'NEIGHBORS'],
      backtracking: ['CHOICE', 'CURRENT PATH', 'RECURSION', 'UNDO'],
      'dynamic-programming': ['BASE CASE', 'DP STATE', 'TRANSITION', 'ANSWER'],
    };
    const labels = topicLabels[this.topic().id] ?? [
      'INPUT',
      'PATTERN',
      'CURRENT STEP',
      'MEMORY / DECISION',
    ];

    return labels.map((label, index) => ({
      label,
      value:
        index === 0
          ? this.problem().title
          : index === 1
            ? this.topic().pattern
            : index === 2
              ? this.frame().title
              : this.problem().complexity,
    }));
  });
  protected readonly isTwoSum = computed(() => this.problem().id === 'arrays-1');
  protected readonly isBinarySearch = computed(() => this.problem().id === 'binary-search-1');
  protected readonly isFloodFill = computed(() => this.problem().id === 'graphs-2');
  protected readonly canExportVideo = computed(
    () =>
      typeof MediaRecorder !== 'undefined' &&
      MediaRecorder.isTypeSupported('video/webm') &&
      typeof HTMLCanvasElement !== 'undefined' &&
      'captureStream' in HTMLCanvasElement.prototype &&
      ['arrays-1', 'binary-search-1', 'graphs-2'].includes(this.problem().id),
  );
  private readonly videoCanvas = viewChild.required<ElementRef<HTMLCanvasElement>>('videoCanvas');
  private playbackTimer: ReturnType<typeof setInterval> | undefined;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['problem'] && !changes['problem'].firstChange) {
      this.stopPlayback();
      this.stepIndex.set(0);
    }
  }

  ngOnDestroy(): void {
    this.stopPlayback();
  }

  protected previous(): void {
    this.stopPlayback();
    this.stepIndex.update((index) => Math.max(0, index - 1));
  }

  protected next(): void {
    this.stopPlayback();
    this.stepIndex.update((index) => Math.min(this.frames().length - 1, index + 1));
  }

  protected togglePlayback(): void {
    if (this.isPlaying()) {
      this.stopPlayback();
      return;
    }

    if (this.stepIndex() === this.frames().length - 1) this.stepIndex.set(0);
    this.isPlaying.set(true);
    this.playbackTimer = setInterval(() => {
      if (this.stepIndex() >= this.frames().length - 1) {
        this.stopPlayback();
      } else {
        this.stepIndex.update((index) => index + 1);
      }
    }, 1700);
  }

  protected async exportDemoVideo(): Promise<void> {
    if (!this.canExportVideo() || this.isExporting()) return;

    const canvas = this.videoCanvas().nativeElement;
    const context = canvas.getContext('2d');
    if (!context) {
      this.exportError.set('Your browser could not prepare the demo video.');
      return;
    }

    this.stopPlayback();
    this.isExporting.set(true);
    this.exportError.set('');
    const stream = canvas.captureStream(24);
    const chunks: BlobPart[] = [];

    try {
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const completed = new Promise<Blob>((resolve, reject) => {
        recorder.ondataavailable = (event) => {
          if (event.data.size) chunks.push(event.data);
        };
        recorder.onerror = () => reject(new Error('The browser could not record the demo.'));
        recorder.onstop = () => resolve(new Blob(chunks, { type: 'video/webm' }));
      });

      recorder.start();
      for (let index = 0; index < this.frames().length; index++) {
        this.drawVideoFrame(context, index);
        await new Promise<void>((resolve) => setTimeout(resolve, 1350));
      }
      recorder.stop();
      const video = await completed;
      const url = URL.createObjectURL(video);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${this.problem().id}-memory-walkthrough.webm`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      this.exportError.set(
        error instanceof Error ? error.message : 'The demo video could not be created.',
      );
    } finally {
      for (const track of stream.getTracks()) track.stop();
      this.isExporting.set(false);
    }
  }

  private stopPlayback(): void {
    if (this.playbackTimer !== undefined) clearInterval(this.playbackTimer);
    this.playbackTimer = undefined;
    this.isPlaying.set(false);
  }

  private createFrames(): WalkthroughFrame[] {
    const problem = this.problem();
    if (problem.id === 'arrays-1') {
      return [
        {
          title: 'Create the lookup table',
          detail: 'Start with an empty hash map. Each key will be a number already visited.',
          memory: ['nums: [2, 7, 11, 15]', 'target: 9', 'seen: {}'],
          activeIndex: null,
          mapEntries: [],
          arrayValues: [2, 7, 11, 15],
          grid: [],
          activeCell: null,
        },
        {
          title: 'Read index 0',
          detail: 'Read 2. The complement is 9 − 2 = 7; it is not in the map, so store 2 → 0.',
          memory: ['i: 0', 'value: 2', 'complement: 7', 'seen: {2 → 0}'],
          activeIndex: 0,
          mapEntries: ['2 → 0'],
          arrayValues: [2, 7, 11, 15],
          grid: [],
          activeCell: null,
        },
        {
          title: 'Read index 1',
          detail: 'Read 7. Its complement is 2, which is already in the map at index 0.',
          memory: ['i: 1', 'value: 7', 'complement: 2', 'lookup: 2 → index 0'],
          activeIndex: 1,
          mapEntries: ['2 → 0'],
          arrayValues: [2, 7, 11, 15],
          grid: [],
          activeCell: null,
        },
        {
          title: 'Return the answer',
          detail: 'The two stored indices are [0, 1]. The input array stays unchanged; the map used extra memory.',
          memory: ['result: [0, 1]', 'values: 2 + 7 = 9', 'seen: {2 → 0}'],
          activeIndex: 1,
          mapEntries: ['2 → 0'],
          arrayValues: [2, 7, 11, 15],
          grid: [],
          activeCell: null,
        },
      ];
    }

    if (problem.id === 'binary-search-1') {
      return [
        {
          title: 'Set the search interval',
          detail: 'Start with the full sorted array. low = 0, high = 5, so mid = 2 and nums[mid] = 3.',
          memory: ['target: 9', 'low: 0 · high: 5', 'mid: 2 · nums[mid]: 3'],
          activeIndex: 2,
          mapEntries: [],
          arrayValues: [-1, 0, 3, 5, 9, 12],
          grid: [],
          activeCell: null,
        },
        {
          title: 'Discard the left half',
          detail: '3 is less than 9. Values at and left of mid cannot be the answer; move low to 3.',
          memory: ['target: 9', 'low: 3 · high: 5', 'mid: 4 · nums[mid]: 9'],
          activeIndex: 4,
          mapEntries: [],
          arrayValues: [-1, 0, 3, 5, 9, 12],
          grid: [],
          activeCell: null,
        },
        {
          title: 'Find the target',
          detail: 'nums[4] equals 9, so return index 4. The search used constant extra memory.',
          memory: ['target: 9', 'low: 3 · high: 5', 'result: index 4'],
          activeIndex: 4,
          mapEntries: [],
          arrayValues: [-1, 0, 3, 5, 9, 12],
          grid: [],
          activeCell: null,
        },
      ];
    }

    if (problem.id === 'graphs-2') {
      return [
        {
          title: 'Initialize the queue',
          detail: 'The start cell (1,1) has color 1. Change it to 2 immediately so it cannot be queued twice.',
          memory: ['queue: [(1,1)]', 'old color: 1', 'new color: 2'],
          activeIndex: null,
          mapEntries: [],
          arrayValues: [],
          grid: [[1, 1, 1], [1, 2, 0], [1, 0, 1]],
          activeCell: '1,1',
        },
        {
          title: 'Visit neighboring cells',
          detail: 'BFS checks the start cell’s neighbors. Matching 1s are recolored and added to the queue.',
          memory: ['queue: [(0,1), (1,0)]', 'visited: {(1,1), (0,1), (1,0)}', 'image cells: 2'],
          activeIndex: null,
          mapEntries: [],
          arrayValues: [],
          grid: [[1, 2, 1], [2, 2, 0], [1, 0, 1]],
          activeCell: '1,0',
        },
        {
          title: 'Expand the connected region',
          detail: 'Each queued cell adds only adjacent cells with the original color. The isolated bottom-right 1 is untouched.',
          memory: ['queue: [(2,0), (0,2), (0,0)]', 'visited prevents repeats', 'isolated cell: image[2][2] = 1'],
          activeIndex: null,
          mapEntries: [],
          arrayValues: [],
          grid: [[2, 2, 2], [2, 2, 0], [2, 0, 1]],
          activeCell: '0,2',
        },
        {
          title: 'Finish the fill',
          detail: 'The queue is empty. The connected region is 2; cells outside that region keep their original values.',
          memory: ['queue: []', 'result: [[2,2,2],[2,2,0],[2,0,1]]', 'extra memory: queue + visited cells'],
          activeIndex: null,
          mapEntries: [],
          arrayValues: [],
          grid: [[2, 2, 2], [2, 2, 0], [2, 0, 1]],
          activeCell: null,
        },
      ];
    }

    return problem.explanationSteps.map((step, index) => ({
      title: step.title,
      detail: step.detail,
      memory: [
        `PATTERN · ${this.topic().name}`,
        step.title,
        step.detail,
      ],
      activeIndex: null,
      mapEntries: [],
      arrayValues: [],
      grid: [],
      activeCell: null,
    }));
  }

  private drawVideoFrame(context: CanvasRenderingContext2D, index: number): void {
    const canvas = context.canvas;
    const frame = this.frames()[index];
    context.fillStyle = '#0a0a0b';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#8b8b94';
    context.font = '600 18px Inter, sans-serif';
    context.fillText('LEARNBYDOING · MEMORY WALKTHROUGH', 56, 64);
    context.fillStyle = '#ededed';
    context.font = '700 34px Inter, sans-serif';
    context.fillText(this.problem().title, 56, 126);
    context.fillStyle = '#92929e';
    context.font = '500 16px Inter, sans-serif';
    context.fillText(`Step ${index + 1} of ${this.frames().length} · ${frame.title}`, 56, 174);

    if (this.isTwoSum() || this.isBinarySearch()) {
      this.frame().arrayValues.forEach((value, cellIndex) => {
        const x = 56 + cellIndex * 100;
        context.fillStyle = frame.activeIndex === cellIndex ? '#6366f1' : '#1f1f25';
        context.fillRect(x, 222, 76, 64);
        context.fillStyle = '#ededed';
        context.font = '600 24px "JetBrains Mono", monospace';
        context.fillText(String(value), x + 24, 261);
      });
    } else if (this.isFloodFill()) {
      frame.grid.forEach((row, rowIndex) => {
        row.forEach((value, columnIndex) => {
          const x = 56 + columnIndex * 76;
          const y = 222 + rowIndex * 76;
          context.fillStyle = value === 2 ? '#6366f1' : value === 1 ? '#454550' : '#1f1f25';
          context.fillRect(x, y, 60, 60);
          context.fillStyle = '#ededed';
          context.font = '600 22px "JetBrains Mono", monospace';
          context.fillText(String(value), x + 23, y + 38);
        });
      });
    }

    context.fillStyle = '#a5a6ff';
    context.font = '600 17px "JetBrains Mono", monospace';
    frame.memory.slice(0, 3).forEach((line, lineIndex) => {
      context.fillText(line, 56, 348 + lineIndex * 35);
    });
    context.fillStyle = '#c6c6d0';
    context.font = '400 17px Inter, sans-serif';
    this.wrapCanvasText(context, frame.detail, 56, 480, 840, 25);
  }

  private wrapCanvasText(
    context: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number,
  ): void {
    const words = text.split(' ');
    let line = '';
    let lineNumber = 0;
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (context.measureText(next).width > maxWidth && line) {
        context.fillText(line, x, y + lineNumber++ * lineHeight);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) context.fillText(line, x, y + lineNumber * lineHeight);
  }
}
