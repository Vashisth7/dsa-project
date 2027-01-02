import { Component, computed, input } from '@angular/core';
import { LlNodeSpec, LlVisualPreset, LlVisualStep } from '../../../data/linked-list-visuals';

@Component({
  selector: 'dsa-linked-list-visualizer',
  standalone: true,
  template: `
    <div class="ll-wrap">
      <div class="ll-head">
        <div class="ll-title-col">
          <span class="ll-kicker">LINKED LIST VISUAL</span>
          <strong class="ll-title">{{ preset().title }}</strong>
        </div>
        <div class="ll-vars">
          @for (entry of varEntries(); track entry.key) {
            <span class="ll-chip" [class.final]="step().isFinal">
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value }}</strong>
            </span>
          }
        </div>
      </div>

      <div class="ll-stage">
        @for (row of step().rows; track $index) {
          <div class="ll-row-block">
            @if (row.label) {
              <span class="ll-row-label">{{ row.label }}</span>
            }
            <div class="ll-chain-scroll">
              <div class="ll-chain">
                @for (node of row.nodes; track node.id; let ni = $index) {
                  <div class="ll-node-col">
                    <div class="ll-ptrs">
                      @for (p of node.ptrs ?? []; track p) {
                        <span class="ll-ptr" [class.found]="node.state === 'found'" [class.error]="node.state === 'error'">{{ p }}</span>
                      }
                    </div>
                    <div
                      class="ll-box"
                      [class.active]="node.state === 'active'"
                      [class.visited]="node.state === 'visited'"
                      [class.found]="node.state === 'found'"
                      [class.error]="node.state === 'error'"
                    >
                      <span class="ll-val">{{ node.val }}</span>
                      <span class="ll-next-slot">•</span>
                    </div>
                    @if (row.cycleToIdx === ni) {
                      <span class="ll-cycle-tag">↺ target</span>
                    }
                  </div>

                  @if (ni < row.nodes.length - 1) {
                    <span class="ll-arrow" [class.doubly]="node.arrow === 'doubly' || row.nodes[ni + 1].arrow === 'doubly'">
                      {{ (node.arrow === 'doubly' || row.nodes[ni + 1].arrow === 'doubly') ? '⇄' : '→' }}
                    </span>
                  }
                }

                @if (row.endsWithNull) {
                  <span class="ll-arrow">→</span>
                  <span class="ll-null">null</span>
                } @else if (row.circular) {
                  <span class="ll-arrow cycle">↪ head ({{ row.nodes[0]?.val }})</span>
                } @else if (row.cycleToIdx !== undefined) {
                  <span class="ll-arrow cycle">↪ back to {{ row.nodes[row.cycleToIdx]?.val }}</span>
                }
              </div>
            </div>
          </div>
        }
      </div>

      @if (step().outputText) {
        <div class="ll-out" [class.final]="step().isFinal">
          <span>{{ step().outputLabel || 'Output' }}</span>
          <code>{{ step().outputText }}</code>
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }
    .ll-wrap { display: flex; flex-direction: column; gap: 10px; width: 100%; }
    .ll-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .ll-title-col { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .ll-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.09em; color: var(--accent, #6366f1); }
    .ll-title { font-size: 13px; color: var(--text-primary); }
    .ll-vars { display: flex; flex-wrap: wrap; gap: 5px; }
    .ll-chip {
      display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--accent, #6366f1) 45%, var(--border));
      background: var(--surface); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; color: var(--text-primary);
    }
    .ll-chip span { color: var(--text-muted); }
    .ll-chip.final { border-color: #10b981; }

    .ll-stage {
      border: 1px solid var(--border); border-radius: 12px;
      background: color-mix(in srgb, var(--bg) 82%, var(--surface));
      padding: 14px 12px; display: flex; flex-direction: column; gap: 12px;
    }
    .ll-row-block { display: flex; flex-direction: column; gap: 4px; }
    .ll-row-label {
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10px; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted);
    }
    .ll-chain-scroll { overflow-x: auto; padding-bottom: 2px; }
    .ll-chain { display: flex; align-items: center; gap: 6px; width: max-content; min-width: 100%; justify-content: center; }
    .ll-node-col { display: flex; flex-direction: column; align-items: center; gap: 3px; flex-shrink: 0; }
    .ll-ptrs { display: flex; gap: 3px; min-height: 18px; align-items: flex-end; }
    .ll-ptr {
      padding: 1px 5px; border-radius: 4px; background: #f2a51c; color: #17204a;
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 9.5px; font-weight: 800; white-space: nowrap;
    }
    .ll-ptr.found { background: #10b981; color: #052e16; }
    .ll-ptr.error { background: #f43f5e; color: #ffffff; }
    .ll-box {
      display: inline-flex; align-items: stretch; border-radius: 7px; overflow: hidden;
      border: 1.5px solid var(--accent, #6366f1); background: var(--surface);
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12.5px; font-weight: 800; color: var(--text-primary);
    }
    .ll-val { padding: 6px 9px; min-width: 28px; text-align: center; }
    .ll-next-slot {
      padding: 6px 5px; border-left: 1px solid var(--border);
      background: color-mix(in srgb, var(--accent, #6366f1) 14%, transparent); font-size: 11px; color: var(--text-muted);
    }
    .ll-box.active { background: #f2a51c; border-color: #b87708; color: #17204a; }
    .ll-box.visited { background: color-mix(in srgb, var(--accent, #6366f1) 24%, var(--surface)); }
    .ll-box.found { background: #10b981; border-color: #047857; color: #ffffff; }
    .ll-box.error { background: #f43f5e; border-color: #be123c; color: #ffffff; }
    .ll-arrow {
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 14px; font-weight: 800;
      color: var(--text-muted); margin-top: 18px; white-space: nowrap;
    }
    .ll-arrow.doubly { color: var(--accent, #6366f1); }
    .ll-arrow.cycle { font-size: 11px; color: #f2a51c; }
    .ll-null {
      margin-top: 18px; padding: 4px 7px; border-radius: 5px; border: 1px dashed var(--border);
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10.5px; color: var(--text-muted);
    }
    .ll-cycle-tag { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 9px; color: #f2a51c; font-weight: 700; }

    .ll-out {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 7px 10px;
      border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 12px;
    }
    .ll-out span { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .ll-out code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; color: var(--text-primary); }
    .ll-out.final { border-color: #10b981; }
    .ll-out.final code { color: #10b981; font-weight: 700; }
  `,
})
export class LinkedListVisualizerComponent {
  readonly preset = input.required<LlVisualPreset>();
  readonly step = input.required<LlVisualStep>();

  protected readonly varEntries = computed(() =>
    Object.entries(this.step().vars).map(([key, value]) => ({ key, value })),
  );
}
