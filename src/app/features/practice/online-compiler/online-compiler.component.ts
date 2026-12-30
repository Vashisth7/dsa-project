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

export type CompilerLanguage = 'cpp' | 'java' | 'python';
export type IdeLayoutMode = 'side-by-side' | 'stacked';

const COMPILER_LANG_META: Record<CompilerLanguage, { label: string; slug: string }> = {
  cpp: { label: 'C++', slug: 'cpp' },
  java: { label: 'Java', slug: 'java' },
  python: { label: 'Python', slug: 'python' },
};

@Component({
  selector: 'dsa-online-compiler',
  standalone: true,
  template: `
    <section class="ide-panel" aria-label="Embedded online compiler">
      <header class="ide-toolbar">
        <div class="ide-title-group">
          <span class="ide-dot" aria-hidden="true"></span>
          <strong>Compiler</strong>
          <div class="ide-lang-tabs" role="tablist" aria-label="Compiler language">
            @for (lang of languages; track lang.id) {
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
          <button
            type="button"
            class="ide-icon-btn"
            (click)="layoutToggled.emit()"
            [title]="layout() === 'side-by-side' ? 'Switch to stacked view' : 'Switch to side-by-side view'"
          >
            {{ layout() === 'side-by-side' ? '⬓ Stack' : '◫ Split' }}
          </button>
          <button
            type="button"
            class="ide-icon-btn"
            (click)="reloadEditor()"
            title="Reset compiler"
          >
            ↻ Reset
          </button>
          <button
            type="button"
            class="ide-icon-btn ide-close-btn"
            (click)="closeRequested.emit()"
            title="Close compiler"
            aria-label="Close compiler"
          >
            Close compiler
          </button>
        </div>
      </header>

      <div class="ide-frame-wrap">
        @if (isLoading()) {
          <div class="ide-loading" role="status" aria-live="polite">
            <span class="ide-spinner" aria-hidden="true"></span>
            <span>Loading {{ activeLanguageLabel() }} compiler...</span>
          </div>
        }

        @if (showFrame()) {
          <iframe
            class="ide-iframe"
            [src]="embedUrl()"
            [title]="activeLanguageLabel() + ' online compiler'"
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
  readonly defaultLanguage = input<CompilerLanguage>('cpp');
  readonly theme = input<'light' | 'dark'>('dark');
  readonly layout = input<IdeLayoutMode>('side-by-side');
  readonly layoutToggled = output<void>();
  readonly closeRequested = output<void>();

  private readonly sanitizer = inject(DomSanitizer);

  protected readonly languages = [
    { id: 'cpp' as const, label: 'C++' },
    { id: 'java' as const, label: 'Java' },
    { id: 'python' as const, label: 'Python' },
  ];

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
    return `https://onecompiler.com/embed/${slug}?theme=${theme}&hideTitle=true&hideNew=true&hideStdin=false`;
  });

  protected readonly embedUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.rawUrl()),
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['defaultLanguage']) {
      this.activeLanguage.set(this.defaultLanguage());
      if (!changes['defaultLanguage'].firstChange) {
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
