import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ChatDrawerTab, ChatService } from '../../services/chat.service';
import {
  formatMessageDay,
  formatMessageTime,
  formatRelativeTime,
  getInitials,
  REPORT_REASONS,
  ReportReason,
  UserProfile,
} from '../../models/community.models';
import { PresenceService } from '../../services/presence.service';
import { ProfileService } from '../../services/profile.service';
import { ChatKeyboardComponent, KeyboardTab } from '../chat-keyboard/chat-keyboard.component';
import {
  encodeStickerToken,
  formatChatPreviewText,
  ParsedStickerMessage,
  parseStickerToken,
  StickerItem,
} from '../../data/sticker-library.data';

@Component({
  selector: 'app-chat-drawer',
  standalone: true,
  imports: [CommonModule, FormsModule, ChatKeyboardComponent],
  template: `
    @if (chat.isChatOpen()) {
      <div class="chat-backdrop" (click)="onBackdrop($event)" role="presentation">
        <section
          class="chat-shell"
          [class.has-active-conv]="!!chat.activeConversation()"
          role="dialog"
          aria-modal="true"
          aria-label="Messages and chat requests"
        >
          <!-- LEFT SIDEBAR -->
          <aside class="chat-sidebar">
            <header class="sidebar-header">
              <div>
                <h3>Messages</h3>
                <span class="sidebar-sub">
                  {{ presence.isConnected() ? 'Real-time connected' : 'Offline' }}
                </span>
              </div>
              <button
                type="button"
                class="icon-btn"
                (click)="chat.closeChat()"
                aria-label="Close messages"
              >
                ✕
              </button>
            </header>

            @if (!auth.isLoggedIn()) {
              <div class="sidebar-empty">
                <p>Sign in to message other learners and manage chat requests.</p>
                <button type="button" class="btn-solid" (click)="goToLogin()">Sign in</button>
              </div>
            } @else {
              <div class="chat-tabs" role="tablist" aria-label="Message sections">
                <button
                  type="button"
                  role="tab"
                  [class.active]="chat.activeTab() === 'chats'"
                  [attr.aria-selected]="chat.activeTab() === 'chats'"
                  (click)="setTab('chats')"
                >
                  Chats
                  @if (chat.totalUnreadCount() > 0) {
                    <span class="badge">{{ chat.totalUnreadCount() }}</span>
                  }
                </button>
                <button
                  type="button"
                  role="tab"
                  [class.active]="chat.activeTab() === 'requests'"
                  [attr.aria-selected]="chat.activeTab() === 'requests'"
                  (click)="setTab('requests')"
                >
                  Requests
                  @if (chat.pendingRequestCount() > 0) {
                    <span class="badge alert">{{ chat.pendingRequestCount() }}</span>
                  }
                </button>
                <button
                  type="button"
                  role="tab"
                  [class.active]="chat.activeTab() === 'blocked'"
                  [attr.aria-selected]="chat.activeTab() === 'blocked'"
                  (click)="setTab('blocked')"
                >
                  Blocked
                </button>
              </div>

              <div class="sidebar-scroll">
                @if (chat.activeTab() === 'chats') {
                  @for (item of chat.conversations(); track item.id) {
                    <div
                      class="conv-item"
                      [class.active]="chat.activeConversationId() === item.id"
                    >
                      <button
                        type="button"
                        class="avatar-btn"
                        (click)="openProfile(item.peer.userId, $event)"
                        [attr.aria-label]="'View profile of ' + item.peer.displayName"
                      >
                        <span
                          class="avatar"
                          [style.background]="item.peer.avatarUrl ? 'transparent' : item.peer.avatarColor"
                        >
                          @if (item.peer.avatarUrl) {
                            <img [src]="item.peer.avatarUrl" [alt]="item.peer.displayName" />
                          } @else {
                            {{ initials(item.peer.displayName) }}
                          }
                          @if (isOnline(item.peer.userId)) {
                            <span class="online-dot"></span>
                          }
                        </span>
                      </button>

                      <button
                        type="button"
                        class="conv-main"
                        (click)="chat.selectConversation(item.id)"
                      >
                        <span class="conv-top">
                          <strong>{{ item.peer.displayName }}</strong>
                          @if (item.lastMessage) {
                            <span class="conv-time">{{ relativeTime(item.lastMessage.createdAt) }}</span>
                          }
                        </span>
                        <span class="conv-bottom">
                          <span class="conv-preview">
                            @if (item.isBlockedByMe) {
                              <em>Blocked</em>
                            } @else if (chat.isPeerTyping(item.id, item.peer.userId)) {
                              <em class="typing-label">typing…</em>
                            } @else if (item.lastMessage) {
                              {{ previewText(item.lastMessage.text) }}
                            } @else {
                              <em>Say hi to start chatting</em>
                            }
                          </span>
                          @if (item.unreadCount > 0) {
                            <span class="badge">{{ item.unreadCount }}</span>
                          }
                        </span>
                      </button>
                    </div>
                  } @empty {
                    <div class="sidebar-empty">
                      <p>No active conversations yet. Open the online widget to send a chat request!</p>
                    </div>
                  }
                }

                @if (chat.activeTab() === 'requests') {
                  <div class="req-section">
                    <h4>Incoming ({{ chat.incomingPendingRequests().length }})</h4>
                    @for (req of chat.incomingPendingRequests(); track req.id) {
                      @if (req.fromUser || profileOf(req.fromUserId); as sender) {
                        <div class="req-card">
                          <button
                            type="button"
                            class="req-user"
                            (click)="openProfile(sender.userId, $event)"
                          >
                            <span
                              class="avatar sm"
                              [style.background]="sender.avatarUrl ? 'transparent' : sender.avatarColor"
                            >
                              @if (sender.avatarUrl) {
                                <img [src]="sender.avatarUrl" [alt]="sender.displayName" />
                              } @else {
                                {{ initials(sender.displayName) }}
                              }
                            </span>
                            <span class="req-user-copy">
                              <strong>{{ sender.displayName }}</strong>
                              <span>{{ relativeTime(req.createdAt) }}</span>
                            </span>
                          </button>
                          @if (req.message) {
                            <p class="req-msg">"{{ req.message }}"</p>
                          }
                          <div class="req-actions">
                            <button type="button" class="btn-solid sm" (click)="chat.acceptRequest(req.id)">
                              Accept
                            </button>
                            <button type="button" class="btn-outline sm" (click)="chat.declineRequest(req.id)">
                              Decline
                            </button>
                          </div>
                        </div>
                      }
                    } @empty {
                      <p class="muted-empty">No pending incoming requests.</p>
                    }
                  </div>

                  <div class="req-section">
                    <h4>Sent ({{ chat.outgoingRequests().length }})</h4>
                    @for (req of chat.outgoingRequests(); track req.id) {
                      @if (req.toUser || profileOf(req.toUserId); as receiver) {
                        <div class="req-card sent">
                          <div class="req-sent-top">
                            <button
                              type="button"
                              class="req-user"
                              (click)="openProfile(receiver.userId, $event)"
                            >
                              <span
                                class="avatar sm"
                                [style.background]="receiver.avatarUrl ? 'transparent' : receiver.avatarColor"
                              >
                                @if (receiver.avatarUrl) {
                                  <img [src]="receiver.avatarUrl" [alt]="receiver.displayName" />
                                } @else {
                                  {{ initials(receiver.displayName) }}
                                }
                              </span>
                              <span class="req-user-copy">
                                <strong>{{ receiver.displayName }}</strong>
                                <span>{{ relativeTime(req.createdAt) }}</span>
                              </span>
                            </button>
                            <span class="status-pill" [class]="req.status">{{ req.status }}</span>
                          </div>
                          @if (req.message) {
                            <p class="req-msg">"{{ req.message }}"</p>
                          }
                        </div>
                      }
                    } @empty {
                      <p class="muted-empty">No sent requests yet.</p>
                    }
                  </div>
                }

                @if (chat.activeTab() === 'blocked') {
                  @for (user of chat.blockedProfiles(); track user.userId) {
                    <div class="blocked-row">
                      <button
                        type="button"
                        class="req-user"
                        (click)="openProfile(user.userId, $event)"
                      >
                        <span
                          class="avatar sm"
                          [style.background]="user.avatarUrl ? 'transparent' : user.avatarColor"
                        >
                          {{ initials(user.displayName) }}
                        </span>
                        <strong>{{ user.displayName }}</strong>
                      </button>
                      <button type="button" class="btn-outline sm" (click)="chat.unblockUser(user.userId)">
                        Unblock
                      </button>
                    </div>
                  } @empty {
                    <div class="sidebar-empty">
                      <p>You haven't blocked anyone.</p>
                    </div>
                  }
                }
              </div>
            }
          </aside>

          <!-- RIGHT 1:1 CHAT PANE -->
          <main class="chat-main">
            @if (chat.activeConversation(); as active) {
              <header class="thread-header">
                <button
                  type="button"
                  class="icon-btn back-btn"
                  (click)="chat.selectConversation(null)"
                  aria-label="Back to conversations"
                >
                  ←
                </button>
                <button
                  type="button"
                  class="thread-peer-btn"
                  (click)="openProfile(active.peer.userId, $event)"
                  [attr.aria-label]="'View profile of ' + active.peer.displayName"
                >
                  <span
                    class="avatar sm"
                    [style.background]="active.peer.avatarUrl ? 'transparent' : active.peer.avatarColor"
                  >
                    @if (active.peer.avatarUrl) {
                      <img [src]="active.peer.avatarUrl" [alt]="active.peer.displayName" />
                    } @else {
                      {{ initials(active.peer.displayName) }}
                    }
                    @if (isOnline(active.peer.userId)) {
                      <span class="online-dot"></span>
                    }
                  </span>
                  <span class="peer-copy">
                    <strong>{{ active.peer.displayName }}</strong>
                    <span [class.online-text]="isOnline(active.peer.userId)">
                      @if (chat.isActivePeerTyping()) {
                        typing…
                      } @else if (isOnline(active.peer.userId)) {
                        Online
                      } @else {
                        Last seen {{ relativeTime(active.peer.lastSeenAt) }}
                      }
                    </span>
                  </span>
                </button>

                <div class="thread-actions">
                  @if (active.isBlockedByMe) {
                    <button
                      type="button"
                      class="btn-outline sm"
                      (click)="chat.unblockUser(active.peer.userId)"
                    >
                      Unblock
                    </button>
                  } @else {
                    <button
                      type="button"
                      class="icon-btn"
                      title="Block user"
                      aria-label="Block user"
                      (click)="chat.blockUser(active.peer.userId)"
                    >
                      ⊘
                    </button>
                  }
                  <button
                    type="button"
                    class="icon-btn"
                    title="Report user"
                    aria-label="Report user"
                    (click)="showReport.set(!showReport())"
                  >
                    ⚑
                  </button>
                  <button
                    type="button"
                    class="icon-btn desktop-close"
                    (click)="chat.closeChat()"
                    aria-label="Close messages"
                  >
                    ✕
                  </button>
                </div>
              </header>

              @if (showReport()) {
                <div class="report-banner">
                  <div class="report-row">
                    <select [(ngModel)]="reportReason" aria-label="Report reason">
                      @for (reason of reportReasons; track reason) {
                        <option [value]="reason">{{ reason }}</option>
                      }
                    </select>
                    <input
                      type="text"
                      [(ngModel)]="reportDetails"
                      placeholder="Optional details…"
                      maxlength="400"
                    />
                    <button type="button" class="btn-danger sm" (click)="submitReport(active.peer.userId)">
                      Report
                    </button>
                    <button type="button" class="icon-btn" (click)="showReport.set(false)" aria-label="Cancel report">
                      ✕
                    </button>
                  </div>
                </div>
              }

              <div class="messages-scroll" #messagesContainer>
                @for (item of groupedMessages(); track item.id) {
                  @if (item.dayLabel) {
                    <div class="day-divider"><span>{{ item.dayLabel }}</span></div>
                  }
                  <div
                    class="msg-bubble-row"
                    [class.mine]="item.message.senderId === chat.currentUserId()"
                  >
                    @if (stickerFor(item.message.text); as stk) {
                      @if (stk.imageUrl) {
                        <div class="msg-sticker-bubble photo">
                          <img class="msg-stk-img" [src]="stk.imageUrl" [alt]="stk.label" />
                          <span class="msg-stk-caption">{{ stk.caption }}</span>
                          <span class="msg-meta photo-meta">
                            {{ formatTime(item.message.createdAt) }}
                            @if (item.message.senderId === chat.currentUserId()) {
                              <span class="msg-check">
                                {{ item.message.readAt ? '✓✓' : '✓' }}
                              </span>
                            }
                          </span>
                        </div>
                      } @else {
                        <div class="msg-sticker-bubble" [style.background]="stk.bg">
                          <span class="msg-stk-emoji" aria-hidden="true">{{ stk.emoji }}</span>
                          <span class="msg-stk-label">{{ stk.label }}</span>
                          <span class="msg-meta sticker-meta">
                            {{ formatTime(item.message.createdAt) }}
                            @if (item.message.senderId === chat.currentUserId()) {
                              <span class="msg-check">
                                {{ item.message.readAt ? '✓✓' : '✓' }}
                              </span>
                            }
                          </span>
                        </div>
                      }
                    } @else {
                      <div class="msg-bubble">
                        <p>{{ item.message.text }}</p>
                        <span class="msg-meta">
                          {{ formatTime(item.message.createdAt) }}
                          @if (item.message.senderId === chat.currentUserId()) {
                            <span class="msg-check">
                              {{ item.message.readAt ? '✓✓' : '✓' }}
                            </span>
                          }
                        </span>
                      </div>
                    }
                  </div>
                } @empty {
                  <div class="thread-empty">
                    <p>You're connected with <strong>{{ active.peer.displayName }}</strong>. Start the conversation!</p>
                  </div>
                }

                @if (chat.isActivePeerTyping()) {
                  <div class="msg-bubble-row">
                    <div class="msg-bubble typing-bubble" aria-label="Typing">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                }
              </div>

              @if (active.isBlockedByMe) {
                <div class="composer-disabled">
                  You blocked {{ active.peer.displayName }}. Unblock them to resume messaging.
                </div>
              } @else if (active.isBlockedByPeer) {
                <div class="composer-disabled">
                  You cannot send messages to this user right now.
                </div>
              } @else {
                <div class="composer-shell">
                  <form class="composer whatsapp-composer" (ngSubmit)="sendCurrentMessage(active.id)">
                    <button
                      type="button"
                      class="composer-icon-btn"
                      [class.active]="showKeyboard()"
                      (click)="toggleKeyboard()"
                      [attr.aria-label]="showKeyboard() ? 'Switch to text keyboard' : 'Open emoji and sticker keyboard'"
                      [title]="showKeyboard() ? 'Close emoji/sticker keyboard' : 'Open emoji & sticker keyboard'"
                    >
                      {{ showKeyboard() ? '⌨️' : '😊' }}
                    </button>

                    <button
                      type="button"
                      class="composer-icon-btn"
                      (click)="openQuickTab()"
                      aria-label="Open quick study replies"
                      title="Quick replies & code snippet"
                    >
                      ＋
                    </button>

                    <textarea
                      rows="1"
                      [(ngModel)]="draftMessage"
                      name="draftMessage"
                      (input)="onTypingInput(active.id)"
                      (keydown)="onComposerKeydown($event, active.id)"
                      placeholder="Type a message…"
                      autocomplete="off"
                      maxlength="1200"
                      aria-label="Message text"
                    ></textarea>

                    @if (draftMessage.trim()) {
                      <button type="submit" class="send-btn wa-send" aria-label="Send message">
                        ➤
                      </button>
                    } @else {
                      <button
                        type="button"
                        class="send-btn wa-thumb"
                        (click)="sendQuickThumb(active.id)"
                        aria-label="Send thumbs up"
                        title="Send 👍"
                      >
                        👍
                      </button>
                    }
                  </form>

                  @if (showKeyboard()) {
                    <app-chat-keyboard
                      [initialTab]="keyboardTab()"
                      (emojiSelect)="insertEmoji($event)"
                      (stickerSend)="sendSticker(active.id, $event)"
                      (quickPick)="insertQuickReply($event)"
                      (backspace)="deleteLastChar()"
                      (closePanel)="showKeyboard.set(false)"
                    />
                  }
                </div>
              }
            } @else {
              <div class="no-thread">
                <button
                  type="button"
                  class="icon-btn no-thread-close"
                  (click)="chat.closeChat()"
                  aria-label="Close messages"
                >
                  ✕
                </button>
                <div class="no-thread-icon" aria-hidden="true">💬</div>
                <h4>Your study chats</h4>
                <p>Select a conversation on the left, review pending requests, or click any online learner to start a chat.</p>
              </div>
            }
          </main>
        </section>
      </div>
    }
  `,
  styleUrl: './chat-drawer.component.css',
})
export class ChatDrawerComponent {
  readonly chat = inject(ChatService);
  readonly profileService = inject(ProfileService);
  readonly presence = inject(PresenceService);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  private readonly messagesContainer = viewChild<ElementRef<HTMLElement>>('messagesContainer');

  draftMessage = '';
  readonly showReport = signal(false);
  readonly showKeyboard = signal(false);
  readonly keyboardTab = signal<KeyboardTab>('stickers');
  readonly reportReasons = REPORT_REASONS;
  reportReason: ReportReason = 'Spam';
  reportDetails = '';
  private typingResetTimer: ReturnType<typeof setTimeout> | null = null;

  readonly groupedMessages = computed(() => {
    const msgs = this.chat.activeMessages();
    let lastDay = '';
    return msgs.map((message) => {
      const day = formatMessageDay(message.createdAt);
      const dayLabel = day !== lastDay ? day : '';
      lastDay = day;
      return { id: message.id, message, dayLabel };
    });
  });

  constructor() {
    effect(() => {
      const count = this.chat.activeMessages().length;
      const convId = this.chat.activeConversationId();
      if (count >= 0 && convId !== null) {
        queueMicrotask(() => {
          const el = this.messagesContainer()?.nativeElement;
          if (el) el.scrollTop = el.scrollHeight;
        });
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.chat.isChatOpen() && !this.profileService.isProfileModalOpen()) {
      this.chat.closeChat();
    }
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.chat.closeChat();
    }
  }

  setTab(tab: ChatDrawerTab): void {
    this.chat.activeTab.set(tab);
  }

  initials(name: string): string {
    return getInitials(name);
  }

  profileOf(userId: number): UserProfile | undefined {
    return this.profileService.getProfileById(userId);
  }

  isOnline(userId: number): boolean {
    return this.presence.isUserOnline(userId);
  }

  relativeTime(iso: string): string {
    return formatRelativeTime(iso);
  }

  formatTime(iso: string): string {
    return formatMessageTime(iso);
  }

  previewText(text: string): string {
    return formatChatPreviewText(text);
  }

  stickerFor(text: string): ParsedStickerMessage | null {
    return parseStickerToken(text);
  }

  toggleKeyboard(): void {
    this.keyboardTab.set('stickers');
    this.showKeyboard.update((v) => !v);
  }

  openQuickTab(): void {
    if (this.showKeyboard() && this.keyboardTab() === 'quick') {
      this.showKeyboard.set(false);
    } else {
      this.keyboardTab.set('quick');
      this.showKeyboard.set(true);
    }
  }

  onComposerKeydown(event: KeyboardEvent, conversationId: number): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendCurrentMessage(conversationId);
    }
  }

  insertEmoji(emoji: string): void {
    this.draftMessage += emoji;
  }

  insertQuickReply(text: string): void {
    this.draftMessage = this.draftMessage ? `${this.draftMessage} ${text}` : text;
  }

  deleteLastChar(): void {
    if (!this.draftMessage) return;
    const chars = Array.from(this.draftMessage);
    chars.pop();
    this.draftMessage = chars.join('');
  }

  sendSticker(conversationId: number, sticker: StickerItem): void {
    this.chat.sendMessage(conversationId, encodeStickerToken(sticker));
  }

  sendQuickThumb(conversationId: number): void {
    this.chat.sendMessage(conversationId, '👍');
  }

  openProfile(userId: number, event: MouseEvent): void {
    event.stopPropagation();
    this.profileService.openProfile(userId, false);
  }

  onTypingInput(conversationId: number): void {
    this.chat.notifyTyping(conversationId, this.draftMessage.trim().length > 0);
    if (this.typingResetTimer) clearTimeout(this.typingResetTimer);
    this.typingResetTimer = setTimeout(() => {
      this.chat.notifyTyping(conversationId, false);
    }, 2000);
  }

  sendCurrentMessage(conversationId: number): void {
    const text = this.draftMessage.trim();
    if (!text) return;
    this.chat.sendMessage(conversationId, text);
    this.draftMessage = '';
    if (this.typingResetTimer) clearTimeout(this.typingResetTimer);
  }

  submitReport(targetUserId: number): void {
    this.chat.reportUser(targetUserId, this.reportReason, this.reportDetails);
    this.showReport.set(false);
    this.reportDetails = '';
  }

  goToLogin(): void {
    this.chat.closeChat();
    this.router.navigate(['/login']);
  }
}
