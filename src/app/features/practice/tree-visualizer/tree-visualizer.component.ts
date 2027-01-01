import { Component, computed, input } from '@angular/core';
import { TreePanelSpec, TreeVisualPreset, TreeVisualStep } from '../../../data/tree-visuals';

@Component({
  selector: 'dsa-tree-visualizer',
  standalone: true,
  template: `
    <div class="tv-wrap">
      <div class="tv-head">
        <div class="tv-title-col">
          <span class="tv-kicker">BINARY TREE VISUAL</span>
          <strong class="tv-title">{{ preset().title }}</strong>
        </div>
        <div class="tv-vars" aria-label="Live tree variables">
          @for (entry of varEntries(); track entry.key) {
            <span class="tv-chip" [class.final]="step().isFinal">
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value }}</strong>
            </span>
          }
        </div>
      </div>

      <div class="tv-panels" [class.dual]="preset().panels.length > 1">
        @for (panel of preset().panels; track $index; let pi = $index) {
          <div class="tv-panel">
            @if (panel.label) {
              <div class="tv-panel-label">{{ panel.label }}</div>
            }
            <svg
              class="tv-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              [attr.aria-label]="panel.label || preset().title"
            >
              <!-- Edges -->
              @for (edge of panel.edges; track edge.from + '->' + edge.to) {
                <line
                  [attr.x1]="nodeOf(panel, edge.from)?.x ?? 0"
                  [attr.y1]="nodeOf(panel, edge.from)?.y ?? 0"
                  [attr.x2]="nodeOf(panel, edge.to)?.x ?? 0"
                  [attr.y2]="nodeOf(panel, edge.to)?.y ?? 0"
                  class="tv-edge"
                  [class.hot]="isEdgeActive(pi, edge.from + '->' + edge.to)"
                />
              }

              <!-- Nodes -->
              @for (node of panel.nodes; track node.id) {
                <g class="tv-node-g">
                  <circle
                    [attr.cx]="node.x"
                    [attr.cy]="node.y"
                    r="8.8"
                    class="tv-node"
                    [class.active]="nodeState(pi, node.id) === 'active'"
                    [class.visited]="nodeState(pi, node.id) === 'visited'"
                    [class.found]="nodeState(pi, node.id) === 'found'"
                    [class.error]="nodeState(pi, node.id) === 'error'"
                  />
                  <text
                    [attr.x]="node.x"
                    [attr.y]="node.y + 0.6"
                    text-anchor="middle"
                    dominant-baseline="central"
                    class="tv-label"
                    [class.on-color]="nodeState(pi, node.id) !== 'idle'"
                  >
                    {{ node.label }}
                  </text>
                  @if (nodeNote(pi, node.id, node.note); as nt) {
                    <text
                      [attr.x]="node.x"
                      [attr.y]="node.y + 13.6"
                      text-anchor="middle"
                      class="tv-note"
                      [class.error]="nodeState(pi, node.id) === 'error'"
                      [class.found]="nodeState(pi, node.id) === 'found'"
                    >
                      {{ nt }}
                    </text>
                  }
                </g>
              }
            </svg>
          </div>
        }
      </div>

      @if (step().auxItems?.length) {
        <div class="tv-aux">
          <span class="tv-aux-label">{{ step().auxLabel || 'Order' }}</span>
          <div class="tv-aux-items">
            @for (item of step().auxItems; track $index) {
              <span class="tv-aux-pill" [class.final]="step().isFinal">{{ item }}</span>
            }
          </div>
        </div>
      }

      <div class="tv-legend">
        <span><i class="dot active"></i>Current</span>
        <span><i class="dot visited"></i>Visited</span>
        <span><i class="dot found"></i>Result</span>
        @if (hasError()) {
          <span><i class="dot error"></i>Mismatch</span>
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }

    .tv-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }

    .tv-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .tv-title-col {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .tv-kicker {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.09em;
      color: var(--accent, #6366f1);
    }

    .tv-title {
      font-size: 13px;
      color: var(--text-primary);
    }

    .tv-vars {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .tv-chip {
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

    .tv-chip span { color: var(--text-muted); }
    .tv-chip.final { border-color: #10b981; }

    .tv-panels {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .tv-panels.dual {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 520px) {
      .tv-panels.dual {
        grid-template-columns: 1fr;
      }
    }

    .tv-panel {
      border: 1px solid var(--border);
      border-radius: 12px;
      background: color-mix(in srgb, var(--bg) 82%, var(--surface));
      padding: 10px 8px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .tv-panel-label {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
      font-weight: 700;
      color: var(--text-muted);
      text-align: center;
    }

    .tv-svg {
      width: 100%;
      max-width: 340px;
      height: auto;
      aspect-ratio: 10 / 8.4;
      overflow: visible;
    }

    .tv-edge {
      stroke: color-mix(in srgb, var(--text-muted) 65%, var(--border));
      stroke-width: 1.5;
      transition: stroke 0.28s ease, stroke-width 0.28s ease;
    }

    .tv-edge.hot {
      stroke: #f2a51c;
      stroke-width: 2.6;
    }

    .tv-node {
      fill: var(--surface);
      stroke: var(--accent, #6366f1);
      stroke-width: 1.7;
      transition: fill 0.28s ease, stroke 0.28s ease, r 0.24s ease;
    }

    .tv-node.active {
      fill: #f2a51c;
      stroke: #b87708;
    }

    .tv-node.visited {
      fill: color-mix(in srgb, var(--accent, #6366f1) 24%, var(--surface));
      stroke: var(--accent, #6366f1);
    }

    .tv-node.found {
      fill: #10b981;
      stroke: #047857;
    }

    .tv-node.error {
      fill: #f43f5e;
      stroke: #be123c;
    }

    .tv-label {
      fill: var(--text-primary);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 6.4px;
      font-weight: 800;
      pointer-events: none;
    }

    .tv-label.on-color { fill: #ffffff; }
    .tv-node.active + .tv-label.on-color { fill: #17204a; }
    .tv-node.visited + .tv-label.on-color { fill: var(--text-primary); }

    .tv-note {
      fill: var(--text-muted);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 4.5px;
      font-weight: 700;
      pointer-events: none;
    }

    .tv-note.found { fill: #10b981; }
    .tv-note.error { fill: #f43f5e; }

    .tv-aux {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 9px;
      border: 1px dashed var(--border);
      background: var(--bg);
    }

    .tv-aux-label {
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .tv-aux-items {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .tv-aux-pill {
      padding: 2px 8px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .tv-aux-pill.final {
      border-color: #10b981;
      color: #10b981;
    }

    .tv-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 11px;
      color: var(--text-muted);
    }

    .tv-legend span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .dot {
      display: inline-block;
      width: 9px;
      height: 9px;
      border-radius: 50%;
    }
    .dot.active { background: #f2a51c; }
    .dot.visited { background: var(--accent, #6366f1); opacity: 0.65; }
    .dot.found { background: #10b981; }
    .dot.error { background: #f43f5e; }
  `,
})
export class TreeVisualizerComponent {
  readonly preset = input.required<TreeVisualPreset>();
  readonly step = input.required<TreeVisualStep>();

  protected readonly varEntries = computed(() =>
    Object.entries(this.step().vars).map(([key, value]) => ({ key, value })),
  );

  protected readonly hasError = computed(() => {
    const st = this.step();
    if (st.errorNodes?.length) return true;
    return Boolean(st.panelStates?.some((p) => p.errorNodes?.length));
  });

  protected nodeOf(panel: TreePanelSpec, id: string) {
    return panel.nodes.find((n) => n.id === id);
  }

  protected nodeState(panelIdx: number, nodeId: string): 'idle' | 'active' | 'visited' | 'found' | 'error' {
    const st = this.step();
    const ps = st.panelStates?.[panelIdx];
    const err = ps?.errorNodes ?? (panelIdx === 0 ? st.errorNodes : undefined);
    if (err?.includes(nodeId)) return 'error';
    const found = ps?.foundNodes ?? (panelIdx === 0 ? st.foundNodes : undefined);
    if (found?.includes(nodeId)) return 'found';
    const active = ps?.activeNodes ?? (panelIdx === 0 ? st.activeNodes : undefined);
    if (active?.includes(nodeId)) return 'active';
    const visited = ps?.visitedNodes ?? (panelIdx === 0 ? st.visitedNodes : undefined);
    if (visited?.includes(nodeId)) return 'visited';
    return 'idle';
  }

  protected isEdgeActive(panelIdx: number, key: string): boolean {
    const st = this.step();
    const ps = st.panelStates?.[panelIdx];
    const edges = ps?.activeEdges ?? (panelIdx === 0 ? st.activeEdges : undefined);
    return Boolean(edges?.includes(key));
  }

  protected nodeNote(panelIdx: number, nodeId: string, fallback?: string): string {
    const st = this.step();
    const ps = st.panelStates?.[panelIdx];
    return ps?.notes?.[nodeId] ?? (panelIdx === 0 ? st.notes?.[nodeId] : undefined) ?? fallback ?? '';
  }
}
