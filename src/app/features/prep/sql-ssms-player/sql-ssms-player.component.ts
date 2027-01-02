import {
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { SqlQuestion } from '../../../data/sql-data';
import { VoiceNarratorService } from '../../../core/services/voice-narrator.service';

interface SqlToken {
  text: string;
  kind: 'kw' | 'str' | 'num' | 'cmt' | 'fn' | 'plain';
}

interface SqlExecStep {
  phase: string;
  badge: string;
  title: string;
  clauseSnippet: string;
  explanation: string;
  narration: string;
  lineIndices: number[];
  rowMode: 'all' | 'filter' | 'group' | 'select' | 'sort' | 'final';
  highlightCols?: number[];
  hiddenRows?: number[];
}

interface GridRow {
  cells: string[];
  state: 'normal' | 'match' | 'filtered' | 'sorted';
}

const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS',
  'ON', 'AS', 'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'GROUP', 'BY', 'HAVING', 'ORDER',
  'ASC', 'DESC', 'LIMIT', 'TOP', 'OFFSET', 'FETCH', 'NEXT', 'ROWS', 'ONLY', 'DISTINCT',
  'UNION', 'ALL', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'CREATE', 'DATABASE', 'TABLE',
  'IF', 'EXISTS', 'USE', 'SHOW', 'DATABASES', 'DROP', 'ALTER', 'ADD', 'COLUMN', 'INSERT',
  'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'TRUNCATE', 'PROCEDURE', 'TRIGGER', 'BEGIN',
  'DECLARE', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'INDEX', 'VIEW', 'WITH', 'OVER',
  'PARTITION', 'BETWEEN', 'LIKE', 'DEFAULT', 'CHECK', 'UNIQUE', 'AUTO_INCREMENT', 'INT',
  'VARCHAR', 'DECIMAL', 'DATE', 'TIMESTAMP', 'BEFORE', 'AFTER', 'FOR', 'EACH', 'ROW',
  'TRANSACTION', 'COMMIT', 'ROLLBACK', 'GRANT', 'REVOKE',
]);

const SQL_FUNCTIONS = new Set([
  'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'COALESCE', 'IFNULL', 'ISNULL', 'NULLIF',
  'ROW_NUMBER', 'RANK', 'DENSE_RANK', 'LAG', 'LEAD', 'CONCAT', 'UPPER', 'LOWER',
  'SUBSTRING', 'LENGTH', 'NOW', 'DATEDIFF', 'ROUND', 'ABS', 'CAST',
]);

@Component({
  selector: 'dsa-sql-ssms-player',
  standalone: true,
  styleUrl: './sql-ssms-player.component.css',
  template: `
    <div class="ssms-wrap">
      <!-- Basics First Card (always read before executing!) -->
      <div class="ssms-basics">
        <span class="ssms-basics-kicker">BASICS FIRST</span>
        <p>{{ basicsSummary() }}</p>
      </div>

      <!-- Authentic SQL Server Management Studio (SSMS) Window -->
      <div
        class="ssms-window"
        role="region"
        [attr.aria-label]="'SQL Server step-by-step simulator for ' + question().title"
      >
        <!-- Title Bar -->
        <div class="ssms-titlebar">
          <div class="ssms-title-left">
            <span class="ssms-logo-dot" aria-hidden="true">DB</span>
            <span class="ssms-title-text">
              SQLQuery1.sql - PlacementPrepDb (sa) - Microsoft SQL Server Management Studio
            </span>
          </div>
          <div class="ssms-win-btns" aria-hidden="true">
            <span>─</span><span>□</span><span>×</span>
          </div>
        </div>

        <!-- SSMS Toolbar -->
        <div class="ssms-toolbar">
          <button
            type="button"
            class="ssms-exec-btn"
            [class.running]="isPlaying()"
            (click)="toggleRun()"
          >
            {{ isPlaying() ? '⏸ Pause' : '▶ Play (F5)' }}
          </button>
          <button
            type="button"
            class="ssms-tool-btn"
            (click)="prevStep()"
            [disabled]="stepIndex() <= 0 && !isTyping()"
            title="Previous execution step"
          >
            Back
          </button>
          <button
            type="button"
            class="ssms-tool-btn"
            (click)="nextStep()"
            [disabled]="stepIndex() >= steps().length - 1 && !isTyping()"
            title="Next execution step"
          >
            Next
          </button>
          <button
            type="button"
            class="ssms-tool-btn"
            (click)="reset()"
            title="Reset simulator"
          >
            ↺ Reset
          </button>

          <span class="ssms-db-chip">DB: <strong>PlacementPrepDb</strong></span>

          <div class="ssms-speed-group" role="group" aria-label="Voice narration speed">
            @for (s of voiceSpeeds; track s) {
              <button
                type="button"
                class="ssms-speed-btn"
                [class.active]="narrator.speed() === s"
                (click)="setSpeed(s)"
              >
                {{ s }}x
              </button>
            }
          </div>

          <button
            type="button"
            class="ssms-tool-btn voice"
            [class.on]="narrator.voiceOn()"
            (click)="toggleVoice()"
          >
            {{ narrator.voiceOn() ? '🔊 Voice On' : '🔇 Muted' }}
          </button>
          <span class="ssms-conn">● Connected</span>
        </div>

        <!-- Split Workspace: Mini Object Explorer + Query Editor -->
        <div class="ssms-body">
          <aside class="ssms-explorer" aria-hidden="true">
            <div class="ssms-exp-title">Object Explorer</div>
            <div class="ssms-tree-item root">▾ PlacementPrepDb</div>
            <div class="ssms-tree-item indent">▾ Tables</div>
            @for (tbl of detectedTables(); track tbl.name) {
              <div class="ssms-tree-item leaf" [class.active]="tbl.used">
                ▦ dbo.{{ tbl.name }}
              </div>
            }
          </aside>

          <!-- Typing & Step-Highlighted SQL Editor -->
          <div class="ssms-editor-wrap">
            <div class="ssms-tab-strip">
              <span class="ssms-tab active">SQLQuery1.sql ●</span>
              <span class="ssms-tab-meta">
                @if (isTyping()) {
                  Typing SQL...
                } @else if (hasStartedStepping()) {
                  Step {{ stepIndex() + 1 }} of {{ steps().length }} · {{ currentStep().badge }}
                } @else {
                  Ready · Press Execute + Voice (F5)
                }
              </span>
            </div>
            <div class="ssms-editor" [class.focus-mode]="shouldDimInactiveLines()">
              @for (lineTokens of displayedLines(); track $index; let li = $index) {
                <div
                  class="ssms-line"
                  [class.typing-active]="isTyping() && li === displayedLines().length - 1"
                  [class.step-active]="isLineActive(li)"
                  [class.dimmed]="shouldDimInactiveLines() && !isLineActive(li)"
                >
                  <span class="ssms-ln">{{ li + 1 }}</span>
                  <span class="ssms-code">
                    @for (tok of lineTokens; track $index) {
                      <span [class]="'tok-' + tok.kind">{{ tok.text }}</span>
                    }
                    @if (isTyping() && li === displayedLines().length - 1) {
                      <span class="ssms-caret" aria-hidden="true"></span>
                    }
                  </span>
                  @if (isFirstActiveLine(li)) {
                    <span class="ssms-step-badge" aria-hidden="true">
                      ◀ Step {{ stepIndex() + 1 }} · {{ currentStep().badge }}
                    </span>
                  }
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Logical Processing Order Bar (FROM → WHERE → GROUP BY → SELECT → ORDER BY) -->
        <div class="ssms-order-bar" role="tablist" aria-label="SQL logical processing order">
          <span class="ssms-order-label">Logical Order:</span>
          @for (s of steps(); track $index) {
            <button
              type="button"
              role="tab"
              class="ssms-order-pill"
              [class.active]="stepIndex() === $index && hasStartedStepping()"
              [class.done]="hasStartedStepping() && stepIndex() > $index"
              [attr.aria-selected]="stepIndex() === $index"
              (click)="jumpToStep($index)"
            >
              <em>{{ $index + 1 }}</em> {{ s.badge }}
            </button>
          }
        </div>

        <!-- Live Step Explanation Strip + Active SQL Clause Snippet -->
        <div class="ssms-explain-strip" [class.speaking]="isSpeakingHere()" aria-live="polite">
          <div class="ssms-explain-head">
            <strong>
              @if (isSpeakingHere()) {
                <span class="ssms-voice-dot" aria-hidden="true"></span>
              }
              {{ isTyping() ? 'Writing Query in SQL Server...' : currentStep().title }}
            </strong>
            <span class="ssms-step-counter">
              @if (isTyping()) {
                Preparing Step 1 of {{ steps().length }}
              } @else {
                Step {{ stepIndex() + 1 }} / {{ steps().length }}
              }
            </span>
          </div>

          @if (!isTyping() && currentStep().clauseSnippet) {
            <div class="ssms-clause-chip">
              <span>Running line:</span>
              <code>{{ currentStep().clauseSnippet }}</code>
            </div>
          }

          <p>
            {{
              isTyping()
                ? 'Watch the SQL query type out line by line. As soon as it finishes, SQL Server will execute each clause in the real logical order with voice narration.'
                : currentStep().explanation
            }}
          </p>
        </div>

        <!-- SSMS Bottom Results Grid / Messages Pane -->
        <div class="ssms-results">
          <div class="ssms-results-tabs">
            <span class="ssms-rtab active">▤ Results</span>
            <span class="ssms-rtab">Messages ({{ visibleRowCount() }} row(s) affected)</span>
          </div>
          <div class="ssms-grid-scroll">
            <table class="ssms-grid">
              <thead>
                <tr>
                  <th class="ssms-row-num">#</th>
                  @for (h of gridHeaders(); track h; let ci = $index) {
                    <th [class.col-active]="isHighlightedCol(ci)">{{ h }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (row of gridRows(); track $index; let ri = $index) {
                  <tr [class]="row.state">
                    <td class="ssms-row-num">{{ ri + 1 }}</td>
                    @for (cell of row.cells; track $index; let ci = $index) {
                      <td [class.col-active]="isHighlightedCol(ci)">{{ cell }}</td>
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
          <div class="ssms-statusbar">
            <span>{{ statusBarText() }}</span>
            <span>00:00:00.014 · {{ visibleRowCount() }} row(s) affected · SQL Server 2022</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SqlSsmsPlayerComponent implements OnDestroy {
  readonly question = input.required<SqlQuestion>();

  protected readonly narrator = inject(VoiceNarratorService);
  protected readonly voiceSpeeds = [0.75, 1, 1.25];

  protected readonly stepIndex = signal<number>(0);
  protected readonly typedChars = signal<number>(99999);
  protected readonly isPlaying = signal<boolean>(false);
  protected readonly isTyping = signal<boolean>(false);
  protected readonly hasStartedStepping = signal<boolean>(false);
  protected readonly isSpeakingHere = signal<boolean>(false);

  private typingTimer: ReturnType<typeof setInterval> | null = null;
  private stepTimer: ReturnType<typeof setTimeout> | null = null;
  private runToken = 0;

  protected readonly fullSql = computed(() => this.question().sql.trim());
  private readonly sqlLines = computed(() => this.fullSql().split('\n'));

  protected readonly basicsSummary = computed(() => {
    const q = this.question();
    const isDdl = /^\s*(CREATE|DROP|ALTER|TRUNCATE)/i.test(q.sql);
    const isDml = /^\s*(INSERT|UPDATE|DELETE)/i.test(q.sql);
    const intro = isDdl
      ? 'This is a DDL (schema definition) command — it changes database structure rather than reading rows.'
      : isDml
        ? 'This is a DML (data modification) command — always verify the WHERE clause first so you do not accidentally change every row.'
        : 'SQL does NOT execute top-to-bottom as you type it! Click Execute + Voice (F5) to watch each SQL line highlight in the real logical order: FROM first, WHERE next, SELECT after that, and ORDER BY last.';
    return `${intro} ${q.shortAnswer}`;
  });

  protected readonly detectedTables = computed(() => {
    const uncommented = this.fullSql()
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/--.*$/gm, ' ')
      .toUpperCase();
    const cteNames = new Set(
      [...uncommented.matchAll(/(?:\bWITH|,)\s*([A-Z_][A-Z0-9_]*)\s+AS\s*\(/g)].map((m) => m[1]),
    );
    const ignore = new Set([
      'SELECT', 'IF', 'EXISTS', 'NOT', 'VALUES', 'SET', 'YOUR', 'THE', 'A', 'AN', 'NEW', 'OLD', 'TEMP',
    ]);
    const base = ['Employees', 'Departments', 'Orders', 'Customers'];
    const mentioned = [...uncommented.matchAll(/\b(?:FROM|JOIN|INTO|UPDATE|TABLE)\s+(?:DBO\.)?([A-Z_][A-Z0-9_]*)/g)]
      .map((m) => m[1])
      .filter((t) => !ignore.has(t) && !cteNames.has(t));
    const names = Array.from(new Set([...mentioned.map((m) => this.titleCase(m)), ...base])).slice(0, 4);
    return names.map((name, i) => ({
      name,
      used: mentioned.some((m) => m.toLowerCase() === name.toLowerCase()) || (mentioned.length === 0 && i === 0),
    }));
  });

  /**
   * Line indices belonging only to the primary (first) SQL statement, excluding comments/blanks.
   */
  private readonly primaryStatementRange = computed(() => {
    const lines = this.sqlLines();
    let started = false;
    let start = 0;
    let end = lines.length - 1;
    for (let i = 0; i < lines.length; i++) {
      const code = this.stripInlineComment(lines[i]).trim();
      if (!code) continue;
      if (!started) {
        started = true;
        start = i;
      }
      if (code.includes(';')) {
        end = i;
        break;
      }
    }
    return { start, end };
  });

  protected readonly steps = computed<SqlExecStep[]>(() => {
    const q = this.question();
    const lines = this.sqlLines();
    const range = this.primaryStatementRange();
    const primaryCode = lines
      .slice(range.start, range.end + 1)
      .map((l) => this.stripInlineComment(l))
      .join('\n')
      .toUpperCase();

    const list: SqlExecStep[] = [];
    const hasSelect = /\bSELECT\b/.test(primaryCode);
    const hasFrom = /\bFROM\b/.test(primaryCode);
    const hasJoin = /\bJOIN\b/.test(primaryCode);
    const hasWhere = /\bWHERE\b/.test(primaryCode);
    const hasGroup = /\bGROUP\s+BY\b/.test(primaryCode);
    const hasHaving = /\bHAVING\b/.test(primaryCode);
    const hasOrder = /\bORDER\s+BY\b/.test(primaryCode);
    const hasLimit = /\b(LIMIT|TOP|OFFSET|FETCH)\b/.test(primaryCode);

    if (hasSelect && hasFrom) {
      const fromLines = this.findClauseLines(/\b(FROM|JOIN|INNER\s+JOIN|LEFT\s+JOIN|RIGHT\s+JOIN|FULL\s+JOIN)\b/, range, true);
      const fromSnippet = this.buildSnippet(fromLines);
      list.push({
        phase: 'from',
        badge: hasJoin ? 'FROM / JOIN' : 'FROM',
        title: hasJoin ? 'Step 1 — FROM & JOIN combine tables' : 'Step 1 — FROM loads source table rows',
        clauseSnippet: fromSnippet,
        explanation: hasJoin
          ? 'SQL Server starts at FROM and JOIN to locate the tables and combine matching rows before checking any filters.'
          : 'SQL Server ALWAYS starts at FROM, loading the base table rows into memory before looking at SELECT or WHERE.',
        narration: hasJoin
          ? `Step 1: FROM and JOIN. SQL Server reads ${this.humanizeSql(fromSnippet)} first, loading and matching rows across your tables before filtering anything.`
          : `Step 1: FROM. SQL Server always starts at the bottom clause, ${this.humanizeSql(fromSnippet)}, loading all source rows into memory before checking SELECT or WHERE.`,
        lineIndices: fromLines,
        rowMode: 'all',
      });

      if (hasWhere) {
        const whereLines = this.findClauseLines(/\bWHERE\b/, range, true, true);
        const whereSnippet = this.buildSnippet(whereLines);
        list.push({
          phase: 'where',
          badge: 'WHERE',
          title: 'WHERE filters individual rows',
          clauseSnippet: whereSnippet,
          explanation:
            'Each row is tested against your WHERE condition and non-matching rows are dropped before grouping or SELECT. Column aliases from SELECT cannot be used here yet!',
          narration: `Next is WHERE. SQL Server checks every row against ${this.humanizeSql(whereSnippet)} and drops rows that do not match. Because SELECT has not run yet, column aliases are not available here.`,
          lineIndices: whereLines,
          rowMode: 'filter',
          hiddenRows: this.filterIndices(),
        });
      }

      if (hasGroup) {
        const groupLines = this.findClauseLines(/\bGROUP\s+BY\b/, range, false);
        const groupSnippet = this.buildSnippet(groupLines);
        list.push({
          phase: 'group',
          badge: 'GROUP BY',
          title: 'GROUP BY bundles matching rows',
          clauseSnippet: groupSnippet,
          explanation:
            'Remaining rows with the same grouping key are collapsed into buckets so aggregates like COUNT(), SUM(), AVG(), and MAX() can run per group.',
          narration: `Now GROUP BY runs: ${this.humanizeSql(groupSnippet)}. Rows with the same key are bundled into summary groups for aggregate functions.`,
          lineIndices: groupLines,
          rowMode: 'group',
          highlightCols: [0],
        });
      }

      if (hasHaving) {
        const havingLines = this.findClauseLines(/\bHAVING\b/, range, true, true);
        const havingSnippet = this.buildSnippet(havingLines);
        list.push({
          phase: 'having',
          badge: 'HAVING',
          title: 'HAVING filters summary groups',
          clauseSnippet: havingSnippet,
          explanation:
            'Unlike WHERE (which filters raw rows before grouping), HAVING removes entire groups based on aggregate results.',
          narration: `Next comes HAVING: ${this.humanizeSql(havingSnippet)}. Unlike WHERE, it removes entire summary groups after grouping.`,
          lineIndices: havingLines,
          rowMode: 'filter',
          hiddenRows: this.filterIndices(),
        });
      }

      const selectLines = this.findSelectLines(range);
      const selectSnippet = this.buildSnippet(selectLines);
      list.push({
        phase: 'select',
        badge: 'SELECT',
        title: 'SELECT picks & calculates output columns',
        clauseSnippet: selectSnippet,
        explanation:
          'Only NOW does SQL Server pick the requested columns, compute expressions or window functions, and assign column aliases (AS).',
        narration: `Only now does SELECT run: ${this.humanizeSql(selectSnippet)}. It keeps just the requested columns, computes any expressions, and assigns aliases.`,
        lineIndices: selectLines,
        rowMode: 'select',
        highlightCols: this.selectedColIndices(),
      });

      if (hasOrder) {
        const orderLines = this.findClauseLines(/\bORDER\s+BY\b/, range, false);
        const orderSnippet = this.buildSnippet(orderLines);
        list.push({
          phase: 'order',
          badge: 'ORDER BY',
          title: 'ORDER BY sorts the final output',
          clauseSnippet: orderSnippet,
          explanation:
            'Because ORDER BY runs after SELECT, it CAN sort by column aliases and finally arranges the rows in ASC or DESC order.',
          narration: `Next, ORDER BY runs: ${this.humanizeSql(orderSnippet)}. Because it runs after SELECT, it can sort using aliases.`,
          lineIndices: orderLines,
          rowMode: 'sort',
          highlightCols: this.selectedColIndices(),
        });
      }

      if (hasLimit) {
        const limitLines = this.findClauseLines(/\b(LIMIT|TOP|OFFSET|FETCH)\b/, range, false);
        const limitSnippet = this.buildSnippet(limitLines);
        list.push({
          phase: 'limit',
          badge: 'TOP / LIMIT',
          title: 'TOP / LIMIT trims to final rows',
          clauseSnippet: limitSnippet,
          explanation:
            'Last step: SQL Server slices off just the requested number of rows after sorting is finished.',
          narration: `Finally, ${this.humanizeSql(limitSnippet)} trims the sorted table to just the rows you asked for.`,
          lineIndices: limitLines,
          rowMode: 'final',
          hiddenRows: this.limitIndices(),
        });
      }

      const allCodeLines = this.nonCommentLines(range);
      list.push({
        phase: 'done',
        badge: 'Result',
        title: 'Final Result Grid Returned',
        clauseSnippet: '',
        explanation: q.shortAnswer,
        narration: `Execution complete! In summary: ${q.shortAnswer}`,
        lineIndices: allCodeLines,
        rowMode: 'final',
        hiddenRows: hasWhere ? this.filterIndices() : [],
        highlightCols: this.selectedColIndices(),
      });
      return list;
    }

    // DDL / DML / Procedure / Trigger logical lifecycle
    const cmdLines = this.nonCommentLines(range);
    const firstCmdLine = cmdLines.slice(0, 1);
    const firstSnippet = this.buildSnippet(firstCmdLine);
    return [
      {
        phase: 'parse',
        badge: 'PARSE',
        title: '1. Syntax Parse & Name Check',
        clauseSnippet: firstSnippet,
        explanation:
          'SQL Server validates your SQL keywords, quotes, and checks that the target database or table exists.',
        narration: `Step 1: Parse. SQL Server checks syntax and object names in ${this.humanizeSql(firstSnippet)}.`,
        lineIndices: firstCmdLine,
        rowMode: 'all',
      },
      {
        phase: 'lock',
        badge: 'PLAN',
        title: '2. Compile Execution Plan & Acquire Lock',
        clauseSnippet: this.buildSnippet(cmdLines.slice(0, 2)),
        explanation:
          'Before modifying schema or data, SQL Server acquires the right lock so concurrent users never corrupt rows.',
        narration: 'Step 2: Plan and lock. SQL Server prepares the execution plan and acquires safe locks to protect concurrent transactions.',
        lineIndices: cmdLines.slice(0, 2),
        rowMode: 'select',
        highlightCols: [0, 1],
      },
      {
        phase: 'exec',
        badge: 'EXECUTE',
        title: '3. Execute Command & Write Transaction Log',
        clauseSnippet: firstSnippet,
        explanation: q.shortAnswer,
        narration: `Step 3: Execute. It runs the command and writes the change to the transaction log. ${q.shortAnswer}`,
        lineIndices: cmdLines,
        rowMode: 'sort',
      },
      {
        phase: 'done',
        badge: 'COMMIT',
        title: '4. Commit & Return Status',
        clauseSnippet: '',
        explanation:
          q.gotchas[0] ?? 'Changes are now safely committed and visible in the Results / Messages pane.',
        narration: `Step 4: Commit complete! ${q.gotchas[0] ?? 'Changes are now safely saved.'}`,
        lineIndices: cmdLines,
        rowMode: 'final',
      },
    ];
  });

  protected readonly currentStep = computed(
    () => this.steps()[this.stepIndex()] ?? this.steps()[0],
  );

  protected readonly displayedLines = computed<SqlToken[][]>(() => {
    const slice = this.fullSql().slice(0, this.typedChars());
    return slice.split('\n').map((line) => this.tokenizeLine(line));
  });

  protected readonly shouldDimInactiveLines = computed(
    () =>
      !this.isTyping() &&
      this.hasStartedStepping() &&
      this.currentStep().phase !== 'done' &&
      this.currentStep().lineIndices.length > 0,
  );

  protected readonly statusBarText = computed(() => {
    if (this.isTyping()) return 'Typing SQL query into SQLQuery1.sql...';
    if (this.isPlaying()) {
      return `Executing Step ${this.stepIndex() + 1} of ${this.steps().length} (${this.currentStep().badge}) — ${this.isSpeakingHere() ? 'Speaking explanation...' : 'Running...'}`;
    }
    if (this.hasStartedStepping() && this.currentStep().phase !== 'done') {
      return `Paused at Step ${this.stepIndex() + 1} of ${this.steps().length} (${this.currentStep().badge}). Click Next → or Execute + Voice (F5).`;
    }
    return this.resultTable()
      ? 'Expected result table shown below (conceptual walkthrough).'
      : this.hasCustomInputTable()
        ? 'Sample table preview (conceptual walkthrough — not live DB execution).'
        : 'Illustrative preview table (conceptual walkthrough — not live DB execution).';
  });

  private readonly hasCustomInputTable = computed(() => {
    const tbl = this.question().tables?.[0];
    return Boolean(tbl && tbl.headers.length > 0 && tbl.rows.length > 0);
  });

  private readonly resultTable = computed(() => {
    const tables = this.question().tables;
    if (!tables || tables.length < 2) return null;
    const candidate = tables[1];
    if (
      candidate.headers.length > 0 &&
      candidate.rows.length > 0 &&
      /result|output/i.test(candidate.title)
    ) {
      return { headers: candidate.headers, rows: candidate.rows };
    }
    return null;
  });

  private readonly baseGrid = computed(() => {
    const tbl = this.question().tables?.[0];
    if (tbl && tbl.headers.length > 0 && tbl.rows.length > 0) {
      return { headers: tbl.headers, rows: tbl.rows };
    }
    return {
      headers: ['id', 'name', 'dept', 'salary'],
      rows: [
        ['1', 'Aarav', 'Eng', '85000'],
        ['2', 'Meera', 'HR', '52000'],
        ['3', 'Rohan', 'Eng', '95000'],
        ['4', 'Priya', 'Sales', '61000'],
      ],
    };
  });

  protected readonly gridHeaders = computed(() => {
    const res = this.resultTable();
    if (this.currentStep().rowMode === 'final' && res) return res.headers;
    return this.baseGrid().headers;
  });

  protected readonly gridRows = computed<GridRow[]>(() => {
    const step = this.currentStep();
    const res = this.resultTable();
    if (step.rowMode === 'final' && res) {
      return res.rows.map((cells) => ({ cells, state: 'match' }));
    }

    const raw = this.baseGrid().rows;
    const hidden = new Set(step.hiddenRows ?? []);

    if (step.rowMode === 'sort') {
      const desc = this.isOrderDesc();
      const sorted = [...raw].sort((a, b) => {
        const na = Number(a[a.length - 1]);
        const nb = Number(b[b.length - 1]);
        if (!Number.isNaN(na) && !Number.isNaN(nb)) return desc ? nb - na : na - nb;
        return desc ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0]);
      });
      return sorted.map((cells) => ({ cells, state: 'sorted' }));
    }

    if (step.rowMode === 'final') {
      return raw
        .filter((_, idx) => !hidden.has(idx))
        .map((cells) => ({ cells, state: 'match' }));
    }

    if (step.rowMode === 'filter') {
      return raw.map((cells, idx) => ({
        cells,
        state: hidden.has(idx) ? 'filtered' : 'normal',
      }));
    }

    return raw.map((cells) => ({ cells, state: 'normal' }));
  });

  protected readonly visibleRowCount = computed(
    () => this.gridRows().filter((r) => r.state !== 'filtered').length,
  );

  constructor() {
    effect(() => {
      this.question();
      untracked(() => {
        this.stopAll();
        this.typedChars.set(this.fullSql().length);
        this.stepIndex.set(0);
        this.hasStartedStepping.set(false);
      });
    });
  }

  ngOnDestroy(): void {
    this.stopAll();
  }

  protected isLineActive(lineIndex: number): boolean {
    if (this.isTyping() || !this.hasStartedStepping()) return false;
    if (this.currentStep().phase === 'done') return false;
    return this.currentStep().lineIndices.includes(lineIndex);
  }

  protected isFirstActiveLine(lineIndex: number): boolean {
    if (!this.isLineActive(lineIndex)) return false;
    return this.currentStep().lineIndices[0] === lineIndex;
  }

  protected isHighlightedCol(colIndex: number): boolean {
    return this.hasStartedStepping() && (this.currentStep().highlightCols?.includes(colIndex) ?? false);
  }

  protected setSpeed(rate: number): void {
    this.narrator.setSpeed(rate);
    if (this.isSpeakingHere() && !this.isTyping()) {
      const token = this.runToken;
      if (this.isPlaying()) {
        this.runLogicalStepChain(token, this.stepIndex());
      } else {
        this.speakCurrentStep(token);
      }
    }
  }

  protected toggleVoice(): void {
    this.narrator.toggleVoice();
    if (!this.narrator.voiceOn()) {
      this.isSpeakingHere.set(false);
    }
  }

  protected toggleRun(): void {
    if (this.isPlaying()) {
      this.stopAll();
      return;
    }
    // User explicitly clicked "Execute + Voice (F5)" — enable voice if muted so narration plays right away.
    if (!this.narrator.voiceOn()) {
      this.narrator.toggleVoice();
    }
    this.startRecordedExecution();
  }

  protected reset(): void {
    this.stopAll();
    this.typedChars.set(this.fullSql().length);
    this.stepIndex.set(0);
    this.hasStartedStepping.set(false);
  }

  protected prevStep(): void {
    this.stopAll();
    this.typedChars.set(this.fullSql().length);
    this.hasStartedStepping.set(true);
    this.stepIndex.update((i) => Math.max(0, i - 1));
    this.speakCurrentStep(this.runToken);
  }

  protected nextStep(): void {
    this.stopAll();
    this.typedChars.set(this.fullSql().length);
    this.hasStartedStepping.set(true);
    this.stepIndex.update((i) => Math.min(this.steps().length - 1, i + 1));
    this.speakCurrentStep(this.runToken);
  }

  protected jumpToStep(idx: number): void {
    this.stopAll();
    const token = ++this.runToken;
    this.typedChars.set(this.fullSql().length);
    this.hasStartedStepping.set(true);
    this.isPlaying.set(true);
    this.runLogicalStepChain(token, Math.max(0, Math.min(this.steps().length - 1, idx)));
  }

  private startRecordedExecution(): void {
    this.stopAll();
    const token = ++this.runToken;
    this.isPlaying.set(true);
    this.isTyping.set(true);
    this.hasStartedStepping.set(false);
    this.typedChars.set(0);
    this.stepIndex.set(0);

    const full = this.fullSql();
    const charsPerTick = Math.max(3, Math.ceil(full.length / 40));

    let typingFinished = false;
    let introFinished = !this.narrator.voiceOn();

    const maybeStartSteps = () => {
      if (token !== this.runToken || !this.isPlaying()) return;
      if (typingFinished && introFinished) {
        this.isTyping.set(false);
        this.hasStartedStepping.set(true);
        this.stepTimer = setTimeout(() => {
          if (token !== this.runToken || !this.isPlaying()) return;
          this.runLogicalStepChain(token, 0);
        }, 300);
      }
    };

    if (this.narrator.voiceOn()) {
      this.isSpeakingHere.set(true);
      this.narrator.speak(
        'Writing your query into SQL Server now. Watch how it executes step by step in logical order.',
        () => {
          if (token !== this.runToken) return;
          this.isSpeakingHere.set(false);
          introFinished = true;
          maybeStartSteps();
        },
      );
    }

    // Type SQL smoothly inside the SSMS editor in parallel with the short intro!
    this.typingTimer = setInterval(() => {
      if (token !== this.runToken) return;
      const next = Math.min(full.length, this.typedChars() + charsPerTick);
      this.typedChars.set(next);
      if (next >= full.length) {
        if (this.typingTimer) {
          clearInterval(this.typingTimer);
          this.typingTimer = null;
        }
        typingFinished = true;
        this.isTyping.set(false);
        this.hasStartedStepping.set(true);
        maybeStartSteps();
      }
    }, 32);
  }

  private runLogicalStepChain(token: number, idx: number): void {
    if (token !== this.runToken || !this.isPlaying()) return;
    const all = this.steps();
    if (idx >= all.length) {
      this.isSpeakingHere.set(false);
      this.isPlaying.set(false);
      return;
    }
    this.hasStartedStepping.set(true);
    this.stepIndex.set(idx);
    const step = all[idx];

    if (this.narrator.voiceOn()) {
      this.isSpeakingHere.set(true);
      this.narrator.speak(step.narration, () => {
        if (token !== this.runToken || !this.isPlaying()) return;
        this.isSpeakingHere.set(false);
        this.stepTimer = setTimeout(() => {
          if (token !== this.runToken || !this.isPlaying()) return;
          this.runLogicalStepChain(token, idx + 1);
        }, 420);
      });
    } else {
      this.isSpeakingHere.set(false);
      this.stepTimer = setTimeout(() => {
        if (token !== this.runToken || !this.isPlaying()) return;
        this.runLogicalStepChain(token, idx + 1);
      }, 2600);
    }
  }

  private speakCurrentStep(token: number): void {
    if (!this.narrator.voiceOn()) {
      this.isSpeakingHere.set(false);
      return;
    }
    this.isSpeakingHere.set(true);
    this.narrator.speak(this.currentStep().narration, () => {
      if (token !== this.runToken) return;
      this.isSpeakingHere.set(false);
    });
  }

  private stopAll(): void {
    this.runToken++;
    if (this.typingTimer) {
      clearInterval(this.typingTimer);
      this.typingTimer = null;
    }
    if (this.stepTimer) {
      clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    this.narrator.stop();
    this.isSpeakingHere.set(false);
    this.isTyping.set(false);
    this.isPlaying.set(false);
  }

  private nonCommentLines(range: { start: number; end: number }): number[] {
    const out: number[] = [];
    const lines = this.sqlLines();
    for (let i = range.start; i <= range.end && i < lines.length; i++) {
      if (this.stripInlineComment(lines[i]).trim()) out.push(i);
    }
    return out;
  }

  private findClauseLines(
    pattern: RegExp,
    range: { start: number; end: number },
    includeAllMatches: boolean,
    includeAndOr = false,
  ): number[] {
    const lines = this.sqlLines();
    const out: number[] = [];
    let capturing = false;
    for (let i = range.start; i <= range.end && i < lines.length; i++) {
      const code = this.stripInlineComment(lines[i]).trim();
      if (!code) {
        capturing = false;
        continue;
      }
      if (pattern.test(code)) {
        out.push(i);
        capturing = includeAndOr;
        if (!includeAllMatches && !includeAndOr) break;
      } else if (capturing && /^(AND|OR|ON)\b/i.test(code)) {
        out.push(i);
      } else {
        capturing = false;
      }
    }
    return out.length ? out : this.nonCommentLines(range).slice(0, 1);
  }

  private findSelectLines(range: { start: number; end: number }): number[] {
    const lines = this.sqlLines();
    const candidates: number[] = [];
    let depth = 0;
    let outerSelect = -1;
    for (let i = range.start; i <= range.end && i < lines.length; i++) {
      const code = this.stripInlineComment(lines[i]).trim();
      if (!code) continue;
      if (/\bSELECT\b/i.test(code)) {
        candidates.push(i);
        if (depth === 0) outerSelect = i;
      }
      for (const ch of code) {
        if (ch === '(') depth++;
        else if (ch === ')') depth = Math.max(0, depth - 1);
      }
    }
    const startIdx = outerSelect >= 0 ? outerSelect : (candidates[0] ?? range.start);
    const out = [startIdx];
    // Include one continuation line if it looks like part of SELECT list (no new clause keyword)
    if (startIdx + 1 <= range.end) {
      const next = this.stripInlineComment(lines[startIdx + 1]).trim();
      if (next && !/^(FROM|WHERE|GROUP|HAVING|ORDER|LIMIT|UNION)\b/i.test(next) && !next.startsWith(')')) {
        out.push(startIdx + 1);
      }
    }
    return out;
  }

  private buildSnippet(lineIndices: number[]): string {
    const lines = this.sqlLines();
    const text = lineIndices
      .map((i) => this.stripInlineComment(lines[i] ?? '').trim())
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ');
    return text.length > 78 ? `${text.slice(0, 75)}...` : text;
  }

  private stripInlineComment(line: string): string {
    const idx = line.indexOf('--');
    return idx >= 0 ? line.slice(0, idx) : line;
  }

  private humanizeSql(snippet: string): string {
    return snippet
      .replace(/[;()]/g, ' ')
      .replace(/\s*!=\s*/g, ' is not equal to ')
      .replace(/\s*<>\s*/g, ' is not equal to ')
      .replace(/\s*<=\s*/g, ' is less than or equal to ')
      .replace(/\s*>=\s*/g, ' is greater than or equal to ')
      .replace(/\s*=\s*/g, ' equals ')
      .replace(/\s*<\s*/g, ' is less than ')
      .replace(/\s*>\s*/g, ' is greater than ')
      .replace(/\s*\*\s*/g, ' all columns ')
      .replace(/_/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private filterIndices(): number[] {
    // Do NOT fabricate dropped rows (e.g. never cross out row index 1 blindly when
    // we have not evaluated the WHERE predicate against real data).
    return [];
  }

  private limitIndices(): number[] {
    const raw = this.baseGrid().rows;
    const range = this.primaryStatementRange();
    const primaryCode = this.sqlLines()
      .slice(range.start, range.end + 1)
      .map((l) => this.stripInlineComment(l))
      .join(' ');
    const limitMatch =
      primaryCode.match(/\bLIMIT\s+(\d+)(?:\s+OFFSET\s+(\d+))?/i) ??
      primaryCode.match(/\bTOP\s+(\d+)/i) ??
      primaryCode.match(/\bFETCH\s+NEXT\s+(\d+)\s+ROWS?/i);
    if (!limitMatch) return [];
    const n = Number(limitMatch[1]);
    const offset = limitMatch[2] ? Number(limitMatch[2]) : 0;
    if (Number.isNaN(n) || n < 0) return [];
    const hidden: number[] = [];
    for (let i = 0; i < raw.length; i++) {
      if (i < offset || i >= offset + n) hidden.push(i);
    }
    return hidden;
  }

  private isOrderDesc(): boolean {
    const range = this.primaryStatementRange();
    const primaryCode = this.sqlLines()
      .slice(range.start, range.end + 1)
      .map((l) => this.stripInlineComment(l))
      .join(' ');
    const orderMatch = primaryCode.match(/\bORDER\s+BY\s+[^;]+/i);
    if (!orderMatch) return false;
    return /\bDESC\b/i.test(orderMatch[0]);
  }

  private selectedColIndices(): number[] {
    const headers = this.baseGrid().headers;
    const range = this.primaryStatementRange();
    const selectLines = this.findSelectLines(range);
    const selectText = selectLines
      .map((i) => this.stripInlineComment(this.sqlLines()[i] ?? ''))
      .join(' ');
    if (/\bSELECT\s+\*/i.test(selectText)) {
      return headers.map((_, idx) => idx);
    }
    const lowerSelect = selectText.toLowerCase();
    const matched: number[] = [];
    headers.forEach((h, idx) => {
      const token = h.toLowerCase();
      if (token && new RegExp(`\\b${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(lowerSelect)) {
        matched.push(idx);
      }
    });
    return matched;
  }

  private titleCase(raw: string): string {
    return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
  }

  private tokenizeLine(line: string): SqlToken[] {
    const commentIdx = line.indexOf('--');
    const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
    const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

    const tokens: SqlToken[] = [];
    const regex = /('[^']*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[^A-Za-z0-9_']+)/g;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(codePart)) !== null) {
      const part = m[0];
      if (part.startsWith("'")) tokens.push({ text: part, kind: 'str' });
      else if (/^\d/.test(part)) tokens.push({ text: part, kind: 'num' });
      else if (SQL_KEYWORDS.has(part.toUpperCase())) tokens.push({ text: part, kind: 'kw' });
      else if (SQL_FUNCTIONS.has(part.toUpperCase())) tokens.push({ text: part, kind: 'fn' });
      else tokens.push({ text: part, kind: 'plain' });
    }
    if (commentPart) tokens.push({ text: commentPart, kind: 'cmt' });
    if (tokens.length === 0) tokens.push({ text: ' ', kind: 'plain' });
    return tokens;
  }
}
