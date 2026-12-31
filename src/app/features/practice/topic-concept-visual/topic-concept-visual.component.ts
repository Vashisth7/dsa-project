import { Component, input } from '@angular/core';
import { ConceptVisualType } from '../../../data/topic-concepts';

@Component({
  selector: 'dsa-topic-concept-visual',
  standalone: true,
  template: `
    <div class="tcv-stage" [attr.data-type]="visualType()">
      @switch (visualType()) {
        @case ('arrays') {
          <div class="tcv-caption-top">Scan once: track <strong>maxVal</strong></div>
          <div class="tcv-arr-row">
            @for (item of arrItems; track $index) {
              <div class="tcv-cell" [class.win]="item === 9" [style.animation-delay.ms]="$index * 280">
                <span class="tcv-idx">{{ $index }}</span>
                <strong>{{ item }}</strong>
              </div>
            }
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">arr[2] = 9 → O(1) read</span>
            <span class="tcv-chip ok">maxVal = 9 ✓</span>
          </div>
        }

        @case ('strings') {
          <div class="tcv-caption-top">Palindrome check on <strong>"radar"</strong></div>
          <div class="tcv-arr-row">
            @for (ch of strItems; track $index) {
              <div class="tcv-cell-col">
                <span class="tcv-mini-ptr" [class.show]="$index === 0 || $index === 4">{{ $index === 0 ? 'L' : $index === 4 ? 'R' : '' }}</span>
                <div class="tcv-cell" [class.win]="$index === 0 || $index === 4" [class.accent]="$index === 1 || $index === 3">
                  <span class="tcv-idx">{{ $index }}</span>
                  <strong>{{ ch }}</strong>
                </div>
              </div>
            }
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip ok">r==r · a==a · d ✓</span>
            <span class="tcv-chip">immutable in Java/Py</span>
          </div>
        }

        @case ('recursion') {
          <div class="tcv-caption-top">Call stack trace: <strong>factorial(3)</strong></div>
          <div class="tcv-stack">
            <div class="tcv-frame f3"><span>f(3) = 3 × f(2)</span><small>→ 6</small></div>
            <div class="tcv-frame f2"><span>f(2) = 2 × f(1)</span><small>→ 2</small></div>
            <div class="tcv-frame base"><span>f(1) base case</span><small>return 1</small></div>
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">push down ↓</span>
            <span class="tcv-chip ok">unwind: 1 → 2 → 6 ↑</span>
          </div>
        }

        @case ('searching') {
          <div class="tcv-caption-top">Sorted search: find <strong>23</strong> (mid = 3 → 12 &lt; 23)</div>
          <div class="tcv-arr-row compact">
            @for (v of bsItems; track $index) {
              <div class="tcv-cell-col">
                <span class="tcv-mini-ptr" [class.show]="$index === 3 || $index === 5">{{ $index === 3 ? 'old M' : $index === 5 ? 'M=5' : '' }}</span>
                <div class="tcv-cell sm2" [class.dim]="$index <= 3" [class.win]="$index === 5">
                  <span class="tcv-idx">{{ $index }}</span>
                  <strong>{{ v }}</strong>
                </div>
              </div>
            }
          </div>
          <div class="tcv-search-track">
            <div class="tcv-halve-bar"></div>
            <span class="tcv-halve-label">50% cut / step → O(log n)</span>
          </div>
        }

        @case ('sorting') {
          <div class="tcv-caption-top">Merge Sort: <strong>[5, 1, 4, 2] → [1, 2, 4, 5]</strong></div>
          <div class="tcv-sort-compare">
            <div class="tcv-bars">
              <div class="tcv-bcol"><span class="tcv-bar" style="height: 54px"></span><small>5</small></div>
              <div class="tcv-bcol"><span class="tcv-bar" style="height: 18px"></span><small>1</small></div>
              <div class="tcv-bcol"><span class="tcv-bar" style="height: 44px"></span><small>4</small></div>
              <div class="tcv-bcol"><span class="tcv-bar" style="height: 26px"></span><small>2</small></div>
            </div>
            <span class="tcv-arrow">⟶</span>
            <div class="tcv-bars sorted">
              <div class="tcv-bcol"><span class="tcv-bar ok" style="height: 18px"></span><small>1</small></div>
              <div class="tcv-bcol"><span class="tcv-bar ok" style="height: 26px"></span><small>2</small></div>
              <div class="tcv-bcol"><span class="tcv-bar ok" style="height: 44px"></span><small>4</small></div>
              <div class="tcv-bcol"><span class="tcv-bar ok" style="height: 54px"></span><small>5</small></div>
            </div>
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">split → sort → merge</span>
            <span class="tcv-chip ok">stable O(n log n)</span>
          </div>
        }

        @case ('hashing') {
          <div class="tcv-caption-top">Two Sum: <strong>[2, 7, 11], target = 9</strong></div>
          <div class="tcv-hash-flow">
            <div class="tcv-hash-node key">i=1: num=7</div>
            <span class="tcv-arrow">⟶</span>
            <div class="tcv-hash-node">need = 2</div>
            <span class="tcv-arrow">⟶</span>
            <div class="tcv-hash-node hit">seen[2] = 0 ✓</div>
          </div>
          <div class="tcv-compare-grid">
            <div class="bad"><strong>Brute: O(n²)</strong><span>Checks every pair</span></div>
            <div class="ok"><strong>Map: O(n)</strong><span>Result: [0, 1]</span></div>
          </div>
        }

        @case ('two-pointers') {
          <div class="tcv-caption-top">Reverse in-place: <strong>"hello" → "olleh"</strong></div>
          <div class="tcv-arr-row">
            @for (ch of tpItems; track $index) {
              <div class="tcv-cell-col">
                <span class="tcv-mini-ptr" [class.show]="$index === 0 || $index === 4">{{ $index === 0 ? 'L→' : $index === 4 ? '←R' : '' }}</span>
                <div class="tcv-cell" [class.accent]="$index === 0" [class.win]="$index === 4">
                  <span class="tcv-idx">{{ $index }}</span>
                  <strong>{{ ch }}</strong>
                </div>
              </div>
            }
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">h⇄o · e⇄l</span>
            <span class="tcv-chip ok">2 swaps · O(1) space</span>
          </div>
        }

        @case ('sliding-window') {
          <div class="tcv-caption-top">Max sum k = 3 on <strong>[2, 1, 5, 1, 3]</strong></div>
          <div class="tcv-win-wrap">
            <div class="tcv-win-frame"></div>
            <div class="tcv-arr-row compact">
              @for (item of winItems; track $index) {
                <div class="tcv-cell sm"><strong>{{ item }}</strong></div>
              }
            </div>
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip">8 → 7 → <strong>9</strong></span>
            <span class="tcv-chip ok">max = 9 · O(n)</span>
          </div>
        }

        @case ('prefix-sum') {
          <div class="tcv-caption-top">Range <strong>sum(1..3)</strong> on [2, 3, 1, 4]</div>
          <div class="tcv-prefix-row">
            @for (p of prefixItems; track $index) {
              <div class="tcv-prefix-col">
                <div class="tcv-pbar" [class.hi]="$index === 0 || $index === 3" [style.height.px]="p.h">
                  <strong>{{ p.sum }}</strong>
                </div>
                <span>P[{{ $index }}]</span>
              </div>
            }
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip ok">P[3] − P[0] = 10 − 2 = 8</span>
            <span class="tcv-chip">3+1+4 = 8 ✓</span>
          </div>
        }

        @case ('bit-manipulation') {
          <div class="tcv-caption-top">Find unique in <strong>[4, 1, 2, 1, 2]</strong> using XOR</div>
          <div class="tcv-xor-row">
            <span class="tcv-xbadge cancel">1 ^ 1 = 0</span>
            <span class="tcv-xbadge cancel">2 ^ 2 = 0</span>
            <span class="tcv-xbadge win">4 ^ 0 = 4 ✓</span>
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">6 (0110) &amp; 1 = 0 (even)</span>
            <span class="tcv-chip">O(1) space</span>
          </div>
        }

        @case ('math-basics') {
          <div class="tcv-caption-top">Euclid <strong>gcd(48, 18)</strong> &amp; Sieve primes ≤ 11</div>
          <div class="tcv-gcd-row">
            <span>(48,18)</span><b>→</b><span>(18,12)</span><b>→</b><span>(12,6)</span><b>→</b><strong class="ok">6</strong>
          </div>
          <div class="tcv-sieve">
            @for (n of sieveNums; track n) {
              <span class="tcv-sieve-cell" [class.prime]="isPrimeDemo(n)">{{ n }}</span>
            }
          </div>
        }

        @case ('matrix') {
          <div class="tcv-caption-top">3×3 Spiral: <strong>1→2→3→6→9→8→7→4→5</strong></div>
          <div class="tcv-matrix">
            @for (c of matrixCells; track c; let i = $index) {
              <div class="tcv-mcell" [class.center]="c === 5" [style.animation-delay.ms]="spiralDelay(c)">{{ c }}</div>
            }
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">shrink top/right/bottom/left</span>
            <span class="tcv-chip">4-dir dr/dc</span>
          </div>
        }

        @case ('linked-list') {
          <div class="tcv-caption-top">Reverse pointers: <strong>1→2→3</strong> becomes <strong>3→2→1</strong></div>
          <div class="tcv-ll-row">
            <span class="tcv-null">null</span>
            <span class="tcv-arrow flow">←</span>
            <div class="tcv-ll-node"><strong>1</strong></div>
            <span class="tcv-arrow flow d2">←</span>
            <div class="tcv-ll-node"><strong>2</strong></div>
            <span class="tcv-arrow flow d3">←</span>
            <div class="tcv-ll-node head"><strong>3</strong><small>head</small></div>
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">save next first!</span>
            <span class="tcv-chip ok">O(1) extra space</span>
          </div>
        }

        @case ('stack-queue') {
          <div class="tcv-caption-top">Stack validates <strong>"{{ '{' }}[()]{{ '}' }}"</strong> · Queue serves FIFO</div>
          <div class="tcv-sq-grid">
            <div class="tcv-sq-box">
              <small>STACK (LIFO)</small>
              <div class="tcv-sq-items stack">
                <span class="top">( ↔ )</span>
                <span>[ ↔ ]</span>
                <span>{{ '{' }} ↔ {{ '}' }}</span>
              </div>
            </div>
            <div class="tcv-sq-box">
              <small>QUEUE (FIFO)</small>
              <div class="tcv-sq-items queue">
                <span class="front">1</span>
                <span>2</span>
                <span>3</span>
              </div>
            </div>
          </div>
        }

        @case ('trees') {
          <div class="tcv-caption-top">DFS Orders on <strong>1(2(4,5), 3)</strong></div>
          <svg class="tcv-svg" viewBox="0 0 220 106" aria-hidden="true">
            <line x1="110" y1="20" x2="62" y2="56" class="tcv-edge" />
            <line x1="110" y1="20" x2="158" y2="56" class="tcv-edge" />
            <line x1="62" y1="56" x2="34" y2="90" class="tcv-edge" />
            <line x1="62" y1="56" x2="90" y2="90" class="tcv-edge" />
            <circle cx="110" cy="20" r="14" class="tcv-node n1" />
            <text x="110" y="24" text-anchor="middle" class="tcv-ntext">1</text>
            <circle cx="62" cy="56" r="13" class="tcv-node n2" />
            <text x="62" y="60" text-anchor="middle" class="tcv-ntext">2</text>
            <circle cx="158" cy="56" r="13" class="tcv-node n3" />
            <text x="158" y="60" text-anchor="middle" class="tcv-ntext">3</text>
            <circle cx="34" cy="90" r="12" class="tcv-node n4" />
            <text x="34" y="94" text-anchor="middle" class="tcv-ntext">4</text>
            <circle cx="90" cy="90" r="12" class="tcv-node n5" />
            <text x="90" y="94" text-anchor="middle" class="tcv-ntext">5</text>
          </svg>
          <div class="tcv-chip-row">
            <span class="tcv-chip">Pre: 1 2 4 5 3</span>
            <span class="tcv-chip ok">In: 4 2 5 1 3</span>
          </div>
        }

        @case ('graphs') {
          <div class="tcv-caption-top">BFS Layers: <strong>A (0) → B,C (1) → D (2)</strong></div>
          <svg class="tcv-svg" viewBox="0 0 220 106" aria-hidden="true">
            <line x1="48" y1="53" x2="110" y2="20" class="tcv-edge" />
            <line x1="48" y1="53" x2="110" y2="86" class="tcv-edge" />
            <line x1="110" y1="20" x2="172" y2="53" class="tcv-edge" />
            <line x1="110" y1="86" x2="172" y2="53" class="tcv-edge" />
            <line x1="110" y1="20" x2="110" y2="86" class="tcv-edge" />
            <circle cx="48" cy="53" r="14" class="tcv-node n1" />
            <text x="48" y="57" text-anchor="middle" class="tcv-ntext">A</text>
            <circle cx="110" cy="20" r="13" class="tcv-node n2" />
            <text x="110" y="24" text-anchor="middle" class="tcv-ntext">B</text>
            <circle cx="110" cy="86" r="13" class="tcv-node n2" />
            <text x="110" y="90" text-anchor="middle" class="tcv-ntext">C</text>
            <circle cx="172" cy="53" r="14" class="tcv-node heap-top" />
            <text x="172" y="57" text-anchor="middle" class="tcv-ntext bold">D</text>
          </svg>
          <div class="tcv-chip-row">
            <span class="tcv-chip ok">Shortest A→D = 2</span>
            <span class="tcv-chip">visited on enqueue</span>
          </div>
        }

        @case ('dp') {
          <div class="tcv-caption-top">Tabulation: <strong>fib(5) = 5</strong> (reuse saved cells)</div>
          <div class="tcv-arr-row compact">
            @for (val of dpItems; track $index) {
              <div class="tcv-cell tcv-dp-cell" [class.win]="$index === 5" [style.animation-delay.ms]="$index * 240">
                <span class="tcv-idx">d[{{ $index }}]</span>
                <strong>{{ val }}</strong>
              </div>
            }
          </div>
          <div class="tcv-chip-row">
            <span class="tcv-chip accent">d[3]+d[4] = 2+3 = 5</span>
            <span class="tcv-chip ok">O(2ⁿ) → O(n)</span>
          </div>
        }

        @case ('greedy') {
          <div class="tcv-caption-top">Sort by finish time → max non-overlap = <strong>2</strong></div>
          <div class="tcv-greedy-rows">
            <div class="tcv-grow"><span class="tcv-gpick">A (1–3) ✓</span></div>
            <div class="tcv-grow"><span class="tcv-gskip">B (2–5) overlaps</span></div>
            <div class="tcv-grow"><span class="tcv-gpick c2">C (3–6) ✓</span></div>
            <div class="tcv-grow"><span class="tcv-gskip d2">D (5–7) overlaps</span></div>
          </div>
        }

        @case ('heap') {
          <div class="tcv-caption-top">Min-Heap [8,5,1,6]: <strong>pop() → 1, next = 5</strong></div>
          <svg class="tcv-svg" viewBox="0 0 220 106" aria-hidden="true">
            <line x1="110" y1="22" x2="62" y2="66" class="tcv-edge" />
            <line x1="110" y1="22" x2="158" y2="66" class="tcv-edge" />
            <line x1="62" y1="66" x2="36" y2="96" class="tcv-edge" />
            <circle cx="110" cy="22" r="16" class="tcv-node heap-top" />
            <text x="110" y="27" text-anchor="middle" class="tcv-ntext bold">1</text>
            <circle cx="62" cy="66" r="14" class="tcv-node n2" />
            <text x="62" y="71" text-anchor="middle" class="tcv-ntext">5</text>
            <circle cx="158" cy="66" r="14" class="tcv-node n3" />
            <text x="158" y="71" text-anchor="middle" class="tcv-ntext">8</text>
            <circle cx="36" cy="96" r="11" class="tcv-node n4" />
            <text x="36" y="100" text-anchor="middle" class="tcv-ntext">6</text>
          </svg>
          <div class="tcv-chip-row">
            <span class="tcv-chip ok">peek = 1 · O(1)</span>
            <span class="tcv-chip">pop/push · O(log n)</span>
          </div>
        }
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }

    .tcv-stage {
      width: 100%;
      min-height: 176px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 16px;
      border: 1px solid color-mix(in srgb, var(--accent) 24%, var(--border));
      border-radius: 14px;
      background:
        radial-gradient(color-mix(in srgb, var(--border) 68%, transparent) 1px, transparent 1px),
        color-mix(in srgb, var(--bg) 72%, transparent);
      background-size: 16px 16px;
      backdrop-filter: blur(10px);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
    }

    .tcv-caption-top {
      font-size: 11.5px;
      color: var(--text-muted);
      text-align: center;
    }

    .tcv-caption-top strong {
      color: var(--text-primary);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
    }

    .tcv-arr-row {
      display: flex;
      align-items: flex-end;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .tcv-cell-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
    }

    .tcv-mini-ptr {
      min-height: 15px;
      padding: 0 5px;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 9.5px;
      font-weight: 700;
      color: transparent;
      border-radius: 4px;
    }

    .tcv-mini-ptr.show {
      color: #ffffff;
      background: var(--accent);
    }

    .tcv-cell {
      position: relative;
      width: 48px;
      height: 48px;
      border-radius: 10px;
      border: 1.5px solid var(--border);
      background: color-mix(in srgb, var(--surface) 90%, transparent);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-primary);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      animation: tcvPulse 2.6s ease-in-out infinite;
    }

    .tcv-cell.sm { width: 38px; height: 38px; animation: none; }
    .tcv-cell.sm2 { width: 36px; height: 40px; animation: none; }
    .tcv-cell.sm2 strong { font-size: 12px; }
    .tcv-cell.dim { opacity: 0.3; border-style: dashed; }
    .tcv-cell.accent { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 16%, var(--surface)); }
    .tcv-cell.win { border-color: #10b981; background: rgba(16, 185, 129, 0.16); color: #10b981; }
    .tcv-cell strong { font-size: 14px; }
    .tcv-idx { position: absolute; top: 2px; left: 4px; font-size: 8.5px; color: var(--text-muted); }

    .tcv-dp-cell { width: 44px; height: 46px; animation: tcvFill 2.8s ease-in-out infinite; }
    .tcv-dp-cell strong { font-size: 13px; }

    .tcv-chip-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
    .tcv-chip {
      padding: 4px 9px;
      border-radius: 99px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-muted);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
      font-weight: 600;
    }
    .tcv-chip.accent { border-color: color-mix(in srgb, var(--accent) 55%, var(--border)); color: color-mix(in srgb, var(--accent) 85%, var(--text-primary)); }
    .tcv-chip.ok { border-color: rgba(16, 185, 129, 0.55); background: rgba(16, 185, 129, 0.12); color: #10b981; }

    /* Recursion stack */
    .tcv-stack { width: min(270px, 100%); display: flex; flex-direction: column; gap: 6px; }
    .tcv-frame {
      display: flex; justify-content: space-between; align-items: center;
      padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface);
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; color: var(--text-primary);
      animation: tcvPulse 2.4s ease-in-out infinite;
    }
    .tcv-frame small { color: #10b981; font-weight: 700; }
    .tcv-frame.f2 { animation-delay: 0.35s; }
    .tcv-frame.base { border-color: #10b981; background: rgba(16, 185, 129, 0.14); animation-delay: 0.7s; }

    /* Search halving bar */
    .tcv-search-track { position: relative; width: min(290px, 100%); height: 28px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); padding: 3px; overflow: hidden; }
    .tcv-halve-bar {
      height: 100%; border-radius: 5px; background: linear-gradient(90deg, var(--accent), var(--accent-cyan, #22d3ee));
      animation: tcvHalve 4.4s cubic-bezier(.22,1,.36,1) infinite;
    }
    .tcv-halve-label {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      color: var(--text-primary); font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10.5px; font-weight: 700; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55); pointer-events: none;
    }

    /* Sorting compare */
    .tcv-sort-compare { display: flex; align-items: center; gap: 12px; }
    .tcv-bars { display: flex; align-items: flex-end; gap: 6px; padding: 6px 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); }
    .tcv-bcol { display: flex; flex-direction: column; align-items: center; gap: 2px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10px; color: var(--text-muted); }
    .tcv-bar { width: 16px; border-radius: 4px 4px 2px 2px; background: color-mix(in srgb, var(--accent) 70%, var(--accent-cyan, #22d3ee)); }
    .tcv-bar.ok { background: #10b981; }

    /* Hashing */
    .tcv-hash-flow { display: flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 6px; }
    .tcv-hash-node { padding: 7px 10px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--surface); color: var(--text-primary); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; font-weight: 700; }
    .tcv-hash-node.key { border-color: var(--accent); animation: tcvPulse 2s infinite; }
    .tcv-hash-node.hit { border-color: #10b981; background: rgba(16, 185, 129, 0.14); color: #10b981; animation: tcvPulse 2s 0.6s infinite; }
    .tcv-arrow { color: var(--accent); font-weight: 700; }
    .tcv-compare-grid { width: min(290px, 100%); display: grid; grid-template-columns: 1fr 1fr; gap: 8px; text-align: center; font-size: 11px; }
    .tcv-compare-grid div { padding: 7px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); display: flex; flex-direction: column; gap: 2px; }
    .tcv-compare-grid span { color: var(--text-muted); }
    .tcv-compare-grid .bad strong { color: #f43f5e; font-family: 'JetBrains Mono', ui-monospace, monospace; }
    .tcv-compare-grid .ok { border-color: rgba(16, 185, 129, 0.55); background: rgba(16, 185, 129, 0.1); }
    .tcv-compare-grid .ok strong { color: #10b981; font-family: 'JetBrains Mono', ui-monospace, monospace; }

    /* Sliding window */
    .tcv-win-wrap { position: relative; padding: 8px; }
    .tcv-win-frame {
      position: absolute; top: 2px; bottom: 2px; left: 2px; width: 138px;
      border-radius: 10px; border: 2px solid var(--accent-cyan, #22d3ee);
      background: rgba(34, 211, 238, 0.12); pointer-events: none;
      animation: tcvSlideWin 3s ease-in-out infinite;
    }

    /* Prefix sum */
    .tcv-prefix-row { display: flex; align-items: flex-end; gap: 10px; height: 82px; }
    .tcv-prefix-col { display: flex; flex-direction: column; align-items: center; gap: 4px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10.5px; color: var(--text-muted); }
    .tcv-pbar { width: 38px; border-radius: 6px; background: color-mix(in srgb, var(--accent) 55%, var(--surface)); color: #fff; display: flex; align-items: flex-start; justify-content: center; padding-top: 4px; font-size: 11px; }
    .tcv-pbar.hi { background: linear-gradient(180deg, var(--accent-cyan, #22d3ee), var(--accent)); box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 35%, transparent); }

    /* XOR bits */
    .tcv-xor-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; font-weight: 700; }
    .tcv-xbadge { padding: 8px 12px; border-radius: 9px; border: 1.5px solid var(--border); background: var(--surface); }
    .tcv-xbadge.cancel { opacity: 0.65; text-decoration: line-through; }
    .tcv-xbadge.win { border-color: #10b981; background: rgba(16, 185, 129, 0.16); color: #10b981; animation: tcvPulse 2s infinite; }

    /* GCD + Sieve */
    .tcv-gcd-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; color: var(--text-primary); }
    .tcv-gcd-row span { padding: 4px 7px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface); }
    .tcv-gcd-row b { color: var(--accent); }
    .tcv-gcd-row .ok { padding: 4px 10px; border-radius: 6px; border: 1px solid #10b981; background: rgba(16, 185, 129, 0.16); color: #10b981; }
    .tcv-sieve { display: grid; grid-template-columns: repeat(5, 34px); gap: 6px; }
    .tcv-sieve-cell { height: 30px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface); color: var(--text-muted); opacity: 0.42; display: grid; place-items: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; text-decoration: line-through; }
    .tcv-sieve-cell.prime { opacity: 1; text-decoration: none; border-color: #10b981; background: rgba(16, 185, 129, 0.16); color: #10b981; font-weight: 700; }

    /* Matrix */
    .tcv-matrix { display: grid; grid-template-columns: repeat(3, 38px); gap: 6px; }
    .tcv-mcell { height: 38px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--surface); display: grid; place-items: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; font-weight: 700; animation: tcvPulse 3s ease-in-out infinite; }
    .tcv-mcell.center { border-color: #10b981; background: rgba(16, 185, 129, 0.16); color: #10b981; }

    /* Linked List */
    .tcv-ll-row { display: flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 6px; }
    .tcv-ll-node { display: flex; align-items: center; border: 1.5px solid var(--accent); border-radius: 8px; background: var(--surface); overflow: hidden; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; }
    .tcv-ll-node strong { padding: 7px 12px; }
    .tcv-ll-node.head { border-color: #10b981; }
    .tcv-ll-node small { padding: 7px 6px; background: rgba(16, 185, 129, 0.16); color: #10b981; font-size: 9.5px; font-weight: 700; }
    .tcv-null { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; color: var(--text-muted); padding: 5px 8px; border: 1px dashed var(--border); border-radius: 6px; }
    .tcv-arrow.flow { animation: tcvPulse 1.8s ease-in-out infinite; }
    .tcv-arrow.flow.d2 { animation-delay: 0.35s; }
    .tcv-arrow.flow.d3 { animation-delay: 0.7s; }

    /* Stack & Queue */
    .tcv-sq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: min(300px, 100%); }
    .tcv-sq-box { text-align: center; display: flex; flex-direction: column; gap: 6px; }
    .tcv-sq-box small { font-size: 10px; font-weight: 700; letter-spacing: 0.06em; color: var(--text-muted); }
    .tcv-sq-items { display: flex; gap: 4px; padding: 6px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface); }
    .tcv-sq-items.stack { flex-direction: column; align-items: stretch; }
    .tcv-sq-items.queue { flex-direction: row; justify-content: center; align-items: center; height: 100%; }
    .tcv-sq-items span { padding: 3px 8px; border-radius: 5px; border: 1px solid var(--border); background: var(--bg); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 700; }
    .tcv-sq-items span.top, .tcv-sq-items span.front { border-color: #10b981; background: rgba(16, 185, 129, 0.16); color: #10b981; animation: tcvPulse 1.8s infinite; }

    /* SVGs */
    .tcv-svg { width: 220px; height: 104px; overflow: visible; }
    .tcv-edge { stroke: color-mix(in srgb, var(--accent) 55%, var(--border)); stroke-width: 2; }
    .tcv-node { fill: var(--surface); stroke: var(--accent); stroke-width: 2; animation: tcvPulse 2.4s ease-in-out infinite; }
    .tcv-node.n2 { animation-delay: 0.4s; }
    .tcv-node.n3 { animation-delay: 0.8s; }
    .tcv-node.n4 { animation-delay: 1.1s; }
    .tcv-node.n5 { animation-delay: 1.4s; }
    .tcv-node.heap-top { fill: rgba(16, 185, 129, 0.2); stroke: #10b981; }
    .tcv-ntext { fill: var(--text-primary); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11.5px; font-weight: 600; }
    .tcv-ntext.bold { fill: #10b981; font-weight: 800; }

    /* Greedy */
    .tcv-greedy-rows { width: min(300px, 100%); display: flex; flex-direction: column; gap: 6px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10.5px; }
    .tcv-grow { height: 24px; border-radius: 6px; background: var(--surface); border: 1px solid var(--border); padding: 2px; display: flex; align-items: center; }
    .tcv-gpick, .tcv-gskip { height: 100%; border-radius: 4px; display: inline-flex; align-items: center; padding: 0 8px; font-weight: 700; white-space: nowrap; }
    .tcv-gpick { background: rgba(16, 185, 129, 0.18); border: 1px solid #10b981; color: #10b981; }
    .tcv-gpick.c2 { margin-left: 88px; }
    .tcv-gskip { background: rgba(244, 63, 94, 0.1); border: 1px dashed rgba(244, 63, 94, 0.45); color: var(--text-muted); margin-left: 28px; }
    .tcv-gskip.d2 { margin-left: 120px; }

    @keyframes tcvPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
    @keyframes tcvFill { 0%, 20% { opacity: 0.42; } 50%, 100% { opacity: 1; } }
    @keyframes tcvHalve { 0%, 10% { width: 100%; } 34%, 46% { width: 50%; } 70%, 82% { width: 28%; } 94%, 100% { width: 18%; } }
    @keyframes tcvSlideWin { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(88px); } }

    @media (prefers-reduced-motion: reduce) {
      .tcv-stage * { animation: none !important; }
    }
  `,
})
export class TopicConceptVisualComponent {
  readonly visualType = input.required<ConceptVisualType>();

  protected readonly arrItems = [7, 2, 9, -3];
  protected readonly strItems = ['r', 'a', 'd', 'a', 'r'];
  protected readonly bsItems = [2, 5, 8, 12, 16, 23, 38];
  protected readonly tpItems = ['h', 'e', 'l', 'l', 'o'];
  protected readonly winItems = [2, 1, 5, 1, 3];
  protected readonly dpItems = [0, 1, 1, 2, 3, 5];
  protected readonly sieveNums = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  protected readonly matrixCells = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  protected readonly prefixItems = [
    { v: 2, sum: 2, h: 24 },
    { v: 3, sum: 5, h: 38 },
    { v: 1, sum: 6, h: 46 },
    { v: 4, sum: 10, h: 68 },
  ];

  protected isPrimeDemo(n: number): boolean {
    return n === 2 || n === 3 || n === 5 || n === 7 || n === 11;
  }

  protected spiralDelay(val: number): number {
    const order = [1, 2, 3, 6, 9, 8, 7, 4, 5];
    return order.indexOf(val) * 220;
  }
}
