import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { getRuntimeConfig } from '../../../core/config/runtime.config';
import {
  ChatMessage,
  ChatRequest,
  Conversation,
  ReportReason,
  UserProfile,
} from '../models/community.models';
import { ProfileService } from './profile.service';
import { SignalRClientService } from '../../../core/services/signalr-client.service';

export type ChatDrawerTab = 'chats' | 'requests' | 'blocked';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly profileService = inject(ProfileService);
  private readonly hub = inject(SignalRClientService);

  private get chatApiUrl(): string {
    return `${getRuntimeConfig().apiBaseUrl}/chat`;
  }

  readonly isChatOpen = signal<boolean>(false);
  readonly activeTab = signal<ChatDrawerTab>('chats');
  readonly activeConversationId = signal<number | null>(null);

  readonly incomingRequests = signal<ChatRequest[]>([]);
  readonly outgoingRequests = signal<ChatRequest[]>([]);
  readonly conversations = signal<Conversation[]>([]);
  readonly messagesByConversation = signal<Record<number, ChatMessage[]>>({});
  readonly blockedProfiles = signal<UserProfile[]>([]);
  private readonly typingState = signal<Record<number, number[]>>({});
  private readonly typingTimers = new Map<string, ReturnType<typeof setTimeout>>();

  readonly currentUserId = this.profileService.currentUserId;

  readonly blockedUserIds = computed<Set<number>>(
    () => new Set(this.blockedProfiles().map((u) => u.userId)),
  );

  readonly incomingPendingRequests = computed<ChatRequest[]>(() =>
    this.incomingRequests().filter((r) => r.status === 'pending'),
  );

  readonly pendingRequestCount = computed<number>(() => this.incomingPendingRequests().length);

  readonly totalUnreadCount = computed<number>(() =>
    this.conversations().reduce((sum, conv) => sum + conv.unreadCount, 0),
  );

  readonly totalBadgeCount = computed<number>(
    () => this.pendingRequestCount() + this.totalUnreadCount(),
  );

  readonly activeConversation = computed<Conversation | null>(() => {
    const id = this.activeConversationId();
    if (id === null) return null;
    return this.conversations().find((c) => c.id === id) ?? null;
  });

  readonly activeMessages = computed<ChatMessage[]>(() => {
    const id = this.activeConversationId();
    if (id === null) return [];
    return this.messagesByConversation()[id] ?? [];
  });

  readonly isActivePeerTyping = computed<boolean>(() => {
    const conv = this.activeConversation();
    if (!conv) return false;
    return this.isPeerTyping(conv.id, conv.peer.userId);
  });

  constructor() {
    effect(() => {
      const token = this.auth.accessToken();
      if (token) {
        this.loadAllChatData();
      } else {
        this.resetState();
      }
    });

    this.hub.on('ChatRequestReceived', (payload: unknown) => {
      const req = payload as ChatRequest;
      if (!req?.id) return;
      this.incomingRequests.update((list) => [req, ...list.filter((r) => r.id !== req.id)]);
      if (req.fromUser) this.profileService.upsertProfile(req.fromUser);
      this.profileService.showToast(`New chat request from ${req.fromUser?.displayName || 'a learner'}.`);
    });

    this.hub.on('ChatRequestUpdated', (payload: unknown) => {
      const req = payload as ChatRequest;
      if (!req?.id) return;
      const me = this.currentUserId();
      if (req.toUserId === me) {
        this.incomingRequests.update((list) =>
          req.status === 'pending'
            ? [req, ...list.filter((r) => r.id !== req.id)]
            : list.filter((r) => r.id !== req.id),
        );
      }
      if (req.fromUserId === me) {
        this.outgoingRequests.update((list) => {
          const idx = list.findIndex((r) => r.id === req.id);
          if (idx === -1) return [req, ...list];
          const next = [...list];
          next[idx] = req;
          return next;
        });
      }
    });

    this.hub.on('ConversationCreated', (payload: unknown) => {
      const conv = payload as Conversation;
      if (!conv?.id) return;
      this.upsertConversation(conv);
      this.profileService.upsertProfile(conv.peer);
    });

    this.hub.on('MessageReceived', (payload: unknown) => {
      const msg = payload as ChatMessage;
      if (!msg?.id) return;
      this.appendMessage(msg);
      const isViewing =
        this.isChatOpen() &&
        this.activeConversationId() === msg.conversationId &&
        msg.senderId !== this.currentUserId();

      this.conversations.update((list) =>
        list
          .map((c) => {
            if (c.id !== msg.conversationId) return c;
            const shouldIncrement = msg.senderId !== this.currentUserId() && !isViewing;
            return {
              ...c,
              lastMessage: msg,
              updatedAt: msg.createdAt,
              unreadCount: shouldIncrement ? c.unreadCount + 1 : c.unreadCount,
            };
          })
          .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)),
      );

      if (isViewing) {
        this.markConversationRead(msg.conversationId);
      }
    });

    this.hub.on('ConversationRead', (payload: unknown) => {
      const data = payload as { conversationId: number; readerId: number; readAt: string };
      if (!data?.conversationId) return;
      this.messagesByConversation.update((map) => {
        const msgs = map[data.conversationId];
        if (!msgs) return map;
        return {
          ...map,
          [data.conversationId]: msgs.map((m) =>
            m.senderId !== data.readerId && !m.readAt ? { ...m, readAt: data.readAt } : m,
          ),
        };
      });
    });

    this.hub.on('TypingChanged', (payload: unknown) => {
      const data = payload as { conversationId: number; userId: number; isTyping: boolean };
      if (!data?.conversationId) return;
      this.setTypingLocal(data.conversationId, data.userId, data.isTyping);
    });

    this.hub.on('BlockStatusChanged', (payload: unknown) => {
      const data = payload as { blockerUserId: number; targetUserId: number; blocked: boolean };
      if (!data) return;
      const me = this.currentUserId();
      if (data.blockerUserId === me) {
        this.loadBlocked();
        this.conversations.update((list) =>
          list.map((c) =>
            c.peer.userId === data.targetUserId ? { ...c, isBlockedByMe: data.blocked } : c,
          ),
        );
      } else if (data.targetUserId === me) {
        this.conversations.update((list) =>
          list.map((c) =>
            c.peer.userId === data.blockerUserId ? { ...c, isBlockedByPeer: data.blocked } : c,
          ),
        );
      }
    });
  }

  loadAllChatData(): void {
    if (!this.auth.getAccessToken()) return;
    this.loadConversations();
    this.loadIncomingRequests();
    this.loadOutgoingRequests();
    this.loadBlocked();
  }

  loadConversations(): void {
    this.http
      .get<Conversation[]>(`${this.chatApiUrl}/conversations`)
      .pipe(catchError(() => of([])))
      .subscribe((list) => {
        this.conversations.set(list);
        for (const conv of list) {
          this.profileService.upsertProfile(conv.peer);
        }
      });
  }

  loadIncomingRequests(): void {
    this.http
      .get<ChatRequest[]>(`${this.chatApiUrl}/requests/incoming`)
      .pipe(catchError(() => of([])))
      .subscribe((list) => {
        this.incomingRequests.set(list);
        for (const req of list) {
          if (req.fromUser) this.profileService.upsertProfile(req.fromUser);
        }
      });
  }

  loadOutgoingRequests(): void {
    this.http
      .get<ChatRequest[]>(`${this.chatApiUrl}/requests/sent`)
      .pipe(catchError(() => of([])))
      .subscribe((list) => {
        this.outgoingRequests.set(list);
        for (const req of list) {
          if (req.toUser) this.profileService.upsertProfile(req.toUser);
        }
      });
  }

  loadBlocked(): void {
    this.http
      .get<UserProfile[]>(`${this.chatApiUrl}/blocked`)
      .pipe(catchError(() => of([])))
      .subscribe((list) => this.blockedProfiles.set(list));
  }

  loadMessages(conversationId: number): void {
    this.http
      .get<ChatMessage[]>(`${this.chatApiUrl}/conversations/${conversationId}/messages?limit=80`)
      .pipe(catchError(() => of([])))
      .subscribe((msgs) => {
        this.messagesByConversation.update((map) => ({ ...map, [conversationId]: msgs }));
      });
  }

  openChat(tab?: ChatDrawerTab): void {
    if (tab) this.activeTab.set(tab);
    this.isChatOpen.set(true);
    if (this.auth.getAccessToken()) {
      this.loadAllChatData();
    }
    const activeId = this.activeConversationId();
    if (activeId !== null) {
      this.loadMessages(activeId);
      this.markConversationRead(activeId);
    }
  }

  closeChat(): void {
    this.isChatOpen.set(false);
  }

  selectConversation(conversationId: number | null): void {
    this.activeConversationId.set(conversationId);
    if (conversationId !== null) {
      this.activeTab.set('chats');
      this.loadMessages(conversationId);
      this.markConversationRead(conversationId);
    }
  }

  isPeerTyping(conversationId: number, peerUserId: number): boolean {
    return (this.typingState()[conversationId] ?? []).includes(peerUserId);
  }

  getRelationship(otherUserId: number):
    | { status: 'self' }
    | { status: 'blocked' }
    | { status: 'conversation'; conversationId: number }
    | { status: 'incoming-pending'; request: ChatRequest }
    | { status: 'outgoing-pending'; request: ChatRequest }
    | { status: 'none' } {
    const me = this.currentUserId();
    if (me === null || me === otherUserId) return { status: 'self' };
    if (this.blockedUserIds().has(otherUserId)) return { status: 'blocked' };

    const conv = this.conversations().find((c) => c.peer.userId === otherUserId);
    if (conv) return { status: 'conversation', conversationId: conv.id };

    const incoming = this.incomingPendingRequests().find((r) => r.fromUserId === otherUserId);
    if (incoming) return { status: 'incoming-pending', request: incoming };

    const outgoing = this.outgoingRequests().find(
      (r) => r.toUserId === otherUserId && r.status === 'pending',
    );
    if (outgoing) return { status: 'outgoing-pending', request: outgoing };

    return { status: 'none' };
  }

  openConversationWith(userId: number): void {
    const rel = this.getRelationship(userId);
    if (rel.status === 'conversation') {
      this.selectConversation(rel.conversationId);
      this.isChatOpen.set(true);
    } else if (rel.status === 'incoming-pending') {
      this.activeTab.set('requests');
      this.isChatOpen.set(true);
    }
  }

  sendChatRequest(toUserId: number, message = ''): Observable<ChatRequest | null> {
    return this.http
      .post<ChatRequest>(`${this.chatApiUrl}/requests`, {
        toUserId,
        message: message.trim().slice(0, 220),
      })
      .pipe(
        tap((req) => {
          this.outgoingRequests.update((list) => [req, ...list.filter((r) => r.id !== req.id)]);
          if (req.toUser) this.profileService.upsertProfile(req.toUser);
          this.profileService.showToast('Chat request sent.');
        }),
        catchError((err) => {
          this.profileService.showToast(
            err?.error?.message || 'Could not send chat request. Please try again.',
          );
          return of(null);
        }),
      );
  }

  acceptRequest(requestId: number): void {
    this.http
      .post<Conversation>(`${this.chatApiUrl}/requests/${requestId}/accept`, {})
      .pipe(
        catchError((err) => {
          this.profileService.showToast(err?.error?.message || 'Could not accept request.');
          return of(null);
        }),
      )
      .subscribe((conv) => {
        if (!conv) return;
        this.incomingRequests.update((list) => list.filter((r) => r.id !== requestId));
        this.upsertConversation(conv);
        this.selectConversation(conv.id);
        this.isChatOpen.set(true);
        this.profileService.showToast('Chat request accepted.');
      });
  }

  declineRequest(requestId: number): void {
    this.http
      .post<ChatRequest>(`${this.chatApiUrl}/requests/${requestId}/decline`, {})
      .pipe(
        catchError((err) => {
          this.profileService.showToast(err?.error?.message || 'Could not decline request.');
          return of(null);
        }),
      )
      .subscribe((res) => {
        if (!res) return;
        this.incomingRequests.update((list) => list.filter((r) => r.id !== requestId));
        this.profileService.showToast('Chat request declined.');
      });
  }

  sendMessage(conversationId: number, rawText: string): void {
    const text = rawText.trim();
    if (!text) return;
    this.http
      .post<ChatMessage>(`${this.chatApiUrl}/conversations/${conversationId}/messages`, {
        text: text.slice(0, 1200),
      })
      .pipe(
        catchError((err) => {
          this.profileService.showToast(
            err?.status === 429
              ? 'You are sending messages too fast. Please wait a moment.'
              : err?.error?.message || 'Could not send message.',
          );
          return of(null);
        }),
      )
      .subscribe((msg) => {
        if (msg) {
          this.appendMessage(msg);
          this.conversations.update((list) =>
            list
              .map((c) =>
                c.id === conversationId ? { ...c, lastMessage: msg, updatedAt: msg.createdAt } : c,
              )
              .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)),
          );
          this.hub.invoke('SetTyping', conversationId, false);
        }
      });
  }

  markConversationRead(conversationId: number): void {
    this.conversations.update((list) =>
      list.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c)),
    );
    this.http
      .post(`${this.chatApiUrl}/conversations/${conversationId}/read`, {})
      .pipe(catchError(() => of(null)))
      .subscribe();
  }

  notifyTyping(conversationId: number, isTyping: boolean): void {
    this.hub.invoke('SetTyping', conversationId, isTyping);
  }

  isBlocked(targetUserId: number): boolean {
    return this.blockedUserIds().has(targetUserId);
  }

  blockUser(targetUserId: number): void {
    this.http
      .post(`${this.chatApiUrl}/block`, { targetUserId })
      .pipe(
        catchError((err) => {
          this.profileService.showToast(err?.error?.message || 'Could not block user.');
          return of(null);
        }),
      )
      .subscribe((res) => {
        if (!res) return;
        this.loadBlocked();
        this.incomingRequests.update((list) => list.filter((r) => r.fromUserId !== targetUserId));
        this.conversations.update((list) =>
          list.map((c) => (c.peer.userId === targetUserId ? { ...c, isBlockedByMe: true } : c)),
        );
        this.profileService.showToast('User blocked.');
      });
  }

  unblockUser(targetUserId: number): void {
    this.http
      .delete(`${this.chatApiUrl}/block/${targetUserId}`)
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (!res) return;
        this.blockedProfiles.update((list) => list.filter((u) => u.userId !== targetUserId));
        this.conversations.update((list) =>
          list.map((c) => (c.peer.userId === targetUserId ? { ...c, isBlockedByMe: false } : c)),
        );
        this.profileService.showToast('User unblocked.');
      });
  }

  reportUser(targetUserId: number, reason: ReportReason, details: string): void {
    this.http
      .post(`${this.chatApiUrl}/report`, {
        targetUserId,
        reason,
        details: details.trim().slice(0, 400),
      })
      .pipe(
        catchError((err) => {
          this.profileService.showToast(err?.error?.message || 'Could not submit report.');
          return of(null);
        }),
      )
      .subscribe((res) => {
        if (res) {
          this.profileService.showToast('Report submitted. Thank you for keeping the community safe.');
        }
      });
  }

  private upsertConversation(conv: Conversation): void {
    this.conversations.update((list) => {
      const idx = list.findIndex((c) => c.id === conv.id);
      if (idx === -1) return [conv, ...list];
      const next = [...list];
      next[idx] = conv;
      return next;
    });
  }

  private appendMessage(msg: ChatMessage): void {
    this.messagesByConversation.update((map) => {
      const current = map[msg.conversationId] ?? [];
      if (current.some((m) => m.id === msg.id)) return map;
      return {
        ...map,
        [msg.conversationId]: [...current, msg],
      };
    });
  }

  private setTypingLocal(conversationId: number, userId: number, isTyping: boolean): void {
    const key = `${conversationId}:${userId}`;
    const timer = this.typingTimers.get(key);
    if (timer) clearTimeout(timer);

    this.typingState.update((map) => {
      const set = new Set(map[conversationId] ?? []);
      if (isTyping) set.add(userId);
      else set.delete(userId);
      return { ...map, [conversationId]: [...set] };
    });

    if (isTyping) {
      const nextTimer = setTimeout(() => this.setTypingLocal(conversationId, userId, false), 3200);
      this.typingTimers.set(key, nextTimer);
    }
  }

  private resetState(): void {
    this.incomingRequests.set([]);
    this.outgoingRequests.set([]);
    this.conversations.set([]);
    this.messagesByConversation.set({});
    this.blockedProfiles.set([]);
    this.activeConversationId.set(null);
  }
}
