import { Component, computed, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  EMOJI_GROUPS,
  QUICK_REPLIES,
  STICKER_CATEGORIES,
  STICKER_LIBRARY,
  StickerCategoryId,
  StickerItem,
} from '../../data/sticker-library.data';

export type KeyboardTab = 'emoji' | 'stickers' | 'quick';

const FAVORITES_KEY = 'dsa-chat-favorite-stickers-v1';
const RECENT_EMOJI_KEY = 'dsa-chat-recent-emojis-v1';

@Component({
  selector: 'app-chat-keyboard',
  standalone: true,
  imports: [FormsModule],
  styleUrl: './chat-keyboard.component.css',
  template: `
    <section class="wk-shell" aria-label="Chat emoji, sticker, and quick reply keyboard">
      <!-- Top Search + Click Mode Switch -->
      <div class="wk-top-bar">
        <div class="wk-search">
          <span aria-hidden="true">🔍</span>
          <input
            type="search"
            [ngModel]="searchQuery()"
            (ngModelChange)="searchQuery.set($event)"
            [placeholder]="searchPlaceholder()"
            aria-label="Search emojis, stickers, or quick replies"
          />
        </div>

        @if (activeTab() === 'stickers') {
          <div class="wk-mode-pill" role="group" aria-label="Sticker click action">
            <button
              type="button"
              [class.active]="stickerClickMode() === 'favorite'"
              (click)="stickerClickMode.set('favorite')"
              title="Click a sticker to add/remove it from My Favorites"
            >
              ★ Fav
            </button>
            <button
              type="button"
              [class.active]="stickerClickMode() === 'send'"
              (click)="stickerClickMode.set('send')"
              title="Click a sticker to send it directly"
            >
              ➤ Send
            </button>
          </div>
        }

        <button type="button" class="wk-close-btn" (click)="closePanel.emit()" aria-label="Close keyboard">
          ✕
        </button>
      </div>

      <!-- Category Strip -->
      @if (activeTab() === 'stickers') {
        <div class="wk-cat-strip" role="tablist" aria-label="Sticker categories">
          @for (cat of stickerCategories; track cat.id) {
            <button
              type="button"
              role="tab"
              class="wk-cat-pill"
              [class.active]="activeStickerCategory() === cat.id"
              [attr.aria-selected]="activeStickerCategory() === cat.id"
              (click)="activeStickerCategory.set(cat.id)"
            >
              {{ cat.icon }} {{ cat.label }}
            </button>
          }
        </div>
      } @else if (activeTab() === 'emoji') {
        <div class="wk-cat-strip" role="tablist" aria-label="Emoji categories">
          @for (grp of emojiGroups; track grp.id) {
            <button
              type="button"
              role="tab"
              class="wk-cat-pill"
              [class.active]="activeEmojiGroup() === grp.id"
              (click)="activeEmojiGroup.set(grp.id)"
            >
              {{ grp.icon }} {{ grp.label }}
            </button>
          }
        </div>
      }

      <!-- Main Scrollable Content -->
      <div class="wk-body">
        @if (activeTab() === 'stickers') {
          <!-- SEPARATE "My Favorites" SECTION (Persisted in localStorage) -->
          <section class="wk-fav-section" aria-label="My Favorites">
            <div class="wk-section-head">
              <h5>★ My Favorites ({{ favoriteStickers().length }})</h5>
              <span>{{ stickerClickMode() === 'favorite' ? 'Click to remove' : 'Click to send · ★ removes' }}</span>
            </div>

            @if (favoriteStickers().length > 0) {
              <div class="wk-sticker-grid">
                @for (sticker of favoriteStickers(); track sticker.id) {
                  <div
                    class="wk-sticker-card favorited"
                    role="button"
                    tabindex="0"
                    [attr.aria-label]="'Favorite sticker ' + sticker.label + '. Click to ' + (stickerClickMode() === 'favorite' ? 'remove from favorites' : 'send')"
                    (click)="onStickerClick(sticker)"
                    (keydown.enter)="onStickerClick(sticker)"
                  >
                    <button
                      type="button"
                      class="wk-fav-star active"
                      (click)="toggleFavorite(sticker.id, $event)"
                      [attr.aria-label]="'Remove ' + sticker.label + ' from favorites'"
                      title="Remove from My Favorites"
                    >
                      ★
                    </button>
                    <img class="wk-stk-img" [src]="sticker.imageUrl" [alt]="sticker.label" loading="lazy" />
                    <span class="wk-stk-caption">{{ sticker.caption }}</span>
                  </div>
                }
              </div>
            } @else {
              <p class="wk-fav-empty">
                No favorites yet. Click any sticker below (or its ★ icon) to save it here!
              </p>
            }
          </section>

          <!-- STICKER LIBRARY (~200 stickers) -->
          <section class="wk-lib-section" aria-label="Sticker Library">
            <div class="wk-section-head">
              <h5>Sticker Library ({{ filteredStickers().length }})</h5>
              <span>{{ stickerClickMode() === 'favorite' ? 'Click to add/remove Favorite' : 'Click to send · ★ saves' }}</span>
            </div>

            <div class="wk-sticker-grid">
              @for (sticker of filteredStickers(); track sticker.id) {
                @let fav = isFavorite(sticker.id);
                <div
                  class="wk-sticker-card"
                  [class.favorited]="fav"
                  role="button"
                  tabindex="0"
                  [attr.aria-label]="sticker.label + (fav ? ' (favorited)' : '')"
                  (click)="onStickerClick(sticker)"
                  (keydown.enter)="onStickerClick(sticker)"
                >
                  <button
                    type="button"
                    class="wk-fav-star"
                    [class.active]="fav"
                    (click)="toggleFavorite(sticker.id, $event)"
                    [attr.aria-label]="fav ? 'Remove ' + sticker.label + ' from favorites' : 'Add ' + sticker.label + ' to favorites'"
                    [title]="fav ? 'Remove from My Favorites' : 'Add to My Favorites'"
                  >
                    {{ fav ? '★' : '☆' }}
                  </button>
                  <img class="wk-stk-img" [src]="sticker.imageUrl" [alt]="sticker.label" loading="lazy" />
                  <span class="wk-stk-caption">{{ sticker.caption }}</span>
                </div>
              } @empty {
                <p class="wk-fav-empty">No stickers match "{{ searchQuery() }}".</p>
              }
            </div>
          </section>
        }

        @if (activeTab() === 'emoji') {
          @if (recentEmojis().length > 0 && !searchQuery().trim()) {
            <div>
              <div class="wk-section-head"><h5>Recently Used</h5></div>
              <div class="wk-emoji-grid">
                @for (em of recentEmojis(); track em) {
                  <button type="button" class="wk-emoji-btn" (click)="pickEmoji(em)">{{ em }}</button>
                }
              </div>
            </div>
          }

          <div>
            <div class="wk-section-head"><h5>{{ activeEmojiGroupLabel() }}</h5></div>
            <div class="wk-emoji-grid">
              @for (em of filteredEmojis(); track em) {
                <button type="button" class="wk-emoji-btn" (click)="pickEmoji(em)">{{ em }}</button>
              }
            </div>
          </div>
        }

        @if (activeTab() === 'quick') {
          <div class="wk-quick-list">
            @for (qr of filteredQuickReplies(); track qr.id) {
              <button type="button" class="wk-quick-btn" (click)="quickPick.emit(qr.text)">
                <span class="wk-quick-icon" aria-hidden="true">{{ qr.icon }}</span>
                <span class="wk-quick-copy">
                  <strong>{{ qr.label }}</strong>
                  <small>{{ qr.text }}</small>
                </span>
              </button>
            }
          </div>
        }
      </div>

      <!-- WhatsApp Bottom Mode Bar -->
      <div class="wk-bottom-bar" role="tablist" aria-label="Keyboard mode">
        <button
          type="button"
          role="tab"
          class="wk-tab"
          [class.active]="activeTab() === 'emoji'"
          (click)="activeTab.set('emoji')"
        >
          😀 Emoji
        </button>
        <button
          type="button"
          role="tab"
          class="wk-tab"
          [class.active]="activeTab() === 'stickers'"
          (click)="activeTab.set('stickers')"
        >
          🎨 Stickers
          @if (favoriteIds().length > 0) {
            <span class="wk-tab-badge">★ {{ favoriteIds().length }}</span>
          }
        </button>
        <button
          type="button"
          role="tab"
          class="wk-tab"
          [class.active]="activeTab() === 'quick'"
          (click)="activeTab.set('quick')"
        >
          ⚡ Quick
        </button>
        <button type="button" class="wk-backspace" (click)="backspace.emit()" aria-label="Backspace" title="Delete last character">
          ⌫
        </button>
      </div>
    </section>
  `,
})
export class ChatKeyboardComponent {
  readonly initialTab = input<KeyboardTab>('stickers');

  readonly emojiSelect = output<string>();
  readonly stickerSend = output<StickerItem>();
  readonly quickPick = output<string>();
  readonly backspace = output<void>();
  readonly closePanel = output<void>();

  protected readonly stickerCategories = STICKER_CATEGORIES;
  protected readonly emojiGroups = EMOJI_GROUPS;
  protected readonly allStickers = STICKER_LIBRARY;

  protected readonly activeTab = signal<KeyboardTab>('stickers');
  protected readonly activeStickerCategory = signal<'all' | StickerCategoryId>('all');
  protected readonly activeEmojiGroup = signal<string>('smileys');
  protected readonly searchQuery = signal<string>('');
  protected readonly stickerClickMode = signal<'favorite' | 'send'>('favorite');

  protected readonly favoriteIds = signal<string[]>(this.loadFavorites());
  protected readonly recentEmojis = signal<string[]>(this.loadRecentEmojis());

  private readonly favoriteIdSet = computed(() => new Set(this.favoriteIds()));

  protected readonly favoriteStickers = computed<StickerItem[]>(() => {
    const ids = this.favoriteIds();
    const map = new Map(this.allStickers.map((s) => [s.id, s]));
    const query = this.searchQuery().trim().toLowerCase();
    return ids
      .map((id) => map.get(id))
      .filter((s): s is StickerItem => Boolean(s))
      .filter(
        (s) =>
          !query ||
          s.label.toLowerCase().includes(query) ||
          s.caption.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query) ||
          s.emoji.includes(query),
      );
  });

  protected readonly filteredStickers = computed<StickerItem[]>(() => {
    const cat = this.activeStickerCategory();
    const query = this.searchQuery().trim().toLowerCase();
    return this.allStickers.filter((s) => {
      if (cat !== 'all' && s.category !== cat) return false;
      if (!query) return true;
      return (
        s.label.toLowerCase().includes(query) ||
        s.caption.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        s.emoji.includes(query)
      );
    });
  });

  protected readonly activeEmojiGroupLabel = computed(
    () => this.emojiGroups.find((g) => g.id === this.activeEmojiGroup())?.label ?? 'Emojis',
  );

  protected readonly filteredEmojis = computed<string[]>(() => {
    const query = this.searchQuery().trim();
    if (query) {
      return this.emojiGroups.flatMap((g) => g.emojis).filter((e) => e.includes(query));
    }
    return this.emojiGroups.find((g) => g.id === this.activeEmojiGroup())?.emojis ?? [];
  });

  protected readonly filteredQuickReplies = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    if (!query) return QUICK_REPLIES;
    return QUICK_REPLIES.filter(
      (q) => q.label.toLowerCase().includes(query) || q.text.toLowerCase().includes(query),
    );
  });

  protected readonly searchPlaceholder = computed(() => {
    if (this.activeTab() === 'stickers') return 'Search 200 meme stickers (lazy, doge, AC)…';
    if (this.activeTab() === 'quick') return 'Search quick replies…';
    return 'Filter emojis…';
  });

  constructor() {
    effect(() => {
      this.activeTab.set(this.initialTab());
    });
  }

  protected isFavorite(id: string): boolean {
    return this.favoriteIdSet().has(id);
  }

  protected onStickerClick(sticker: StickerItem): void {
    if (this.stickerClickMode() === 'send') {
      this.stickerSend.emit(sticker);
    } else {
      this.toggleFavorite(sticker.id);
    }
  }

  protected toggleFavorite(stickerId: string, event?: Event): void {
    event?.stopPropagation();
    this.favoriteIds.update((current) => {
      const next = current.includes(stickerId)
        ? current.filter((id) => id !== stickerId)
        : [stickerId, ...current];
      this.saveFavorites(next);
      return next;
    });
  }

  protected pickEmoji(emoji: string): void {
    this.emojiSelect.emit(emoji);
    this.recentEmojis.update((list) => {
      const next = [emoji, ...list.filter((e) => e !== emoji)].slice(0, 12);
      try {
        localStorage.setItem(RECENT_EMOJI_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  private loadFavorites(): string[] {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  }

  private saveFavorites(ids: string[]): void {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
    } catch {
      // ignore storage errors
    }
  }

  private loadRecentEmojis(): string[] {
    try {
      const raw = localStorage.getItem(RECENT_EMOJI_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((e): e is string => typeof e === 'string').slice(0, 12)
        : [];
    } catch {
      return [];
    }
  }
}
