import {
  Component,
  ElementRef,
  HostListener,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AiChatService } from '../../../core/services/ai-chat.service';

interface ContentBlock {
  type: 'text' | 'code';
  content: string;
  lang?: string;
}

interface InlinePart {
  type: 'text' | 'code' | 'bold';
  content: string;
}

@Component({
  selector: 'app-ai-chat-widget',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="ai-widget-root" [class.fullscreen]="isFullscreen() && ai.isOpen()">
      @if (ai.isOpen()) {
        @if (isFullscreen()) {
          <div class="ai-backdrop" (click)="isFullscreen.set(false)" aria-hidden="true"></div>
        }
        <section
          class="ai-panel"
          [class.fullscreen]="isFullscreen()"
          role="dialog"
          [attr.aria-modal]="isFullscreen()"
          aria-label="PlacementPrep AI Tutor chat"
        >
          <header class="ai-header">
            <div class="ai-header-info">
              <span class="ai-avatar" aria-hidden="true">✦</span>
              <div>
                <h3>AI Tutor</h3>
                <span class="ai-sub">
                  @if (ai.backendReachable() === false) {
                    Backend offline
                  } @else if (ai.isConfigured() === false) {
                    API key needed on server
                  } @else if (!auth.isLoggedIn()) {
                    Sign in required · 25 msgs/day
                  } @else if (ai.remainingToday() !== null) {
                    {{ ai.remainingToday() }} / {{ ai.dailyLimit() }} left today@if (ai.providerName()) { · {{ ai.providerName() }}}
                  } @else if (ai.providerName()) {
                    Powered by {{ ai.providerName() }} · {{ ai.modelName() }}
                  } @else {
                    Powered by {{ ai.modelName() }}
                  }
                </span>
              </div>
            </div>

            <div class="ai-header-actions">
              <button
                type="button"
                class="ai-icon-btn"
                (click)="toggleFullscreen()"
                [title]="isFullscreen() ? 'Exit full view' : 'Expand to full view'"
                [attr.aria-label]="isFullscreen() ? 'Exit full view' : 'Expand to full view'"
                [attr.aria-pressed]="isFullscreen()"
              >
                @if (isFullscreen()) {
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M8 3v3a2 2 0 0 1-2 2H3"></path>
                    <path d="M21 8h-3a2 2 0 0 1-2-2V3"></path>
                    <path d="M3 16h3a2 2 0 0 1 2 2v3"></path>
                    <path d="M16 21v-3a2 2 0 0 1 2-2h3"></path>
                  </svg>
                } @else {
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M15 3h6v6"></path>
                    <path d="M9 21H3v-6"></path>
                    <path d="M21 3l-7 7"></path>
                    <path d="M3 21l7-7"></path>
                  </svg>
                }
              </button>
              @if (ai.messages().length > 0) {
                <button
                  type="button"
                  class="ai-icon-btn"
                  (click)="ai.clearHistory()"
                  title="Clear conversation"
                  aria-label="Clear conversation"
                >
                  ↺
                </button>
              }
              <button
                type="button"
                class="ai-icon-btn"
                (click)="closePanel()"
                title="Close AI Tutor"
                aria-label="Close AI Tutor"
              >
                ✕
              </button>
            </div>
          </header>

          @if (ai.isConfigured() === false) {
            <div class="ai-setup-note" role="status">
              Set at least one provider API key in <code>dotnet user-secrets</code> or server
              environment variables and restart the API to enable replies.
            </div>
          } @else if (!auth.isLoggedIn()) {
            <div class="ai-setup-note" role="status">
              Please <a routerLink="/login" (click)="closePanel()">sign in</a> to ask doubts (limit:
              25 messages/day per user).
            </div>
          }

          <div class="ai-messages" #messagesContainer>
            @if (ai.messages().length === 0) {
              <div class="ai-welcome">
                <span class="ai-welcome-icon" aria-hidden="true">✦</span>
                <h4>Ask anything about DSA &amp; Placements</h4>
                <p>Get clear explanations, Java/C++/Python code, SQL queries, and interview tips.</p>
                <div class="ai-suggestions">
                  @for (prompt of starterPrompts; track prompt) {
                    <button
                      type="button"
                      class="ai-chip"
                      (click)="usePrompt(prompt)"
                    >
                      {{ prompt }}
                    </button>
                  }
                </div>
              </div>
            } @else {
              @for (msg of ai.messages(); track msg.id) {
                <div class="ai-msg-row" [class.user]="msg.role === 'user'">
                  <div class="ai-bubble" [class.user]="msg.role === 'user'">
                    @for (block of parseBlocks(msg.content); track $index) {
                      @if (block.type === 'code') {
                        <div class="ai-code-block">
                          <div class="ai-code-head">
                            <span>{{ block.lang || 'code' }}</span>
                            <button
                              type="button"
                              class="ai-copy-btn"
                              (click)="copyCode(block.content, msg.id + '-' + $index)"
                            >
                              {{ copiedKey() === msg.id + '-' + $index ? 'Copied' : 'Copy' }}
                            </button>
                          </div>
                          <pre><code>{{ block.content }}</code></pre>
                        </div>
                      } @else {
                        <p class="ai-text-block">
                          @for (part of parseInline(block.content); track $index) {
                            @if (part.type === 'code') {
                              <code class="ai-inline-code">{{ part.content }}</code>
                            } @else if (part.type === 'bold') {
                              <strong>{{ part.content }}</strong>
                            } @else {
                              {{ part.content }}
                            }
                          }
                        </p>
                      }
                    }
                  </div>
                </div>
              }

              @if (ai.isSending()) {
                <div class="ai-msg-row">
                  <div class="ai-bubble ai-typing" aria-label="AI Tutor is thinking">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              }
            }
          </div>

          @if (ai.error(); as errMsg) {
            <div class="ai-error" role="alert">
              <span>{{ errMsg }}</span>
              <button type="button" (click)="ai.error.set(null)" aria-label="Dismiss error">✕</button>
            </div>
          }

          <form class="ai-composer" (ngSubmit)="submit()">
            <textarea
              #inputEl
              rows="1"
              maxlength="4000"
              [(ngModel)]="draft"
              name="draft"
              [disabled]="ai.isSending() || !auth.isLoggedIn() || ai.remainingToday() === 0"
              (keydown)="onKeyDown($event)"
              [placeholder]="!auth.isLoggedIn() ? 'Sign in to ask a doubt...' : ai.remainingToday() === 0 ? 'Daily limit reached (resets tomorrow UTC)' : 'Ask a doubt (Enter to send)...'"
              aria-label="Message AI Tutor"
            ></textarea>
            <button
              type="submit"
              class="ai-send-btn"
              [disabled]="ai.isSending() || !draft.trim() || !auth.isLoggedIn() || ai.remainingToday() === 0"
              aria-label="Send message"
            >
              ↑
            </button>
          </form>
        </section>
      }

      <button
        type="button"
        class="ai-launcher"
        [class.open]="ai.isOpen()"
        (click)="ai.toggle()"
        [attr.aria-expanded]="ai.isOpen()"
        aria-label="Toggle AI Tutor chat"
      >
        <span class="ai-launcher-icon" aria-hidden="true">{{ ai.isOpen() ? '×' : '✦' }}</span>
        <span>{{ ai.isOpen() ? 'Close AI' : 'AI Tutor' }}</span>
      </button>
    </div>
  `,
  styleUrl: './ai-chat-widget.component.css',
})
export class AiChatWidgetComponent {
  readonly contextLabel = input<string>('');

  protected readonly ai = inject(AiChatService);
  protected readonly auth = inject(AuthService);
  protected readonly copiedKey = signal<string | null>(null);
  protected readonly isFullscreen = signal(false);
  protected draft = '';

  protected readonly starterPrompts = [
    'Explain binary search simply',
    'Time complexity of Merge Sort',
    'Difference between INNER & LEFT JOIN',
    '4 pillars of OOP for interviews',
  ];

  private readonly messagesContainer = viewChild<ElementRef<HTMLDivElement>>('messagesContainer');
  private readonly inputEl = viewChild<ElementRef<HTMLTextAreaElement>>('inputEl');

  constructor() {
    effect(() => {
      // Re-run when messages change, sending changes, or panel opens
      this.ai.messages();
      this.ai.isSending();
      const open = this.ai.isOpen();
      if (open) {
        queueMicrotask(() => {
          this.scrollToBottom();
        });
      }
    });
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (!this.ai.isOpen()) return;
    if (this.isFullscreen()) {
      this.isFullscreen.set(false);
    } else {
      this.ai.close();
    }
  }

  protected toggleFullscreen(): void {
    this.isFullscreen.update((v) => !v);
    queueMicrotask(() => this.scrollToBottom());
  }

  protected closePanel(): void {
    this.isFullscreen.set(false);
    this.ai.close();
  }

  protected async submit(): Promise<void> {
    const text = this.draft.trim();
    if (!text || this.ai.isSending()) return;
    this.draft = '';
    await this.ai.sendMessage(text, this.contextLabel());
    queueMicrotask(() => this.inputEl()?.nativeElement.focus());
  }

  protected async usePrompt(prompt: string): Promise<void> {
    if (this.ai.isSending()) return;
    await this.ai.sendMessage(prompt, this.contextLabel());
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void this.submit();
    }
  }

  protected copyCode(code: string, key: string): void {
    navigator.clipboard?.writeText(code).then(
      () => {
        this.copiedKey.set(key);
        setTimeout(() => {
          if (this.copiedKey() === key) {
            this.copiedKey.set(null);
          }
        }, 1600);
      },
      () => {
        // Ignore clipboard permission errors
      },
    );
  }

  protected parseBlocks(raw: string): ContentBlock[] {
    const blocks: ContentBlock[] = [];
    const fenceRegex = /```([a-zA-Z0-9+#_-]*)\r?\n?([\s\S]*?)```/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = fenceRegex.exec(raw)) !== null) {
      const before = raw.slice(lastIndex, match.index).trim();
      if (before) {
        blocks.push({ type: 'text', content: before });
      }
      blocks.push({
        type: 'code',
        lang: match[1] || undefined,
        content: match[2].replace(/\r?\n$/, ''),
      });
      lastIndex = fenceRegex.lastIndex;
    }

    const tail = raw.slice(lastIndex).trim();
    if (tail) {
      blocks.push({ type: 'text', content: tail });
    }

    return blocks.length > 0 ? blocks : [{ type: 'text', content: raw }];
  }

  protected parseInline(text: string): InlinePart[] {
    const parts: InlinePart[] = [];
    const inlineRegex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = inlineRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
      }
      const token = match[0];
      if (token.startsWith('`') && token.endsWith('`')) {
        parts.push({ type: 'code', content: token.slice(1, -1) });
      } else if (token.startsWith('**') && token.endsWith('**')) {
        parts.push({ type: 'bold', content: token.slice(2, -2) });
      }
      lastIndex = inlineRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({ type: 'text', content: text.slice(lastIndex) });
    }

    return parts;
  }

  private scrollToBottom(): void {
    const el = this.messagesContainer()?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }
}
