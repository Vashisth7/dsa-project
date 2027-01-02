import {
  Component,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export type CompilerLanguage =
  | 'cpp'
  | 'java'
  | 'python'
  | 'mysql'
  | 'sqlserver'
  | 'postgresql'
  | 'sqlite';
export type CompilerMode = 'dsa' | 'sql';
export type IdeLayoutMode = 'side-by-side' | 'full-split' | 'stacked';

const COMPILER_LANG_META: Record<CompilerLanguage, { label: string; slug: string }> = {
  cpp: { label: 'C++', slug: 'cpp' },
  java: { label: 'Java', slug: 'java' },
  python: { label: 'Python', slug: 'python' },
  mysql: { label: 'MySQL', slug: 'mysql' },
  sqlserver: { label: 'SQL Server', slug: 'sqlserver' },
  postgresql: { label: 'PostgreSQL', slug: 'postgresql' },
  sqlite: { label: 'SQLite', slug: 'sqlite' },
};

const DSA_LANGUAGES: ReadonlyArray<{ id: CompilerLanguage; label: string }> = [
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
];

const SQL_LANGUAGES: ReadonlyArray<{ id: CompilerLanguage; label: string }> = [
  { id: 'mysql', label: 'MySQL' },
  { id: 'sqlserver', label: 'SQL Server' },
  { id: 'postgresql', label: 'Postgres' },
  { id: 'sqlite', label: 'SQLite' },
];

@Component({
  selector: 'dsa-online-compiler',
  standalone: true,
  template: `
    <section class="ide-panel" [attr.aria-label]="mode() === 'sql' ? 'Embedded SQL Query Runner' : 'Embedded online compiler'">
      <header class="ide-toolbar" [class.compact-row]="mode() === 'sql'">
        <div class="ide-title-group">
          <span class="ide-dot" aria-hidden="true"></span>
          <strong>{{ mode() === 'sql' ? 'SQL Query Runner' : 'Compiler' }}</strong>
          <div class="ide-lang-tabs" role="tablist" [attr.aria-label]="mode() === 'sql' ? 'SQL dialect' : 'Compiler language'">
            @for (lang of languages(); track lang.id) {
              <button
                type="button"
                role="tab"
                class="ide-lang-btn"
                [class.active]="activeLanguage() === lang.id"
                [attr.aria-selected]="activeLanguage() === lang.id"
                (click)="setLanguage(lang.id)"
              >
                {{ lang.label }}
              </button>
            }
          </div>
        </div>

        <div class="ide-actions">
          @if (showFullSplit()) {
            <div class="ide-layout-group" role="group" aria-label="Compiler layout mode">
              <button
                type="button"
                class="ide-lay-btn"
                [class.active]="layout() === 'side-by-side'"
                (click)="layoutSelected.emit('side-by-side')"
                title="Wide side-by-side split"
              >
                ◫ Split
              </button>
              <button
                type="button"
                class="ide-lay-btn"
                [class.active]="layout() === 'full-split'"
                (click)="layoutSelected.emit('full-split')"
                title="Full-screen edge-to-edge split"
              >
                ⛶ Full Split
              </button>
              <button
                type="button"
                class="ide-lay-btn"
                [class.active]="layout() === 'stacked'"
                (click)="layoutSelected.emit('stacked')"
                title="Video on top, full-width compiler below"
              >
                ⬓ Stack
              </button>
            </div>
          } @else {
            <button
              type="button"
              class="ide-icon-btn"
              (click)="layoutToggled.emit()"
              [title]="layout() === 'side-by-side' ? 'Switch to stacked view' : 'Switch to side-by-side view'"
            >
              {{ layout() === 'side-by-side' ? '⬓ Stack' : '◫ Split' }}
            </button>
          }
          <button
            type="button"
            class="ide-icon-btn"
            (click)="reloadEditor()"
            [title]="mode() === 'sql' ? 'Reset SQL Query Runner' : 'Reset compiler'"
            [attr.aria-label]="mode() === 'sql' ? 'Reset SQL Query Runner' : 'Reset compiler'"
          >
            {{ mode() === 'sql' ? '↻' : '↻ Reset' }}
          </button>
          <button
            type="button"
            class="ide-icon-btn ide-close-btn"
            (click)="closeRequested.emit()"
            [title]="mode() === 'sql' ? 'Close SQL Query Runner' : 'Close compiler'"
            [attr.aria-label]="mode() === 'sql' ? 'Close SQL Query Runner' : 'Close compiler'"
          >
            {{ mode() === 'sql' ? '✕' : 'Close compiler' }}
          </button>
        </div>
      </header>

      <div class="ide-frame-wrap">
        @if (isLoading()) {
          <div class="ide-loading" role="status" aria-live="polite">
            <span class="ide-spinner" aria-hidden="true"></span>
            <span>Loading {{ activeLanguageLabel() }} {{ mode() === 'sql' ? 'query runner' : 'compiler' }}...</span>
          </div>
        }

        @if (showFrame()) {
          <iframe
            class="ide-iframe"
            [src]="embedUrl()"
            [title]="activeLanguageLabel() + (mode() === 'sql' ? ' SQL Query Runner' : ' online compiler')"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
            (load)="onIframeLoad()"
          ></iframe>
        }
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-width: 0;
    }

    .ide-panel {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: var(--ide-min-height, 540px);
      overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--border) 90%, #6366f1 10%);
      border-radius: 18px;
      background: var(--surface);
      box-shadow: 0 20px 52px rgba(0, 0, 0, 0.2);
    }

    .ide-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 14px;
      border-bottom: 1px solid var(--border);
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--surface) 92%, #2563eb 8%),
        color-mix(in srgb, var(--surface) 94%, #6366f1 6%)
      );
    }

    .ide-toolbar.compact-row {
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
      padding: 8px 12px;
      gap: 8px;
    }

    .ide-toolbar.compact-row::-webkit-scrollbar {
      display: none;
    }

    .ide-toolbar.compact-row .ide-title-group,
    .ide-toolbar.compact-row .ide-actions {
      flex-wrap: nowrap;
      flex-shrink: 0;
      gap: 6px;
    }

    .ide-layout-group {
      display: inline-flex;
      gap: 2px;
      padding: 2px;
      border: 1px solid var(--border);
      border-radius: 9px;
      background: var(--surface);
    }

    .ide-lay-btn {
      padding: 4px 8px;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--text-muted);
      font: inherit;
      font-size: 11.5px;
      font-weight: 650;
      white-space: nowrap;
      cursor: pointer;
    }

    .ide-lay-btn:hover {
      color: var(--text-primary);
    }

    .ide-lay-btn.active {
      background: color-mix(in srgb, #2563eb 18%, var(--surface));
      color: #60a5fa;
    }

    .ide-title-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      color: var(--text-primary);
      font-size: 13px;
    }

    .ide-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 10px #22c55e;
      flex-shrink: 0;
    }

    .ide-lang-tabs {
      display: inline-flex;
      gap: 3px;
      padding: 3px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface);
    }

    .ide-lang-btn {
      padding: 4px 11px;
      border: 0;
      border-radius: 7px;
      background: transparent;
      color: var(--text-muted);
      font: inherit;
      font-size: 12px;
      font-weight: 650;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease;
    }

    .ide-lang-btn:hover {
      color: var(--text-primary);
    }

    .ide-lang-btn.active {
      background: linear-gradient(135deg, #2563eb, #4f46e5);
      color: #ffffff;
      box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);
    }

    .ide-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .ide-icon-btn {
      padding: 5px 11px;
      border: 1px solid var(--border);
      border-radius: 9px;
      background: var(--surface);
      color: var(--text-muted);
      font: inherit;
      font-size: 12px;
      font-weight: 650;
      cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
    }

    .ide-icon-btn:hover {
      border-color: #72b7ef;
      color: var(--text-primary);
    }

    .ide-close-btn {
      border-color: color-mix(in srgb, #ef4444 45%, var(--border));
      color: #ef4444;
    }

    .ide-close-btn:hover {
      border-color: #ef4444;
      background: rgba(239, 68, 68, 0.12);
      color: #ef4444;
    }

    .ide-frame-wrap {
      position: relative;
      flex: 1;
      min-height: var(--ide-frame-min-height, 476px);
      background: #141820;
    }

    .ide-iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }

    .ide-loading {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      background: #141820;
      color: #cbd5e1;
      font-size: 13px;
      pointer-events: none;
    }

    .ide-spinner {
      width: 28px;
      height: 28px;
      border: 3px solid rgba(255, 255, 255, 0.2);
      border-top-color: #72b7ef;
      border-radius: 50%;
      animation: ide-spin 850ms linear infinite;
    }

    @keyframes ide-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 640px) {
      .ide-panel {
        min-height: 440px;
      }

      .ide-frame-wrap {
        min-height: 380px;
      }
    }
  `,
})
export class OnlineCompilerComponent implements OnChanges, OnDestroy {
  readonly mode = input<CompilerMode>('dsa');
  readonly defaultLanguage = input<CompilerLanguage>('cpp');
  readonly theme = input<'light' | 'dark'>('dark');
  readonly layout = input<IdeLayoutMode>('side-by-side');
  readonly showFullSplit = input<boolean>(false);
  readonly layoutToggled = output<void>();
  readonly layoutSelected = output<IdeLayoutMode>();
  readonly closeRequested = output<void>();

  private readonly sanitizer = inject(DomSanitizer);

  protected readonly languages = computed(() =>
    this.mode() === 'sql' ? SQL_LANGUAGES : DSA_LANGUAGES,
  );

  protected readonly activeLanguage = signal<CompilerLanguage>('cpp');
  protected readonly isLoading = signal(true);
  protected readonly showFrame = signal(true);
  private loadSafetyTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly activeLanguageLabel = computed(
    () => COMPILER_LANG_META[this.activeLanguage()].label,
  );

  private readonly rawUrl = computed(() => {
    const slug = COMPILER_LANG_META[this.activeLanguage()].slug;
    const theme = this.theme();
    const extra =
      this.mode() === 'sql'
        ? 'hideLanguageSelection=true&hideStdin=true&fontSize=13'
        : 'hideStdin=false';
    return `https://onecompiler.com/embed/${slug}?theme=${theme}&hideTitle=true&hideNew=true&${extra}`;
  });

  protected readonly embedUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.rawUrl()),
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['defaultLanguage'] || changes['mode']) {
      const nextDefault = this.defaultLanguage();
      const allowed = this.languages().some((l) => l.id === nextDefault);
      this.activeLanguage.set(allowed ? nextDefault : (this.mode() === 'sql' ? 'mysql' : 'cpp'));
      if (
        (changes['defaultLanguage'] && !changes['defaultLanguage'].firstChange) ||
        (changes['mode'] && !changes['mode'].firstChange)
      ) {
        this.reloadEditor();
      } else {
        this.startLoadingSafetyTimer();
      }
    } else if (changes['theme'] && !changes['theme'].firstChange) {
      this.reloadEditor();
    }
  }

  ngOnDestroy(): void {
    this.clearLoadingSafetyTimer();
  }

  protected setLanguage(lang: CompilerLanguage): void {
    if (this.activeLanguage() === lang) return;
    this.activeLanguage.set(lang);
    this.reloadEditor();
  }

  protected reloadEditor(): void {
    this.isLoading.set(true);
    this.startLoadingSafetyTimer();
    this.showFrame.set(false);
    queueMicrotask(() => this.showFrame.set(true));
  }

  protected onIframeLoad(): void {
    this.clearLoadingSafetyTimer();
    this.isLoading.set(false);
  }

  private startLoadingSafetyTimer(): void {
    this.clearLoadingSafetyTimer();
    this.loadSafetyTimeout = setTimeout(() => {
      this.isLoading.set(false);
      this.loadSafetyTimeout = null;
    }, 15000);
  }

  private clearLoadingSafetyTimer(): void {
    if (this.loadSafetyTimeout !== null) {
      clearTimeout(this.loadSafetyTimeout);
      this.loadSafetyTimeout = null;
    }
  }
}
