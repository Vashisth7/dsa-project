import { Component, ElementRef, computed, effect, input, signal, untracked, viewChild } from '@angular/core';
import { GraphEdgeSpec, GraphNodeSpec, GraphVisualPreset, GraphVisualStep } from '../../../data/graph-visuals';

@Component({
  selector: 'dsa-graph-visualizer',
  standalone: true,
  template: `
    <div class="gv-wrap">
      <div class="gv-head">
        <div class="gv-title-col">
          <span class="gv-kicker">INTERACTIVE GRAPH · DRAG ANY NODE</span>
          <strong class="gv-title">{{ preset().title }}</strong>
        </div>
        <div class="gv-vars">
          @for (entry of varEntries(); track entry.key) {
            <span class="gv-chip" [class.final]="step().isFinal">
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value }}</strong>
            </span>
          }
        </div>
      </div>

      <div class="gv-panel">
        <svg
          #svgEl
          viewBox="0 0 200 116"
          class="gv-svg"
          role="img"
          [attr.aria-label]="preset().title"
          (pointermove)="onDragMove($event)"
          (pointerup)="onDragEnd()"
          (pointerleave)="onDragEnd()"
        >
          <defs>
            <marker id="gvArrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
            <marker id="gvArrowHot" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f2a51c" />
            </marker>
          </defs>

          @for (edge of activeEdgesList(); track edge.from + '->' + edge.to) {
            @if (edgeCoords(edge); as ec) {
              <line
                [attr.x1]="ec.x1"
                [attr.y1]="ec.y1"
                [attr.x2]="ec.x2"
                [attr.y2]="ec.y2"
                class="gv-edge"
                [class.hot]="isEdgeHot(edge.from, edge.to)"
                [attr.marker-end]="edge.directed ? (isEdgeHot(edge.from, edge.to) ? 'url(#gvArrowHot)' : 'url(#gvArrow)') : null"
              />
              @if (edge.weight !== undefined) {
                <text
                  [attr.x]="(ec.x1 + ec.x2) / 2"
                  [attr.y]="(ec.y1 + ec.y2) / 2 - 5"
                  text-anchor="middle"
                  class="gv-weight"
                >
                  w={{ edge.weight }}
                </text>
              }
            }
          }

          @for (node of liveNodes(); track node.id) {
            <g
              class="gv-node-g"
              [class.dragging]="draggingId() === node.id"
              (pointerdown)="onDragStart($event, node.id)"
            >
              <circle
                [attr.cx]="node.x"
                [attr.cy]="node.y"
                r="11"
                class="gv-node"
                [class.active]="nodeState(node.id) === 'active'"
                [class.visited]="nodeState(node.id) === 'visited'"
                [class.found]="nodeState(node.id) === 'found'"
                [class.error]="nodeState(node.id) === 'error'"
                [class.color-a]="nodeState(node.id) === 'colorA'"
                [class.color-b]="nodeState(node.id) === 'colorB'"
              />
              <text
                [attr.x]="node.x"
                [attr.y]="node.y + 0.5"
                text-anchor="middle"
                dominant-baseline="central"
                class="gv-lbl"
                [class.on-color]="nodeState(node.id) !== 'idle'"
                [class.active]="nodeState(node.id) === 'active'"
              >
                {{ node.label }}
              </text>
              @if (step().notes?.[node.id]; as nt) {
                <text
                  [attr.x]="node.x"
                  [attr.y]="node.y + 16.5"
                  text-anchor="middle"
                  class="gv-note"
                >
                  {{ nt }}
                </text>
              }
            </g>
          }
        </svg>
      </div>

      @if (step().auxItems?.length) {
        <div class="gv-aux">
          <span class="gv-aux-lbl">{{ step().auxLabel || 'State' }}</span>
          <div class="gv-aux-items">
            @for (it of step().auxItems; track $index) {
              <span class="gv-aux-pill" [class.final]="step().isFinal">{{ it }}</span>
            }
          </div>
        </div>
      }

      @if (step().outputText) {
        <div class="gv-out" [class.final]="step().isFinal">
          <span>{{ step().outputLabel || 'Output' }}</span>
          <code>{{ step().outputText }}</code>
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }
    .gv-wrap { display: flex; flex-direction: column; gap: 10px; width: 100%; }
    .gv-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .gv-title-col { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .gv-kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.09em; color: var(--accent, #6366f1); }
    .gv-title { font-size: 13px; color: var(--text-primary); }
    .gv-vars { display: flex; flex-wrap: wrap; gap: 5px; }
    .gv-chip {
      display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--accent, #6366f1) 45%, var(--border));
      background: var(--surface); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; color: var(--text-primary);
    }
    .gv-chip span { color: var(--text-muted); }
    .gv-chip.final { border-color: #10b981; }

    .gv-panel {
      border: 1px solid var(--border); border-radius: 12px;
      background: color-mix(in srgb, var(--bg) 82%, var(--surface));
      padding: 8px; display: flex; justify-content: center;
    }
    .gv-svg { width: 100%; max-width: 420px; height: auto; touch-action: none; user-select: none; overflow: visible; }
    .gv-edge { stroke: color-mix(in srgb, var(--text-muted) 65%, var(--border)); stroke-width: 1.8; }
    .gv-edge.hot { stroke: #f2a51c; stroke-width: 2.8; }
    .gv-weight { fill: #f2a51c; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 6.5px; font-weight: 800; }
    .gv-node-g { cursor: grab; }
    .gv-node-g.dragging { cursor: grabbing; }
    .gv-node { fill: var(--surface); stroke: var(--accent, #6366f1); stroke-width: 1.9; transition: fill 0.22s ease, stroke 0.22s ease; }
    .gv-node.active { fill: #f2a51c; stroke: #b87708; }
    .gv-node.visited { fill: color-mix(in srgb, var(--accent, #6366f1) 26%, var(--surface)); }
    .gv-node.found { fill: #10b981; stroke: #047857; }
    .gv-node.error { fill: #f43f5e; stroke: #be123c; }
    .gv-node.color-a { fill: #6366f1; stroke: #4338ca; }
    .gv-node.color-b { fill: #10b981; stroke: #047857; }
    .gv-lbl { fill: var(--text-primary); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 7.5px; font-weight: 800; pointer-events: none; }
    .gv-lbl.on-color { fill: #ffffff; }
    .gv-lbl.on-color.active { fill: #17204a; }
    .gv-note { fill: var(--text-muted); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 5.5px; font-weight: 700; pointer-events: none; }

    .gv-aux {
      display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 7px 10px;
      border-radius: 8px; border: 1px dashed var(--border); background: var(--bg);
    }
    .gv-aux-lbl { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .gv-aux-items { display: flex; flex-wrap: wrap; gap: 4px; }
    .gv-aux-pill {
      padding: 2px 7px; border-radius: 5px; border: 1px solid var(--border); background: var(--surface);
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 700; color: var(--text-primary);
    }
    .gv-aux-pill.final { border-color: #10b981; color: #10b981; }

    .gv-out {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 7px 10px;
      border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 12px;
    }
    .gv-out span { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .gv-out code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; color: var(--text-primary); }
    .gv-out.final { border-color: #10b981; }
    .gv-out.final code { color: #10b981; font-weight: 700; }
  `,
})
export class GraphVisualizerComponent {
  readonly preset = input.required<GraphVisualPreset>();
  readonly step = input.required<GraphVisualStep>();

  private readonly svgEl = viewChild<ElementRef<SVGSVGElement>>('svgEl');
  protected readonly draggedPos = signal<Record<string, { x: number; y: number }>>({});
  protected readonly draggingId = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.preset();
      untracked(() => this.draggedPos.set({}));
    });
  }

  protected readonly varEntries = computed(() =>
    Object.entries(this.step().vars).map(([key, value]) => ({ key, value })),
  );

  protected readonly liveNodes = computed<GraphNodeSpec[]>(() => {
    const base = this.step().nodes ?? this.preset().nodes;
    const overrides = this.draggedPos();
    return base.map((n) => (overrides[n.id] ? { ...n, ...overrides[n.id] } : n));
  });

  protected readonly activeEdgesList = computed<GraphEdgeSpec[]>(
    () => this.step().edges ?? this.preset().edges,
  );

  protected nodeState(id: string): 'idle' | 'active' | 'visited' | 'found' | 'error' | 'colorA' | 'colorB' {
    const s = this.step();
    if (s.errorNodes?.includes(id)) return 'error';
    if (s.colorA?.includes(id)) return 'colorA';
    if (s.colorB?.includes(id)) return 'colorB';
    if (s.foundNodes?.includes(id)) return 'found';
    if (s.activeNodes?.includes(id)) return 'active';
    if (s.visitedNodes?.includes(id)) return 'visited';
    return 'idle';
  }

  protected isEdgeHot(u: string, v: string): boolean {
    const hot = this.step().activeEdges ?? [];
    return hot.includes(`${u}->${v}`) || hot.includes(`${v}->${u}`);
  }

  protected edgeCoords(edge: GraphEdgeSpec): { x1: number; y1: number; x2: number; y2: number } | null {
    const nodes = this.liveNodes();
    const a = nodes.find((n) => n.id === edge.from);
    const b = nodes.find((n) => n.id === edge.to);
    if (!a || !b) return null;
    if (!edge.directed) return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const pad = 11.5;
    return {
      x1: a.x + (dx / len) * pad,
      y1: a.y + (dy / len) * pad,
      x2: b.x - (dx / len) * pad,
      y2: b.y - (dy / len) * pad,
    };
  }

  protected onDragStart(ev: PointerEvent, id: string): void {
    ev.preventDefault();
    this.draggingId.set(id);
  }

  protected onDragMove(ev: PointerEvent): void {
    const id = this.draggingId();
    const svg = this.svgEl()?.nativeElement;
    if (!id || !svg) return;
    const rect = svg.getBoundingClientRect();
    const x = Math.max(14, Math.min(186, ((ev.clientX - rect.left) / rect.width) * 200));
    const y = Math.max(14, Math.min(100, ((ev.clientY - rect.top) / rect.height) * 116));
    this.draggedPos.update((m) => ({ ...m, [id]: { x, y } }));
  }

  protected onDragEnd(): void {
    this.draggingId.set(null);
  }
}
