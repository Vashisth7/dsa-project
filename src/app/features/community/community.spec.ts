import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { AuthService } from '../../core/services/auth.service';
import { ChatDrawerComponent } from './components/chat-drawer/chat-drawer.component';
import { ChatService } from './services/chat.service';
import { cleanupLegacySimulationStorage } from '../../core/config/runtime.config';
import { OnlineUsersResponse, UserProfile } from './models/community.models';
import { PresenceWidgetComponent } from './components/presence-widget/presence-widget.component';
import { PresenceService } from './services/presence.service';
import { ProfileModalComponent } from './components/profile-modal/profile-modal.component';
import { ProfileService } from './services/profile.service';
import { SignalRClientService } from '../../core/services/signalr-client.service';
import { ChatKeyboardComponent } from './components/chat-keyboard/chat-keyboard.component';
import {
  encodeStickerToken,
  formatChatPreviewText,
  parseStickerToken,
  STICKER_LIBRARY,
} from './data/sticker-library.data';

class MockSignalRClientService {
  private readonly handlers = new Map<string, Array<(...args: unknown[]) => void>>();
  state = vi.fn(() => 'connected' as const);
  connect = vi.fn();
  disconnect = vi.fn();
  invoke = vi.fn();

  on(target: string, handler: (...args: unknown[]) => void): () => void {
    const key = target.toLowerCase();
    const list = this.handlers.get(key) ?? [];
    list.push(handler);
    this.handlers.set(key, list);
    return () => {
      const idx = list.indexOf(handler);
      if (idx >= 0) list.splice(idx, 1);
    };
  }

  emit(target: string, ...args: unknown[]): void {
    for (const fn of this.handlers.get(target.toLowerCase()) ?? []) {
      fn(...args);
    }
  }
}

const makeProfile = (overrides: Partial<UserProfile>): UserProfile => ({
  userId: 1,
  displayName: 'Aarav Sharma',
  avatarUrl: null,
  avatarColor: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  bio: 'Preparing for SDE roles.',
  skills: ['DSA', 'SQL'],
  authProvider: 'email',
  joinedAt: '2026-01-10T00:00:00Z',
  lastSeenAt: '2026-12-29T05:00:00Z',
  isOnline: true,
  progress: { completedCount: 42, totalStudyItems: 233, savedCount: 9, playlistPercent: 35 },
  ...overrides,
});

describe('Real Community Layer (HTTP + SignalR)', () => {
  let httpMock: HttpTestingController;
  let mockHub: MockSignalRClientService;
  let storage: Map<string, string>;

  beforeEach(async () => {
    storage = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        storage.delete(key);
      },
    });
    vi.stubGlobal('BroadcastChannel', undefined);

    mockHub = new MockSignalRClientService();

    await TestBed.configureTestingModule({
      imports: [PresenceWidgetComponent, ProfileModalComponent, ChatDrawerComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: SignalRClientService, useValue: mockHub },
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    TestBed.resetTestingModule();
    vi.unstubAllGlobals();
  });

  const flushBootstrap = (options?: {
    presenceUsers?: UserProfile[];
    includeChat?: boolean;
    includeMe?: boolean;
  }) => {
    httpMock.match('http://localhost:5100/api/presence/online').forEach((r) =>
      r.flush({
        totalUsers: 2,
        onlineCount: options?.presenceUsers?.length ?? 0,
        users: options?.presenceUsers ?? [],
        serverTime: '2026-12-29T05:00:00Z',
      }),
    );
    httpMock.match('http://localhost:5100/api/presence/heartbeat').forEach((r) =>
      r.flush({ totalUsers: 2, onlineCount: 1, serverTime: '2026-12-29T05:00:00Z' }),
    );
    if (options?.includeMe) {
      httpMock.match('http://localhost:5100/api/User/me').forEach((r) =>
        r.flush(makeProfile({ userId: 7, displayName: 'Vashisth', email: 'v@example.com' })),
      );
    }
    if (options?.includeChat) {
      httpMock.match('http://localhost:5100/api/chat/conversations').forEach((r) => r.flush([]));
      httpMock.match('http://localhost:5100/api/chat/requests/incoming').forEach((r) => r.flush([]));
      httpMock.match('http://localhost:5100/api/chat/requests/sent').forEach((r) => r.flush([]));
      httpMock.match('http://localhost:5100/api/chat/blocked').forEach((r) => r.flush([]));
    }
  };

  it('clears legacy simulated localStorage keys once during migration', () => {
    storage.set('placementprep_profiles_v1', '[{"id":"peer-aarav"}]');
    storage.set('placementprep_local_accounts_v1', '[{}]');
    storage.set('placementprep_messages_v1', '[{"id":"fake"}]');

    cleanupLegacySimulationStorage();

    expect(storage.has('placementprep_profiles_v1')).toBe(false);
    expect(storage.has('placementprep_local_accounts_v1')).toBe(false);
    expect(storage.has('placementprep_messages_v1')).toBe(false);
    expect(storage.get('placementprep_community_migrated_v2')).toBe('1');
  });

  it('renders real presence counts from API and updates live via SignalR', () => {
    const fixture = TestBed.createComponent(PresenceWidgetComponent);
    const presence = TestBed.inject(PresenceService);
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:5100/api/presence/online');
    const snapshot: OnlineUsersResponse = {
      totalUsers: 1248,
      onlineCount: 2,
      users: [
        makeProfile({ userId: 10, displayName: 'Neha Verma' }),
        makeProfile({ userId: 11, displayName: 'Karan Mehta' }),
      ],
      serverTime: '2026-12-29T05:00:00Z',
    };
    req.flush(snapshot);
    fixture.detectChanges();

    expect(presence.totalUsers()).toBe(1248);
    expect(presence.onlineCount()).toBe(2);
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.presence-pill')?.textContent).toContain('1,248 users');
    expect(el.querySelector('.presence-pill')?.textContent).toContain('2 online');

    // Simulate SignalR push with updated online count
    mockHub.emit('PresenceUpdated', {
      ...snapshot,
      onlineCount: 3,
      users: [...snapshot.users, makeProfile({ userId: 12, displayName: 'Isha Patel' })],
    });
    fixture.detectChanges();
    expect(el.querySelector('.presence-pill')?.textContent).toContain('3 online');

    // Open widget panel & click a real user
    el.querySelector<HTMLButtonElement>('.presence-pill')?.click();
    fixture.detectChanges();
    httpMock.expectOne('http://localhost:5100/api/presence/online').flush(snapshot);
    fixture.detectChanges();

    expect(el.querySelectorAll('.online-row').length).toBe(2);
  });

  it('loads real user profile with progress stats and enforces self-edit via PUT /api/User/{id}', () => {
    const auth = TestBed.inject(AuthService);
    const profileService = TestBed.inject(ProfileService);

    auth.setSession({
      message: 'Login successful.',
      user: { userId: 7, fullName: 'Vashisth', emailId: 'v@example.com' },
      accessToken: 'jwt-abc',
      refreshToken: 'ref-xyz',
    });
    TestBed.tick();

    const meReq = httpMock.expectOne('http://localhost:5100/api/User/me');
    meReq.flush(makeProfile({ userId: 7, displayName: 'Vashisth', email: 'v@example.com' }));

    const fixture = TestBed.createComponent(ProfileModalComponent);
    profileService.openProfile(7, false);
    fixture.detectChanges();

    httpMock
      .expectOne('http://localhost:5100/api/User/7')
      .flush(
        makeProfile({
          userId: 7,
          displayName: 'Vashisth',
          email: 'v@example.com',
          progress: { completedCount: 42, totalStudyItems: 233, savedCount: 9, playlistPercent: 35 },
        }),
      );
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('42/233');
    expect(el.textContent).toContain('35%');

    profileService
      .updateCurrentProfile({
        displayName: 'Vashisth T.',
        bio: 'Updated bio',
        skills: ['DSA', 'SQL', 'Aptitude'],
        avatarColor: 'linear-gradient(135deg, #10b981, #059669)',
      })
      .subscribe();

    const putReq = httpMock.expectOne('http://localhost:5100/api/User/7');
    expect(putReq.request.method).toBe('PUT');
    putReq.flush(
      makeProfile({
        userId: 7,
        displayName: 'Vashisth T.',
        bio: 'Updated bio',
        skills: ['DSA', 'SQL', 'Aptitude'],
      }),
    );

    expect(profileService.currentProfile()?.displayName).toBe('Vashisth T.');
    flushBootstrap({ includeChat: true });
  });

  it('manages real chat requests, messages, block/unblock, report, and SignalR events', () => {
    const auth = TestBed.inject(AuthService);
    const chat = TestBed.inject(ChatService);

    auth.setSession({
      message: 'ok',
      user: { userId: 7, fullName: 'Vashisth', emailId: 'v@example.com' },
      accessToken: 'jwt-abc',
      refreshToken: 'ref-xyz',
    });
    TestBed.tick();

    httpMock.expectOne('http://localhost:5100/api/User/me').flush(makeProfile({ userId: 7 }));
    httpMock.expectOne('http://localhost:5100/api/chat/conversations').flush([]);
    httpMock.expectOne('http://localhost:5100/api/chat/requests/incoming').flush([]);
    httpMock.expectOne('http://localhost:5100/api/chat/requests/sent').flush([]);
    httpMock.expectOne('http://localhost:5100/api/chat/blocked').flush([]);

    // Real-time incoming request via SignalR
    mockHub.emit('ChatRequestReceived', {
      id: 99,
      fromUserId: 12,
      toUserId: 7,
      message: 'Practice SQL together?',
      status: 'pending',
      createdAt: '2026-12-29T05:00:00Z',
      fromUser: makeProfile({ userId: 12, displayName: 'Priya Nair' }),
    });
    expect(chat.pendingRequestCount()).toBe(1);

    // Accept request via API
    chat.acceptRequest(99);
    const acceptReq = httpMock.expectOne('http://localhost:5100/api/chat/requests/99/accept');
    expect(acceptReq.request.method).toBe('POST');
    acceptReq.flush({
      id: 50,
      participantIds: [7, 12],
      peer: makeProfile({ userId: 12, displayName: 'Priya Nair' }),
      lastMessage: null,
      unreadCount: 0,
      isBlockedByMe: false,
      isBlockedByPeer: false,
      createdAt: '2026-12-29T05:01:00Z',
      updatedAt: '2026-12-29T05:01:00Z',
    });
    httpMock
      .expectOne('http://localhost:5100/api/chat/conversations/50/messages?limit=80')
      .flush([]);
    httpMock.expectOne('http://localhost:5100/api/chat/conversations/50/read').flush({ updated: 0 });

    // Send persistent message
    chat.sendMessage(50, 'Hello Priya!');
    const msgReq = httpMock.expectOne('http://localhost:5100/api/chat/conversations/50/messages');
    expect(msgReq.request.method).toBe('POST');
    expect(msgReq.request.body).toEqual({ text: 'Hello Priya!' });
    msgReq.flush({
      id: 501,
      conversationId: 50,
      senderId: 7,
      text: 'Hello Priya!',
      createdAt: '2026-12-29T05:02:00Z',
      readAt: null,
    });
    expect(chat.activeMessages().length).toBe(1);

    // Block / report
    chat.blockUser(12);
    httpMock.expectOne('http://localhost:5100/api/chat/block').flush({ blocked: true });
    httpMock.expectOne('http://localhost:5100/api/chat/blocked').flush([makeProfile({ userId: 12 })]);

    chat.reportUser(12, 'Spam', 'Test');
    const reportReq = httpMock.expectOne('http://localhost:5100/api/chat/report');
    expect(reportReq.request.body.reason).toBe('Spam');
    reportReq.flush({ message: 'Report submitted.' });
  });

  it('renders 200 stickers, toggles My Favorites in localStorage, and encodes/parses sticker tokens', () => {
    expect(STICKER_LIBRARY.length).toBe(200);

    const fixture = TestBed.createComponent(ChatKeyboardComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const libCards = el.querySelectorAll('.wk-lib-section .wk-sticker-card');
    expect(libCards.length).toBe(200);
    expect(el.querySelectorAll('.wk-fav-section .wk-sticker-card').length).toBe(0);

    // Click first sticker to add to My Favorites
    (libCards[0] as HTMLElement).click();
    fixture.detectChanges();
    expect(el.querySelectorAll('.wk-fav-section .wk-sticker-card').length).toBe(1);
    expect(storage.get('dsa-chat-favorite-stickers-v1')).toContain(STICKER_LIBRARY[0].id);

    // Click the favorited sticker again to remove it
    (el.querySelector('.wk-fav-section .wk-sticker-card') as HTMLElement).click();
    fixture.detectChanges();
    expect(el.querySelectorAll('.wk-fav-section .wk-sticker-card').length).toBe(0);
    expect(JSON.parse(storage.get('dsa-chat-favorite-stickers-v1') || '[]')).toEqual([]);

    // Sticker token round-trip for chat bubbles & sidebar preview
    const token = encodeStickerToken(STICKER_LIBRARY[0]);
    const parsed = parseStickerToken(token);
    expect(parsed?.id).toBe(STICKER_LIBRARY[0].id);
    expect(parsed?.label).toBe(STICKER_LIBRARY[0].label);
    expect(formatChatPreviewText(token)).toContain(STICKER_LIBRARY[0].label);
  });
});
