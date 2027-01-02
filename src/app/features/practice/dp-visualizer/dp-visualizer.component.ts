import { Component, computed, input } from '@angular/core';
import { DpVisualPreset, DpVisualStep } from '../../../data/dp-visuals';

@Component({
  selector: 'dsa-dp-visualizer',
  standalone: true,
  template: `
    <div class="dp-wrap">
      <div class="dp-head">
        <div class="dp-title-col">
          <span class="dp-kicker">{{ kicker() }}</span>
          <strong class="dp-title">{{ preset().title }}</strong>
        </div>
        <div class="dp-vars">
          @for (entry of varEntries(); track entry.key) {
            <span class="dp-chip" [class.final]="step().isFinal">
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value }}</strong>
            </span>
          }
        </div>
      </div>

      <div class="dp-panel">
        <div class="dp-scroll">
          <table class="dp-table">
            @if (step().colHeaders?.length) {
              <thead>
                <tr>
                  @if (step().rowHeaders?.length) {
                    <th class="dp-corner"></th>
                  }
                  @for (ch of step().colHeaders; track $index) {
                    <th>{{ ch }}</th>
                  }
                </tr>
              </thead>
            }
            <tbody>
              @for (row of step().grid; track $index; let ri = $index) {
                <tr>
                  @if (step().rowHeaders?.length) {
                    <th class="dp-rhead">{{ step().rowHeaders?.[ri] }}</th>
                  }
                  @for (cell of row; track $index; let ci = $index) {
                    <td
                      [class.source]="isSource(ri, ci)"
                      [class.target]="isTarget(ri, ci)"
                      [class.found]="isFound(ri, ci)"
                    >
                      {{ cell }}
                    </td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="dp-legend">
          <span><i class="dp-dot source"></i>Used (source)</span>
          <span><i class="dp-dot target"></i>Computing</span>
          <span><i class="dp-dot found"></i>Result</span>
        </div>
      </div>

      @if (step().outputText) {
        <div class="dp-out" [class.final]="step().isFinal">
          <span>{{ step().outputLabel || 'Output' }}</span>
          <code>{{ step().outputText }}</code>
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }
    .dp-wrap { display: flex; flex-direction: column; gap: 10px; width: 100%; }
    .dp-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .dp-title-col { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dp-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.09em; color: var(--accent, #6366f1); }
    .dp-title { font-size: 13px; color: var(--text-primary); }
    .dp-vars { display: flex; flex-wrap: wrap; gap: 5px; }
    .dp-chip {
      display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--accent, #6366f1) 45%, var(--border));
      background: var(--surface); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; color: var(--text-primary);
    }
    .dp-chip span { color: var(--text-muted); }
    .dp-chip.final { border-color: #10b981; }

    .dp-panel {
      border: 1px solid var(--border); border-radius: 12px;
      background: color-mix(in srgb, var(--bg) 82%, var(--surface));
      padding: 12px; display: flex; flex-direction: column; align-items: center; gap: 10px;
    }
    .dp-scroll { overflow-x: auto; max-width: 100%; }
    .dp-table { border-collapse: separate; border-spacing: 4px; font-family: 'JetBrains Mono', ui-monospace, monospace; }
    .dp-table th { font-size: 10px; font-weight: 700; color: var(--text-muted); padding: 2px 5px; text-align: center; }
    .dp-corner { opacity: 0; }
    .dp-rhead { text-align: right; padding-right: 6px; }
    .dp-table td {
      min-width: 28px; height: 28px; padding: 2px 5px; border-radius: 6px; text-align: center;
      border: 1px solid var(--border); background: var(--surface); font-size: 11.5px; font-weight: 700; color: var(--text-primary);
      transition: all 0.2s ease;
    }
    .dp-table td.source {
      border-color: #818cf8; background: color-mix(in srgb, #6366f1 22%, var(--surface));
      box-shadow: 0 0 0 1px rgba(129, 140, 248, 0.35);
    }
    .dp-table td.target {
      border-color: #b87708; background: #f2a51c; color: #17204a;
      box-shadow: 0 0 10px rgba(242, 165, 28, 0.45);
    }
    .dp-table td.found {
      border-color: #047857; background: #10b981; color: #ffffff;
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.45);
    }

    .dp-legend { display: flex; flex-wrap: wrap; gap: 10px; font-size: 10.5px; color: var(--text-muted); }
    .dp-legend span { display: inline-flex; align-items: center; gap: 4px; }
    .dp-dot { display: inline-block; width: 9px; height: 9px; border-radius: 3px; }
    .dp-dot.source { background: #6366f1; opacity: 0.7; }
    .dp-dot.target { background: #f2a51c; }
    .dp-dot.found { background: #10b981; }

    .dp-out {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 7px 10px;
      border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 12px;
    }
    .dp-out span { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .dp-out code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; color: var(--text-primary); }
    .dp-out.final { border-color: #10b981; }
    .dp-out.final code { color: #10b981; font-weight: 700; }
  `,
})
export class DpVisualizerComponent {
  readonly preset = input.required<DpVisualPreset>();
  readonly step = input.required<DpVisualStep>();

  protected readonly kicker = computed(() =>
    this.step().grid.length > 1 ? '2D DP TABLE VISUAL' : '1D DP TABLE VISUAL',
  );

  protected readonly varEntries = computed(() =>
    Object.entries(this.step().vars).map(([key, value]) => ({ key, value })),
  );

  protected isSource(r: number, c: number): boolean {
    return Boolean(this.step().sourceCells?.some((p) => p.r === r && p.c === c));
  }
  protected isTarget(r: number, c: number): boolean {
    return Boolean(this.step().targetCells?.some((p) => p.r === r && p.c === c));
  }
  protected isFound(r: number, c: number): boolean {
    return Boolean(this.step().foundCells?.some((p) => p.r === r && p.c === c));
  }
}
