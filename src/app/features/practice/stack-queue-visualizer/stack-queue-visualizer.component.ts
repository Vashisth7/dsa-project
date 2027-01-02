import { Component, computed, effect, input, signal, untracked } from '@angular/core';
import { SqItem, SqVisualPreset, SqVisualStep } from '../../../data/stack-queue-visuals';

@Component({
  selector: 'dsa-stack-queue-visualizer',
  standalone: true,
  template: `
    <div class="sq-wrap">
      <div class="sq-head">
        <div class="sq-title-col">
          <span class="sq-kicker">{{ kickerText() }}</span>
          <strong class="sq-title">{{ preset().title }}</strong>
        </div>
        <div class="sq-vars">
          @for (entry of varEntries(); track entry.key) {
            <span class="sq-chip" [class.final]="step().isFinal">
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value }}</strong>
            </span>
          }
        </div>
      </div>

      <!-- Optional compact input scan strip -->
      @if (step().inputItems?.length) {
        <div class="sq-strip">
          <span class="sq-strip-lbl">{{ step().inputLabel || 'Input' }}</span>
          <div class="sq-strip-items">
            @for (it of step().inputItems; track $index) {
              <span
                class="sq-tok"
                [class.active]="it.state === 'active'"
                [class.done]="it.state === 'done'"
                [class.error]="it.state === 'error'"
              >
                {{ it.value }}
              </span>
            }
          </div>
        </div>
      }

      <!-- Main Structure Stage (always fits cleanly inside box!) -->
      <div class="sq-stage">
        @switch (preset().layout) {
          @case ('stack') {
            <div class="sq-stack-frame">
              <div class="sq-stack-label">TOP ↑</div>
              <div class="sq-stack-col">
                @if (!topDownItems(step().items).length) {
                  <div class="sq-empty">empty</div>
                } @else {
                  @for (item of topDownItems(step().items); track $index; let ri = $index) {
                    <div
                      class="sq-slot"
                      [class.active]="item.state === 'active'"
                      [class.found]="item.state === 'found'"
                      [class.error]="item.state === 'error'"
                    >
                      <span class="sq-val">{{ item.value }}</span>
                      @if (item.sub) {
                        <span class="sq-sub">{{ item.sub }}</span>
                      }
                      @if (ri === 0) {
                        <span class="sq-ptr-tag">{{ step().linked ? 'head' : 'top' }}</span>
                      }
                    </div>
                    @if (step().linked && ri < topDownItems(step().items).length - 1) {
                      <div class="sq-link-arrow">↓ next</div>
                    }
                  }
                  @if (step().linked) {
                    <div class="sq-link-arrow">↓ null</div>
                  }
                }
              </div>
              <div class="sq-stack-base">BOTTOM</div>
            </div>
          }

          @case ('two-stack') {
            <div class="sq-two-stacks">
              <div class="sq-stack-frame">
                <div class="sq-stack-label">{{ step().stack1Label || 'inSt' }}</div>
                <div class="sq-stack-col">
                  @if (!topDownItems(step().items).length) {
                    <div class="sq-empty">empty</div>
                  } @else {
                    @for (item of topDownItems(step().items); track $index; let ri = $index) {
                      <div
                        class="sq-slot compact"
                        [class.active]="item.state === 'active'"
                        [class.found]="item.state === 'found'"
                      >
                        <span class="sq-val">{{ item.value }}</span>
                        @if (ri === 0) {
                          <span class="sq-ptr-tag">top</span>
                        }
                      </div>
                    }
                  }
                </div>
              </div>

              <div class="sq-transfer" [class.on]="step().transfer">
                <span>{{ step().transfer ? 'pour ⟶' : '⇄' }}</span>
              </div>

              <div class="sq-stack-frame">
                <div class="sq-stack-label">{{ step().stack2Label || 'outSt' }}</div>
                <div class="sq-stack-col">
                  @if (!topDownItems(step().items2).length) {
                    <div class="sq-empty">empty</div>
                  } @else {
                    @for (item of topDownItems(step().items2); track $index; let ri = $index) {
                      <div
                        class="sq-slot compact"
                        [class.active]="item.state === 'active'"
                        [class.found]="item.state === 'found'"
                      >
                        <span class="sq-val">{{ item.value }}</span>
                        @if (ri === 0) {
                          <span class="sq-ptr-tag">front</span>
                        }
                      </div>
                    }
                  }
                </div>
              </div>
            </div>
          }

          @case ('queue') {
            <div class="sq-queue-wrap">
              <div class="sq-queue-ends">
                <span>← DEQUEUE (front)</span>
                <span>ENQUEUE (rear) ←</span>
              </div>
              <div class="sq-queue-lane">
                @for (item of step().items ?? []; track $index; let qi = $index) {
                  <div class="sq-qcell-col">
                    <div class="sq-qptrs">
                      @if (step().frontIdx === qi) {
                        <span class="sq-qptr front">F</span>
                      }
                      @if (step().rearIdx === qi) {
                        <span class="sq-qptr rear">R</span>
                      }
                    </div>
                    <div
                      class="sq-qcell"
                      [class.active]="item.state === 'active'"
                      [class.found]="item.state === 'found'"
                      [class.empty]="item.value === '—'"
                    >
                      {{ item.value }}
                    </div>
                    <span class="sq-qidx">[{{ qi }}]</span>
                  </div>
                }
              </div>
            </div>
          }

          @case ('circular-queue') {
            <div class="sq-ring-wrap">
              <svg viewBox="0 -6 180 134" class="sq-ring-svg" role="img" [attr.aria-label]="preset().title">
                <!-- Ring track -->
                <circle cx="90" cy="66" r="42" fill="none" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 3" />
                @if (activeWrapArrow()) {
                  <path
                    d="M 131 71 A 42 42 0 0 0 107 24"
                    fill="none"
                    stroke="#10b981"
                    stroke-width="2.6"
                    marker-end="url(#sqArrow)"
                  />
                  <text x="142" y="48" class="sq-wrap-lbl">wrap % 3</text>
                }
                <defs>
                  <marker id="sqArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                  </marker>
                </defs>
                <!-- 3 ring slots: 0 (top), 1 (bottom-left), 2 (bottom-right) -->
                @for (slot of activeRing(); track $index; let ri = $index) {
                  <g>
                    <circle
                      [attr.cx]="ringPos(ri).x"
                      [attr.cy]="ringPos(ri).y"
                      r="17"
                      class="sq-ring-node"
                      [class.empty]="slot.value === null"
                      [class.active]="slot.state === 'active'"
                      [class.found]="slot.state === 'found'"
                      [class.error]="slot.state === 'error'"
                    />
                    <text
                      [attr.x]="ringPos(ri).x"
                      [attr.y]="ringPos(ri).y + 1"
                      text-anchor="middle"
                      dominant-baseline="central"
                      class="sq-ring-val"
                      [class.on-color]="slot.state === 'active' || slot.state === 'found' || slot.state === 'error'"
                      [class.active]="slot.state === 'active'"
                    >
                      {{ slot.value ?? '—' }}
                    </text>
                    <text
                      [attr.x]="ringPos(ri).lx"
                      [attr.y]="ringPos(ri).ly"
                      text-anchor="middle"
                      class="sq-ring-idx"
                    >
                      [{{ ri }}] {{ ringTag(ri) }}
                    </text>
                  </g>
                }
                <text x="90" y="68" text-anchor="middle" class="sq-ring-center">cap = 3</text>
              </svg>
            </div>
          }
        }
      </div>

      @if (step().outputText) {
        <div class="sq-out" [class.final]="step().isFinal">
          <span>{{ step().outputLabel || 'Output' }}</span>
          <code>{{ step().outputText }}</code>
        </div>
      }

      <!-- Interactive Circular Queue Playground (sq-9) -->
      @if (preset().layout === 'circular-queue') {
        <div class="sq-play-box">
          <div class="sq-play-head">
            <span class="sq-play-kicker">TRY IT YOURSELF · CAP = 3</span>
            <button type="button" class="sq-pbtn ghost" (click)="pgReset()">Reset</button>
          </div>
          <div class="sq-play-controls">
            <input
              type="text"
              class="sq-pinput"
              maxlength="4"
              [value]="pgInput()"
              (input)="onPgInput($event)"
              placeholder="val"
              aria-label="Value to enqueue"
            />
            <button type="button" class="sq-pbtn primary" (click)="pgEnqueue()">enQueue</button>
            <button type="button" class="sq-pbtn" (click)="pgDequeue()">deQueue</button>
            <button type="button" class="sq-pbtn" (click)="pgFront()">Front</button>
            <button type="button" class="sq-pbtn" (click)="pgRear()">Rear</button>
          </div>
          @if (pgActive()) {
            <div class="sq-play-status" [class.err]="pgIsErr()">{{ pgMsg() }}</div>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }

    .sq-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }

    .sq-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .sq-title-col { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .sq-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.09em; color: var(--accent, #6366f1); }
    .sq-title { font-size: 13px; color: var(--text-primary); }

    .sq-vars { display: flex; flex-wrap: wrap; gap: 5px; }
    .sq-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--accent, #6366f1) 45%, var(--border));
      background: var(--surface);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
      color: var(--text-primary);
    }
    .sq-chip span { color: var(--text-muted); }
    .sq-chip.final { border-color: #10b981; }

    .sq-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
    }
    .sq-strip-lbl { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .sq-strip-items { display: flex; flex-wrap: wrap; gap: 4px; }
    .sq-tok {
      min-width: 24px;
      padding: 2px 6px;
      border-radius: 5px;
      border: 1px solid var(--border);
      background: var(--surface);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
      font-weight: 700;
      text-align: center;
      color: var(--text-primary);
    }
    .sq-tok.active { background: #f2a51c; border-color: #b87708; color: #17204a; }
    .sq-tok.done { border-color: color-mix(in srgb, #10b981 55%, var(--border)); color: #10b981; }
    .sq-tok.error { background: #f43f5e; border-color: #be123c; color: #ffffff; }

    .sq-stage {
      border: 1px solid var(--border);
      border-radius: 12px;
      background: color-mix(in srgb, var(--bg) 82%, var(--surface));
      padding: 14px 12px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 150px;
    }

    /* Stack */
    .sq-stack-frame {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      min-width: 124px;
    }
    .sq-stack-label, .sq-stack-base {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: var(--text-muted);
    }
    .sq-stack-col {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 5px;
      padding: 8px;
      min-width: 116px;
      min-height: 44px;
      border: 2px solid var(--border);
      border-top: 0;
      border-radius: 0 0 10px 10px;
      background: color-mix(in srgb, var(--surface) 60%, transparent);
    }
    .sq-slot {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 7px;
      border: 1.5px solid var(--accent, #6366f1);
      background: var(--surface);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 13px;
      font-weight: 800;
      color: var(--text-primary);
      transition: all 0.22s ease;
    }
    .sq-slot.compact { padding: 5px 10px; font-size: 12px; }
    .sq-slot.active { background: #f2a51c; border-color: #b87708; color: #17204a; }
    .sq-slot.found { background: #10b981; border-color: #047857; color: #ffffff; }
    .sq-slot.error { background: #f43f5e; border-color: #be123c; color: #ffffff; }
    .sq-sub { font-size: 10px; font-weight: 600; opacity: 0.85; }
    .sq-ptr-tag {
      position: absolute;
      left: calc(100% + 8px);
      padding: 1px 6px;
      border-radius: 4px;
      background: #f2a51c;
      color: #17204a;
      font-size: 9.5px;
      font-weight: 800;
      white-space: nowrap;
    }
    .sq-link-arrow {
      text-align: center;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10px;
      color: var(--text-muted);
      line-height: 1;
    }
    .sq-empty {
      text-align: center;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
      color: var(--text-muted);
      padding: 8px 0;
    }

    /* Two-Stack */
    .sq-two-stacks {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 18px;
      width: 100%;
    }
    .sq-transfer {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 12px;
      font-weight: 800;
      color: var(--text-muted);
      padding: 4px 8px;
      border-radius: 6px;
      border: 1px dashed var(--border);
    }
    .sq-transfer.on {
      color: #10b981;
      border-color: #10b981;
      background: color-mix(in srgb, #10b981 12%, transparent);
    }

    /* Linear Queue */
    .sq-queue-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      width: 100%;
    }
    .sq-queue-ends {
      display: flex;
      justify-content: space-between;
      width: min(300px, 100%);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10px;
      font-weight: 700;
      color: var(--text-muted);
    }
    .sq-queue-lane {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      gap: 10px;
      padding: 8px 14px;
      border-top: 2px solid var(--border);
      border-bottom: 2px solid var(--border);
      border-radius: 4px;
    }
    .sq-qcell-col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .sq-qptrs { display: flex; gap: 3px; min-height: 16px; }
    .sq-qptr {
      padding: 1px 5px;
      border-radius: 4px;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 9.5px;
      font-weight: 800;
    }
    .sq-qptr.front { background: #10b981; color: #052e16; }
    .sq-qptr.rear { background: #f2a51c; color: #17204a; }
    .sq-qcell {
      width: 52px;
      height: 44px;
      border-radius: 8px;
      border: 1.5px solid var(--accent, #6366f1);
      background: var(--surface);
      display: grid;
      place-items: center;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 14px;
      font-weight: 800;
      color: var(--text-primary);
    }
    .sq-qcell.active { background: #f2a51c; border-color: #b87708; color: #17204a; }
    .sq-qcell.found { background: #10b981; border-color: #047857; color: #ffffff; }
    .sq-qcell.empty { border-style: dashed; opacity: 0.45; }
    .sq-qidx { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10px; color: var(--text-muted); }

    /* Circular Queue */
    .sq-ring-wrap { display: flex; justify-content: center; width: 100%; }
    .sq-ring-svg { width: 100%; max-width: 240px; height: auto; overflow: visible; }
    .sq-ring-node { fill: var(--surface); stroke: var(--accent, #6366f1); stroke-width: 2; transition: all 0.25s ease; }
    .sq-ring-node.empty { stroke-dasharray: 4 3; opacity: 0.5; }
    .sq-ring-node.active { fill: #f2a51c; stroke: #b87708; }
    .sq-ring-node.found { fill: #10b981; stroke: #047857; }
    .sq-ring-node.error { fill: #f43f5e; stroke: #be123c; }
    .sq-ring-val { fill: var(--text-primary); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; font-weight: 800; }
    .sq-ring-val.on-color { fill: #ffffff; }
    .sq-ring-val.on-color.active { fill: #17204a; }
    .sq-ring-idx { fill: var(--text-muted); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 8.5px; font-weight: 700; }
    .sq-ring-center { fill: var(--text-muted); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 9px; font-weight: 700; }
    .sq-wrap-lbl { fill: #10b981; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 8px; font-weight: 800; }

    .sq-out {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 7px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      font-size: 12px;
    }
    .sq-out span { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .sq-out code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; color: var(--text-primary); }
    .sq-out.final { border-color: #10b981; }
    .sq-out.final code { color: #10b981; font-weight: 700; }

    /* Interactive Circular Queue Playground */
    .sq-play-box {
      display: flex; flex-direction: column; gap: 8px; padding: 10px 12px;
      border-radius: 10px; border: 1px solid color-mix(in srgb, var(--accent, #6366f1) 40%, var(--border));
      background: var(--surface);
    }
    .sq-play-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .sq-play-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.08em; color: var(--accent, #6366f1); }
    .sq-play-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .sq-pinput {
      width: 58px; padding: 5px 8px; border-radius: 7px; border: 1px solid var(--border);
      background: var(--bg); color: var(--text-primary); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px;
    }
    .sq-pbtn {
      padding: 5px 10px; border-radius: 7px; border: 1px solid var(--border);
      background: var(--bg); color: var(--text-primary); font-size: 11.5px; font-weight: 700; cursor: pointer;
    }
    .sq-pbtn:hover { border-color: var(--accent, #6366f1); }
    .sq-pbtn.primary { background: var(--accent, #6366f1); border-color: var(--accent, #6366f1); color: #ffffff; }
    .sq-pbtn.ghost { font-size: 10.5px; padding: 3px 8px; }
    .sq-play-status {
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; font-weight: 700; color: #10b981;
    }
    .sq-play-status.err { color: #f43f5e; }
  `,
})
export class StackQueueVisualizerComponent {
  readonly preset = input.required<SqVisualPreset>();
  readonly step = input.required<SqVisualStep>();

  // Interactive Circular Queue Playground state (cap = 3)
  private readonly pgBuf = signal<Array<string | null>>([null, null, null]);
  private readonly pgHead = signal<number>(0);
  private readonly pgSize = signal<number>(0);
  private readonly pgWrap = signal<boolean>(false);
  protected readonly pgInput = signal<string>('1');
  protected readonly pgActive = signal<boolean>(false);
  protected readonly pgMsg = signal<string>('');
  protected readonly pgIsErr = signal<boolean>(false);

  constructor() {
    effect(() => {
      this.preset();
      untracked(() => this.pgReset());
    });
  }

  protected readonly activeRing = computed(() => {
    if (this.pgActive() && this.preset().layout === 'circular-queue') {
      const buf = this.pgBuf();
      const head = this.pgHead();
      const size = this.pgSize();
      const rear = size > 0 ? (head + size - 1) % 3 : -1;
      return buf.map((v, idx) => ({
        value: v,
        state:
          v === null
            ? ('idle' as const)
            : idx === rear
              ? ('found' as const)
              : idx === head
                ? ('active' as const)
                : ('idle' as const),
      }));
    }
    return this.step().ring ?? [];
  });

  protected readonly activeWrapArrow = computed(() =>
    this.pgActive() ? this.pgWrap() : Boolean(this.step().wrapArrow),
  );

  protected readonly kickerText = computed(() => {
    const l = this.preset().layout;
    if (l === 'circular-queue') return 'CIRCULAR QUEUE VISUAL';
    if (l === 'two-stack') return 'TWO-STACK QUEUE VISUAL';
    if (l === 'queue') return 'FIFO QUEUE VISUAL';
    return 'LIFO STACK VISUAL';
  });

  protected readonly varEntries = computed(() =>
    Object.entries(this.step().vars).map(([key, value]) => ({ key, value })),
  );

  protected topDownItems(items?: SqItem[]): SqItem[] {
    if (!items?.length) return [];
    return [...items].reverse();
  }

  protected ringPos(idx: number): { x: number; y: number; lx: number; ly: number } {
    if (idx === 0) return { x: 90, y: 24, lx: 90, ly: 2 };
    if (idx === 1) return { x: 54, y: 88, lx: 38, ly: 116 };
    return { x: 126, y: 88, lx: 142, ly: 116 };
  }

  protected ringTag(idx: number): string {
    const fIdx = this.pgActive() && this.preset().layout === 'circular-queue'
      ? (this.pgSize() > 0 ? this.pgHead() : null)
      : this.step().frontIdx;
    const rIdx = this.pgActive() && this.preset().layout === 'circular-queue'
      ? (this.pgSize() > 0 ? (this.pgHead() + this.pgSize() - 1) % 3 : null)
      : this.step().rearIdx;
    const f = fIdx === idx;
    const r = rIdx === idx;
    if (f && r) return 'F/R';
    if (f) return 'F';
    if (r) return 'R';
    return '';
  }

  protected onPgInput(ev: Event): void {
    this.pgInput.set((ev.target as HTMLInputElement).value);
  }

  protected pgReset(): void {
    this.pgBuf.set([null, null, null]);
    this.pgHead.set(0);
    this.pgSize.set(0);
    this.pgWrap.set(false);
    this.pgInput.set('1');
    this.pgActive.set(false);
    this.pgMsg.set('');
    this.pgIsErr.set(false);
  }

  protected pgEnqueue(): void {
    this.pgActive.set(true);
    const val = this.pgInput().trim() || '?';
    const sz = this.pgSize();
    if (sz >= 3) {
      this.pgIsErr.set(true);
      this.pgWrap.set(false);
      this.pgMsg.set(`enQueue(${val}) → false (FULL! 3/3)`);
      return;
    }
    const head = this.pgHead();
    const idx = (head + sz) % 3;
    const wrapped = head + sz >= 3;
    const next = [...this.pgBuf()];
    next[idx] = val;
    this.pgBuf.set(next);
    this.pgSize.set(sz + 1);
    this.pgWrap.set(wrapped);
    this.pgIsErr.set(false);
    this.pgMsg.set(
      wrapped
        ? `enQueue(${val}) → true! WRAPPED to slot [${idx}] via (${head}+${sz})%3`
        : `enQueue(${val}) → true at slot [${idx}] (${sz + 1}/3)`,
    );
    const n = Number(val);
    if (!Number.isNaN(n)) this.pgInput.set(String(n + 1));
  }

  protected pgDequeue(): void {
    this.pgActive.set(true);
    const sz = this.pgSize();
    if (sz === 0) {
      this.pgIsErr.set(true);
      this.pgWrap.set(false);
      this.pgMsg.set('deQueue() → false (EMPTY!)');
      return;
    }
    const head = this.pgHead();
    const next = [...this.pgBuf()];
    const removed = next[head];
    next[head] = null;
    this.pgBuf.set(next);
    this.pgHead.set((head + 1) % 3);
    this.pgSize.set(sz - 1);
    this.pgWrap.set(false);
    this.pgIsErr.set(false);
    this.pgMsg.set(`deQueue() → true (removed ${removed} from [${head}], freed slot!)`);
  }

  protected pgFront(): void {
    this.pgActive.set(true);
    if (this.pgSize() === 0) {
      this.pgIsErr.set(true);
      this.pgMsg.set('Front() → -1 (empty)');
      return;
    }
    this.pgIsErr.set(false);
    this.pgMsg.set(`Front() → ${this.pgBuf()[this.pgHead()]} (slot [${this.pgHead()}])`);
  }

  protected pgRear(): void {
    this.pgActive.set(true);
    if (this.pgSize() === 0) {
      this.pgIsErr.set(true);
      this.pgMsg.set('Rear() → -1 (empty)');
      return;
    }
    const idx = (this.pgHead() + this.pgSize() - 1) % 3;
    this.pgIsErr.set(false);
    this.pgMsg.set(`Rear() → ${this.pgBuf()[idx]} (slot [${idx}])`);
  }
}
