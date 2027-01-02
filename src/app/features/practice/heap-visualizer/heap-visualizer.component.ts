import { Component, computed, input } from '@angular/core';
import { HeapPanelStep, HeapVisualPreset, HeapVisualStep } from '../../../data/heap-visuals';

interface HeapPos {
  x: number;
  y: number;
}

@Component({
  selector: 'dsa-heap-visualizer',
  standalone: true,
  template: `
    <div class="hp-wrap">
      <div class="hp-head">
        <div class="hp-title-col">
          <span class="hp-kicker">HEAP TREE + ARRAY VISUAL</span>
          <strong class="hp-title">{{ preset().title }}</strong>
        </div>
        <div class="hp-vars">
          @for (entry of varEntries(); track entry.key) {
            <span class="hp-chip" [class.final]="step().isFinal">
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value }}</strong>
            </span>
          }
        </div>
      </div>

      <div class="hp-panels" [class.dual]="step().heaps.length > 1">
        @for (hp of step().heaps; track $index) {
          <div class="hp-panel">
            <span class="hp-plabel">{{ hp.label }}</span>
            <svg viewBox="0 0 120 76" class="hp-svg" role="img" [attr.aria-label]="hp.label">
              @for (val of hp.array; track $index; let i = $index) {
                @if (leftIdx(i) < hp.array.length) {
                  <line
                    [attr.x1]="pos(i).x"
                    [attr.y1]="pos(i).y"
                    [attr.x2]="pos(leftIdx(i)).x"
                    [attr.y2]="pos(leftIdx(i)).y"
                    class="hp-edge"
                  />
                }
                @if (rightIdx(i) < hp.array.length) {
                  <line
                    [attr.x1]="pos(i).x"
                    [attr.y1]="pos(i).y"
                    [attr.x2]="pos(rightIdx(i)).x"
                    [attr.y2]="pos(rightIdx(i)).y"
                    class="hp-edge"
                  />
                }
              }
              @for (val of hp.array; track $index; let i = $index) {
                <g>
                  <circle
                    [attr.cx]="pos(i).x"
                    [attr.cy]="pos(i).y"
                    r="10"
                    class="hp-node"
                    [class.active]="hp.activeIdxs?.includes(i)"
                    [class.found]="hp.foundIdxs?.includes(i)"
                  />
                  <text
                    [attr.x]="pos(i).x"
                    [attr.y]="pos(i).y + 0.5"
                    text-anchor="middle"
                    dominant-baseline="central"
                    class="hp-lbl"
                    [class.on-color]="hp.activeIdxs?.includes(i) || hp.foundIdxs?.includes(i)"
                    [class.active]="hp.activeIdxs?.includes(i)"
                  >
                    {{ val }}
                  </text>
                </g>
              }
            </svg>

            <!-- Synced Backing Array -->
            <div class="hp-arr">
              @for (val of hp.array; track $index; let i = $index) {
                <div class="hp-acell-col">
                  <span
                    class="hp-acell"
                    [class.active]="hp.activeIdxs?.includes(i)"
                    [class.found]="hp.foundIdxs?.includes(i)"
                  >{{ val }}</span>
                  <span class="hp-aidx">{{ i }}</span>
                </div>
              }
            </div>
          </div>
        }
      </div>

      @if (step().outputText) {
        <div class="hp-out" [class.final]="step().isFinal">
          <span>{{ step().outputLabel || 'Output' }}</span>
          <code>{{ step().outputText }}</code>
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }
    .hp-wrap { display: flex; flex-direction: column; gap: 10px; width: 100%; }
    .hp-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .hp-title-col { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .hp-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.09em; color: var(--accent, #6366f1); }
    .hp-title { font-size: 13px; color: var(--text-primary); }
    .hp-vars { display: flex; flex-wrap: wrap; gap: 5px; }
    .hp-chip {
      display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--accent, #6366f1) 45%, var(--border));
      background: var(--surface); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; color: var(--text-primary);
    }
    .hp-chip span { color: var(--text-muted); }
    .hp-chip.final { border-color: #10b981; }

    .hp-panels { display: grid; grid-template-columns: 1fr; gap: 10px; }
    .hp-panels.dual { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media (max-width: 520px) { .hp-panels.dual { grid-template-columns: 1fr; } }

    .hp-panel {
      border: 1px solid var(--border); border-radius: 12px;
      background: color-mix(in srgb, var(--bg) 82%, var(--surface));
      padding: 10px; display: flex; flex-direction: column; align-items: center; gap: 8px;
    }
    .hp-plabel { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10.5px; font-weight: 700; color: var(--text-muted); }
    .hp-svg { width: 100%; max-width: 240px; height: auto; overflow: visible; }
    .hp-edge { stroke: color-mix(in srgb, var(--text-muted) 65%, var(--border)); stroke-width: 1.6; }
    .hp-node { fill: var(--surface); stroke: var(--accent, #6366f1); stroke-width: 1.8; }
    .hp-node.active { fill: #f2a51c; stroke: #b87708; }
    .hp-node.found { fill: #10b981; stroke: #047857; }
    .hp-lbl { fill: var(--text-primary); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 7px; font-weight: 800; }
    .hp-lbl.on-color { fill: #ffffff; }
    .hp-lbl.on-color.active { fill: #17204a; }

    .hp-arr { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; }
    .hp-acell-col { display: flex; flex-direction: column; align-items: center; gap: 2px; }
    .hp-acell {
      min-width: 28px; height: 26px; padding: 0 5px; border-radius: 5px;
      border: 1px solid var(--border); background: var(--surface);
      display: grid; place-items: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 800; color: var(--text-primary);
    }
    .hp-acell.active { background: #f2a51c; border-color: #b87708; color: #17204a; }
    .hp-acell.found { background: #10b981; border-color: #047857; color: #ffffff; }
    .hp-aidx { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 9px; color: var(--text-muted); }

    .hp-out {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 7px 10px;
      border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 12px;
    }
    .hp-out span { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .hp-out code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; color: var(--text-primary); }
    .hp-out.final { border-color: #10b981; }
    .hp-out.final code { color: #10b981; font-weight: 700; }
  `,
})
export class HeapVisualizerComponent {
  readonly preset = input.required<HeapVisualPreset>();
  readonly step = input.required<HeapVisualStep>();

  protected readonly varEntries = computed(() =>
    Object.entries(this.step().vars).map(([key, value]) => ({ key, value })),
  );

  protected leftIdx(i: number): number { return 2 * i + 1; }
  protected rightIdx(i: number): number { return 2 * i + 2; }

  protected pos(idx: number): HeapPos {
    const coords: HeapPos[] = [
      { x: 60, y: 14 },
      { x: 32, y: 40 },
      { x: 88, y: 40 },
      { x: 18, y: 64 },
      { x: 46, y: 64 },
      { x: 74, y: 64 },
      { x: 102, y: 64 },
    ];
    return coords[idx] ?? { x: 60, y: 64 };
  }
}
