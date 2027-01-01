import {
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import {
  ConceptArrow,
  ConceptCue,
  ConceptCueColor,
  ConceptPreset,
  ConceptWordTrigger,
  CueEngine,
  CueSpeechAdapter,
} from '../../../core/services/cue-engine';
import { VoiceNarratorService } from '../../../core/services/voice-narrator.service';

export interface VisualizerBlockSnapshot {
  val: number | string;
  state: 'idle' | 'active' | 'found' | 'dim';
}

interface Block3DItem {
  id: number;
  val: number | string;
  slot: number;
  color: ConceptCueColor;
  dimmed: boolean;
  lift: boolean;
  arc?: 'up' | 'down' | null;
}

@Component({
  selector: 'dsa-concept-visualizer',
  standalone: true,
  styleUrl: './concept-visualizer.component.css',
  template: `
    <div class="c3d-shell">
      <!-- Top Title + Live State Pills -->
      <div class="c3d-head">
        <div class="c3d-head-left">
          <span class="c3d-kicker">{{ kicker() }}</span>
          <strong>{{ preset().title }}</strong>
        </div>
        <div class="c3d-vars" aria-label="Live pointer and variable state">
          @for (entry of varEntries(); track entry.key) {
            <span class="c3d-var-chip" [class.result]="isComplete()">
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value }}</strong>
            </span>
          }
        </div>
      </div>

      <!-- 3D Isometric Block Stage (matches user's exact 3D cube style) -->
      <div class="c3d-scroll">
        <div
          class="c3d-stage"
          role="img"
          [attr.aria-label]="preset().title"
          [style.width.px]="stageWidth()"
        >
          @if (equationText(); as eq) {
            <div class="c3d-eq" [class.result]="isComplete()">{{ eq }}</div>
          }

          @if (activeArrow(); as arr) {
            <svg
              class="c3d-arcs"
              [attr.width]="stageWidth()"
              height="218"
              aria-hidden="true"
            >
              <path
                class="c3d-arc-path"
                [attr.d]="swapArcPath(arr.from, arr.to, true)"
              />
              <path
                class="c3d-arc-path lower"
                [attr.d]="swapArcPath(arr.from, arr.to, false)"
              />
            </svg>
          }

          @for (block of blocks(); track block.id) {
            <button
              type="button"
              class="c3d-block"
              [class.compact]="cubeSize() < 54"
              [class.hot]="block.color === 'amber' || block.color === 'blue'"
              [class.result]="block.color === 'green'"
              [class.lift]="block.lift"
              [class.arc-up]="block.arc === 'up'"
              [class.arc-down]="block.arc === 'down'"
              [class.dim]="block.dimmed"
              [style.left.px]="xOf(block.slot)"
              (click)="inspectCell(block.slot)"
              [attr.title]="'Inspect index ' + block.slot"
            >
              {{ block.val }}
            </button>
          }
          @for (slot of slotIndices(); track slot) {
            <div class="c3d-idx" [class.compact]="cubeSize() < 54" [style.left.px]="xOf(slot)">[{{ slot }}]</div>
            @if (pointerLabelFor(slot); as ptr) {
              <div class="c3d-ptr" [class.compact]="cubeSize() < 54" [style.left.px]="xOf(slot)">↑ {{ ptr }}</div>
            }
          }
        </div>
      </div>

      <!-- Live Explanation Bar (thick amber left border just like reference) -->
      <div class="c3d-msg" [class.result]="isComplete()" aria-live="polite">
        <div class="c3d-msg-top">
          <span class="c3d-step-pill" [class.result]="isComplete()">{{ activeActionLabel() }}</span>
          <span class="c3d-banner">{{ bannerText() }}</span>
        </div>
        <p class="c3d-narration">
          @if (captionWords().length > 0) {
            @for (w of captionWords(); track $index) {
              <span class="c3d-word" [class.active]="activeWordIdx() === $index">{{ w }}</span>
            }
          } @else {
            <span>{{ revealText() }}</span>
          }
        </p>
      </div>

      <!-- Transport & Clickable Step Segments -->
      @if (!hideTransport()) {
        <div class="c3d-ops">
          <button type="button" class="c3d-btn primary" (click)="togglePlay()">
            {{ isPlaying() ? 'Pause' : isComplete() ? 'Replay' : 'Play' }}
          </button>
          <button type="button" class="c3d-btn" (click)="reset()">Reset</button>
          <button
            type="button"
            class="c3d-btn"
            [attr.aria-pressed]="!isMuted()"
            (click)="toggleMute()"
          >
            {{ isMuted() ? 'Muted' : 'Voice On' }}
          </button>
          <select
            class="c3d-speed"
            [value]="speed()"
            (change)="onSpeedChange($event)"
            aria-label="Playback speed"
          >
            <option [value]="0.75">0.75x</option>
            <option [value]="1">1x</option>
            <option [value]="1.25">1.25x</option>
          </select>
          <span class="c3d-time">{{ currentTime().toFixed(1) }}s / {{ duration().toFixed(1) }}s</span>
        </div>

        <div class="c3d-segments" role="tablist" aria-label="Step segments">
          @for (c of preset().cues; track $index) {
            <button
              type="button"
              role="tab"
              class="c3d-seg"
              [class.active]="activeCueIdx() === $index"
              [class.reached]="activeCueIdx() > $index"
              [class.result]="isComplete() && $index === preset().cues.length - 1"
              [attr.aria-selected]="activeCueIdx() === $index"
              [attr.title]="'Step ' + ($index + 1) + ': ' + (c.label || c.action)"
              (click)="jumpToCue($index)"
            >
              {{ $index + 1 }}
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class ConceptVisualizerComponent implements OnDestroy {
  readonly preset = input.required<ConceptPreset>();
  readonly kicker = input<string>('3D VISUALIZER');
  readonly hideTransport = input<boolean>(false);

  readonly cueStart = output<{ cue: ConceptCue; index: number }>();
  readonly cueEnd = output<{ cue: ConceptCue; index: number }>();
  readonly completed = output<void>();
  readonly playingChange = output<boolean>();
  readonly blocksChange = output<VisualizerBlockSnapshot[]>();

  private arcTimer: ReturnType<typeof setTimeout> | null = null;
  private cueSwapDone = new Set<number>();

  private readonly narrator = inject(VoiceNarratorService);

  private readonly speechAdapter: CueSpeechAdapter = {
    speak: (text, onDone, onWord) => this.narrator.speak(text, onDone, onWord),
    stop: () => this.narrator.stop(),
    setSpeed: (rate) => this.narrator.setSpeed(rate),
    isMuted: () => !this.narrator.voiceOn(),
    setMuted: (muted) => {
      if (muted === this.narrator.voiceOn()) {
        this.narrator.toggleVoice();
      }
    },
  };

  readonly engine = new CueEngine({}, this.speechAdapter);

  protected readonly arrayValues = signal<Array<number | string>>([]);
  protected readonly blocks = signal<Block3DItem[]>([]);
  protected readonly slotIndices = computed(() =>
    Array.from({ length: this.arrayValues().length }, (_, i) => i),
  );
  protected readonly pointers = signal<Record<string, number>>({});
  protected readonly vars = signal<Record<string, string | number>>({});
  protected readonly activeArrow = signal<ConceptArrow | null>(null);
  protected readonly equationText = signal<string | null>(null);
  protected readonly activeCueIdx = signal<number>(-1);
  protected readonly activeActionLabel = signal<string>('ready');
  protected readonly bannerText = signal<string>('Press Play or click any 3D block');
  protected readonly revealText = signal<string>('Click any 3D block to inspect its index.');
  protected readonly captionWords = signal<string[]>([]);
  protected readonly activeWordIdx = signal<number>(-1);
  protected readonly currentTime = signal<number>(0);
  protected readonly duration = signal<number>(12);
  protected readonly isPlaying = signal<boolean>(false);
  protected readonly isComplete = signal<boolean>(false);
  protected readonly isMuted = signal<boolean>(!this.narrator.voiceOn());
  protected readonly speed = signal<number>(1);

  protected readonly stride = computed(() => (this.arrayValues().length >= 7 ? 62 : 70));
  protected readonly cubeSize = computed(() => (this.arrayValues().length >= 7 ? 46 : 54));

  protected readonly stageWidth = computed(() => {
    const n = Math.max(4, this.arrayValues().length);
    return Math.max(310, 24 + n * this.stride() + 14);
  });

  protected readonly varEntries = computed(() =>
    Object.entries(this.vars()).map(([key, value]) => ({ key, value })),
  );

  constructor() {
    this.narrator.setLang('en');
    const clampedSpeed = Math.max(0.75, Math.min(1.25, this.narrator.speed()));
    this.speed.set(clampedSpeed);
    this.engine.setSpeed(clampedSpeed);

    this.engine.on('onStateChange', (ev) => {
      if (ev.type === 'loaded' || ev.type === 'reset') {
        this.resetVisuals(ev.config);
        this.isComplete.set(false);
        this.isPlaying.set(false);
        this.playingChange.emit(false);
      } else if (ev.type === 'playing') {
        this.isPlaying.set(true);
        this.isComplete.set(false);
        this.playingChange.emit(true);
      } else if (ev.type === 'paused') {
        this.isPlaying.set(false);
        this.playingChange.emit(false);
      } else if (ev.type === 'completed') {
        this.isPlaying.set(false);
        this.isComplete.set(true);
        this.playingChange.emit(false);
      } else if (ev.type === 'mute') {
        this.isMuted.set(ev.muted);
      } else if (ev.type === 'speed') {
        this.speed.set(ev.speed);
      }
    });

    this.engine.on('onCueStart', (cue, index, meta) => {
      this.applyCue(cue, index, meta.seek);
      this.cueStart.emit({ cue, index });
    });

    this.engine.on('onCueEnd', (cue, index) => {
      this.cueEnd.emit({ cue, index });
    });

    this.engine.on('onWord', (_word, wordIndex) => {
      this.activeWordIdx.set(wordIndex);
    });

    this.engine.on('onTrigger', (trigger, _cue, cueIdx) => {
      this.applyWordTrigger(trigger, cueIdx);
    });

    this.engine.on('onComplete', () => {
      this.completed.emit();
    });

    this.engine.on('onTick', (t, dur) => {
      this.currentTime.set(t);
      this.duration.set(dur);
    });

    effect(() => {
      const p = this.preset();
      untracked(() => {
        this.engine.loadCues(p);
        if (p.cues.length > 0) {
          this.applyCue(p.cues[0], 0, true);
          this.engine.activeCueIndex = 0;
        }
      });
    });
  }

  ngOnDestroy(): void {
    if (this.arcTimer) clearTimeout(this.arcTimer);
    this.engine.destroy();
  }

  protected swapArcPath(fromSlot: number, toSlot: number, top: boolean): string {
    const half = this.cubeSize() / 2;
    const ax = this.xOf(fromSlot) + half;
    const bx = this.xOf(toSlot) + half;
    const mid = (ax + bx) / 2;
    const base = top ? 88 : 148;
    const ctrl = top ? 34 : 196;
    return `M ${ax} ${base} Q ${mid} ${ctrl} ${bx} ${base}`;
  }

  protected xOf(index: number): number {
    return 12 + index * this.stride();
  }

  protected pointerLabelFor(index: number): string {
    const names = Object.entries(this.pointers())
      .filter(([, idx]) => idx === index)
      .map(([name]) => name);
    return names.join('/');
  }

  play(): void {
    this.engine.play();
  }

  pause(): void {
    this.engine.pause();
  }

  togglePlay(): void {
    if (this.isPlaying()) this.pause();
    else this.play();
  }

  reset(): void {
    this.engine.reset();
    const first = this.preset().cues[0];
    if (first) {
      this.applyCue(first, 0, true);
      this.engine.activeCueIndex = 0;
    }
  }

  toggleMute(): void {
    this.engine.mute();
  }

  jumpToCue(index: number, keepPlaying = false): void {
    const cue = this.preset().cues[index];
    if (!cue) return;
    this.engine.pause();
    this.engine.seek(cue.t, { speak: !keepPlaying });
    if (keepPlaying) {
      this.engine.play();
    }
  }

  setSpeedRate(rate: number): void {
    this.engine.setSpeed(rate);
  }

  protected onSpeedChange(ev: Event): void {
    this.engine.setSpeed(Number((ev.target as HTMLSelectElement).value));
  }

  protected inspectCell(index: number): void {
    this.engine.pause();
    const cur = this.blocks();
    const target = cur.find((b) => b.slot === index);
    if (!target) return;
    this.blocks.set(
      cur.map((b) => ({
        ...b,
        color: b.slot === index ? 'amber' : 'neutral',
        dimmed: b.slot !== index,
        lift: b.slot === index,
      })),
    );
    this.equationText.set(`arr[${index}] = ${target.val} → O(1)`);
    this.activeActionLabel.set(`access(${index})`);
    this.bannerText.set('Instant index jump');
    const msg = `The computer calculates the address and jumps straight to index ${index}, value ${target.val}. That takes constant O of 1 time.`;
    this.captionWords.set(msg.split(/\s+/));
    this.activeWordIdx.set(-1);
    if (!this.isMuted()) {
      this.narrator.speak(msg, undefined, (_w, wi) => this.activeWordIdx.set(wi));
    }
  }

  private resetVisuals(config: ConceptPreset): void {
    this.cueSwapDone.clear();
    if (this.arcTimer) {
      clearTimeout(this.arcTimer);
      this.arcTimer = null;
    }
    this.arrayValues.set([...config.data.array]);
    this.blocks.set(
      config.data.array.map((val, i) => ({
        id: i,
        val,
        slot: i,
        color: 'neutral',
        dimmed: false,
        lift: false,
      })),
    );
    this.pointers.set({ ...(config.data.pointers ?? {}) });
    this.vars.set({ ...(config.data.vars ?? {}) });
    this.activeArrow.set(null);
    this.equationText.set(null);
    this.activeCueIdx.set(-1);
    this.activeActionLabel.set('ready');
    this.bannerText.set('Press Play or click any 3D block');
    this.revealText.set('Click any 3D block to inspect its index.');
    this.captionWords.set([]);
    this.activeWordIdx.set(-1);
    this.duration.set(config.duration);
    this.currentTime.set(0);
  }

  private applyCue(cue: ConceptCue, idx: number, isSeek: boolean): void {
    const cfg = this.engine.config;
    if (!cfg) return;

    // Deterministically rebuild cube identities + slots on seek so swaps glide smoothly!
    let nextBlocks: Block3DItem[];
    if (isSeek || this.blocks().length !== cfg.data.array.length) {
      nextBlocks = cfg.data.array.map((val, i) => ({
        id: i,
        val,
        slot: i,
        color: 'neutral',
        dimmed: false,
        lift: false,
      }));
      for (let i = 0; i <= idx; i++) {
        const c = cfg.cues[i];
        const isCurrentWithWordSwap =
          i === idx && Boolean(c.wordTriggers?.some((wt) => wt.action === 'swap'));
        if (i === idx) {
          // Clear current cue's word-swap keys so replays & seeks re-trigger cleanly.
          for (const k of Array.from(this.cueSwapDone)) {
            if (Math.floor(k / 100) === idx) this.cueSwapDone.delete(k);
          }
        }
        if (isCurrentWithWordSwap && !isSeek) continue;
        if (c.action === 'swap' && c.targets && c.targets.length >= 2) {
          const [a, b] = c.targets;
          const ba = nextBlocks.find((x) => x.slot === a);
          const bb = nextBlocks.find((x) => x.slot === b);
          if (ba && bb) {
            ba.slot = b;
            bb.slot = a;
          }
        }
      }
    } else {
      nextBlocks = this.blocks().map((b) => ({ ...b, color: 'neutral', dimmed: false, lift: false, arc: null }));
      const hasWordSwap = Boolean(cue.wordTriggers?.some((wt) => wt.action === 'swap'));
      if (cue.action === 'swap' && cue.targets && cue.targets.length >= 2 && !hasWordSwap) {
        const [a, b] = cue.targets;
        const ba = nextBlocks.find((x) => x.slot === a);
        const bb = nextBlocks.find((x) => x.slot === b);
        if (ba && bb) {
          ba.slot = b;
          bb.slot = a;
        }
      }
    }

    const activeSet = new Set<number>();
    if (cue.target !== undefined) activeSet.add(cue.target);
    if (cue.targets) cue.targets.forEach((ti) => activeSet.add(ti));
    const shouldDim = Boolean(cue.dimNonActive || cue.action === 'compare');
    const winLo = cue.pointers?.['lo'];
    const winHi = cue.pointers?.['hi'];
    const hasWindow = typeof winLo === 'number' && typeof winHi === 'number';

    nextBlocks = nextBlocks.map((b) => {
      const slot = b.slot;
      const outOfWindow = hasWindow && (slot < winLo || slot > winHi);
      const dimmed =
        outOfWindow || (shouldDim && activeSet.size > 0 && !activeSet.has(slot));
      if (cue.action === 'highlight' && cue.target === slot) {
        return { ...b, color: cue.color ?? 'amber', dimmed: false, lift: true };
      }
      if (cue.action === 'compare' && activeSet.has(slot)) {
        return { ...b, color: 'amber', dimmed: false, lift: true };
      }
      if (cue.action === 'pulse' && cue.target === slot) {
        return { ...b, color: 'amber', dimmed: false, lift: true };
      }
      if (cue.action === 'swap' && activeSet.has(slot)) {
        return { ...b, color: 'green', dimmed: false, lift: true };
      }
      if (cue.action === 'showArrow' && activeSet.has(slot)) {
        return { ...b, color: 'amber', dimmed: false, lift: true };
      }
      if (cue.action === 'showFinal' && activeSet.has(slot)) {
        return { ...b, color: 'green', dimmed: false, lift: true };
      }
      return { ...b, color: 'neutral', dimmed, lift: false };
    });

    this.blocks.set(nextBlocks);
    const orderedVals = [...nextBlocks].sort((a, b) => a.slot - b.slot).map((b) => b.val);
    this.arrayValues.set(orderedVals);
    this.activeCueIdx.set(idx);
    this.activeArrow.set(cue.arrow ?? null);
    this.equationText.set(cue.equation ?? null);
    this.isComplete.set(cue.action === 'showFinal');

    if (cue.pointers) this.pointers.set({ ...cue.pointers });
    if (cue.vars) this.vars.set({ ...this.vars(), ...cue.vars });
    if (cue.reveal) this.revealText.set(cue.reveal);

    this.activeActionLabel.set(`Step ${idx + 1} · ${cue.action}`);
    this.bannerText.set(cue.label ?? '');

    // If this is a live (non-seek) swap cue without a word-trigger swap, animate arcs cleanly!
    const hasWordSwap = Boolean(cue.wordTriggers?.some((wt) => wt.action === 'swap'));
    if (!isSeek && cue.action === 'swap' && cue.targets && cue.targets.length >= 2 && !hasWordSwap) {
      this.markArcPair(nextBlocks, cue.targets[0], cue.targets[1]);
      this.activeArrow.set({ from: cue.targets[0], to: cue.targets[1] });
    }

    this.emitBlocksSnapshot(nextBlocks);

    const text = this.engine.getNarrationText(cue);
    this.captionWords.set(text.split(/\s+/).filter(Boolean));
    this.activeWordIdx.set(-1);
  }

  private applyWordTrigger(trigger: ConceptWordTrigger, cueIdx: number): void {
    let cur = this.blocks().map((b) => ({ ...b }));
    if (trigger.action === 'swap' && trigger.targets && trigger.targets.length >= 2) {
      const [slotA, slotB] = trigger.targets;
      const ba = cur.find((x) => x.slot === slotA);
      const bb = cur.find((x) => x.slot === slotB);
      if (ba && bb && !this.cueSwapDone.has(cueIdx * 100 + slotA * 10 + slotB)) {
        this.cueSwapDone.add(cueIdx * 100 + slotA * 10 + slotB);
        ba.arc = 'up';
        bb.arc = 'down';
        ba.color = 'amber';
        bb.color = 'amber';
        ba.lift = false;
        bb.lift = false;
        ba.dimmed = false;
        bb.dimmed = false;
        ba.slot = slotB;
        bb.slot = slotA;
        this.activeArrow.set({ from: slotA, to: slotB });
        if (this.arcTimer) clearTimeout(this.arcTimer);
        this.arcTimer = setTimeout(() => {
          this.blocks.set(
            this.blocks().map((x) =>
              x.arc ? { ...x, arc: null, color: 'green', lift: false } : x,
            ),
          );
          this.activeArrow.set(null);
          this.emitBlocksSnapshot(this.blocks());
        }, 640);
      }
    } else if (trigger.action === 'highlight' && trigger.target !== undefined) {
      cur = cur.map((b) =>
        b.slot === trigger.target
          ? { ...b, color: trigger.color ?? 'amber', dimmed: false, lift: true, arc: null }
          : { ...b, color: 'neutral', lift: false, arc: null },
      );
    } else if (trigger.action === 'compare' && trigger.targets?.length) {
      const set = new Set(trigger.targets);
      cur = cur.map((b) => ({
        ...b,
        color: set.has(b.slot) ? trigger.color ?? 'amber' : 'neutral',
        dimmed: !set.has(b.slot),
        lift: set.has(b.slot),
        arc: null,
      }));
    } else if (trigger.action === 'pulse') {
      const set = new Set<number>(trigger.targets ?? []);
      if (trigger.target !== undefined) set.add(trigger.target);
      cur = cur.map((b) =>
        set.has(b.slot)
          ? { ...b, color: trigger.color ?? 'amber', lift: true, dimmed: false }
          : b,
      );
    } else if (trigger.action === 'showFinal') {
      const set = new Set<number>(trigger.targets ?? []);
      if (trigger.target !== undefined) set.add(trigger.target);
      cur = cur.map((b) => ({
        ...b,
        color: set.size === 0 || set.has(b.slot) ? 'green' : 'neutral',
        dimmed: set.size > 0 && !set.has(b.slot),
        lift: set.size === 0 || set.has(b.slot),
        arc: null,
      }));
      this.isComplete.set(true);
    }

    this.blocks.set(cur);
    this.arrayValues.set([...cur].sort((a, b) => a.slot - b.slot).map((b) => b.val));
    if (trigger.pointers) this.pointers.set({ ...trigger.pointers });
    if (trigger.vars) this.vars.set({ ...this.vars(), ...trigger.vars });
    if (trigger.equation) this.equationText.set(trigger.equation);
    if (trigger.label) this.bannerText.set(trigger.label);
    this.emitBlocksSnapshot(cur);
  }

  private markArcPair(blocks: Block3DItem[], slotA: number, slotB: number): void {
    const ba = blocks.find((b) => b.slot === slotB); // already swapped
    const bb = blocks.find((b) => b.slot === slotA);
    if (ba) ba.arc = 'up';
    if (bb) bb.arc = 'down';
    if (this.arcTimer) clearTimeout(this.arcTimer);
    this.arcTimer = setTimeout(() => {
      this.blocks.set(this.blocks().map((x) => (x.arc ? { ...x, arc: null } : x)));
      this.activeArrow.set(null);
    }, 640);
  }

  private emitBlocksSnapshot(blocks: Block3DItem[]): void {
    const ordered = [...blocks].sort((a, b) => a.slot - b.slot);
    this.blocksChange.emit(
      ordered.map((b) => ({
        val: b.val,
        state:
          b.color === 'green'
            ? 'found'
            : b.color === 'amber' || b.color === 'blue'
              ? 'active'
              : b.dimmed
                ? 'dim'
                : 'idle',
      })),
    );
  }
}
