import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, OnDestroy, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { getRuntimeConfig } from '../../../core/config/runtime.config';
import { OnlineUsersResponse, PresenceStatsResponse, UserProfile } from '../models/community.models';
import { ProfileService } from './profile.service';
import { SignalRClientService } from '../../../core/services/signalr-client.service';

const HEARTBEAT_INTERVAL_MS = 15000;

@Injectable({ providedIn: 'root' })
export class PresenceService implements OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly profileService = inject(ProfileService);
  private readonly hub = inject(SignalRClientService);

  private get presenceApiUrl(): string {
    return `${getRuntimeConfig().apiBaseUrl}/presence`;
  }

  private readonly sessionId = `web-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  private readonly browserOnline = signal<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  private readonly apiReachable = signal<boolean>(false);
  private heartbeatHandle: ReturnType<typeof setInterval> | null = null;

  readonly isWidgetOpen = signal<boolean>(false);
  readonly totalUsers = signal<number>(0);
  readonly onlineCount = signal<number>(0);
  readonly onlineUsers = signal<UserProfile[]>([]);

  readonly isConnected = computed<boolean>(
    () => this.browserOnline() && (this.hub.state() === 'connected' || this.apiReachable()),
  );

  readonly onlineUserIds = computed<Set<number>>(
    () => new Set(this.onlineUsers().map((u) => u.userId)),
  );

  readonly connectionLabel = computed<string>(() => {
    if (!this.browserOnline()) return 'Offline · No internet';
    if (this.hub.state() === 'connected') return 'Live · Real-time connected';
    if (this.apiReachable()) return 'Connected · Polling';
    return 'Disconnected · Server unreachable';
  });

  private readonly handleOnline = () => {
    this.browserOnline.set(true);
    this.hub.connect(this.auth.getAccessToken());
    this.fetchOnlineSnapshot();
    this.sendHeartbeat();
  };

  private readonly handleOffline = () => {
    this.browserOnline.set(false);
    this.apiReachable.set(false);
    this.hub.disconnect();
  };

  private readonly handleVisibility = () => {
    if (document.visibilityState === 'visible' && this.browserOnline()) {
      this.fetchOnlineSnapshot();
      this.sendHeartbeat();
    }
  };

  constructor() {
    this.hub.on('PresenceUpdated', (payload: unknown) => {
      const snapshot = payload as OnlineUsersResponse;
      if (snapshot && Array.isArray(snapshot.users)) {
        this.applySnapshot(snapshot);
      }
    });

    this.hub.on('StatsUpdated', (payload: unknown) => {
      const stats = payload as PresenceStatsResponse;
      if (stats && typeof stats.totalUsers === 'number') {
        this.totalUsers.set(stats.totalUsers);
        this.onlineCount.set(stats.onlineCount);
        this.apiReachable.set(true);
      }
    });

    this.hub.on('ProfileUpdated', (payload: unknown) => {
      const updated = payload as UserProfile;
      if (!updated || typeof updated.userId !== 'number') return;
      this.onlineUsers.update((list) =>
        list.map((u) => (u.userId === updated.userId ? { ...u, ...updated, isOnline: true } : u)),
      );
    });

    effect(() => {
      const token = this.auth.accessToken();
      if (this.browserOnline()) {
        this.hub.connect(token);
        this.fetchOnlineSnapshot();
        if (token) {
          this.sendHeartbeat();
        }
      }
    });

    if (typeof window !== 'undefined') {
      window.addEventListener('online', this.handleOnline);
      window.addEventListener('offline', this.handleOffline);
      document.addEventListener('visibilitychange', this.handleVisibility);

      this.heartbeatHandle = setInterval(() => {
        if (!this.browserOnline()) return;
        if (this.auth.getAccessToken()) {
          this.sendHeartbeat();
        } else {
          this.fetchStatsOnly();
        }
      }, HEARTBEAT_INTERVAL_MS);
    }
  }

  ngOnDestroy(): void {
    if (this.heartbeatHandle) clearInterval(this.heartbeatHandle);
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', this.handleOnline);
      window.removeEventListener('offline', this.handleOffline);
      document.removeEventListener('visibilitychange', this.handleVisibility);
    }
  }

  toggleWidget(): void {
    const next = !this.isWidgetOpen();
    this.isWidgetOpen.set(next);
    if (next) {
      this.fetchOnlineSnapshot();
    }
  }

  closeWidget(): void {
    this.isWidgetOpen.set(false);
  }

  isUserOnline(userId: number): boolean {
    return this.onlineUserIds().has(userId);
  }

  fetchOnlineSnapshot(): void {
    this.http
      .get<OnlineUsersResponse>(`${this.presenceApiUrl}/online`)
      .pipe(
        catchError(() => {
          this.apiReachable.set(false);
          return of(null);
        }),
      )
      .subscribe((snapshot) => {
        if (snapshot) {
          this.applySnapshot(snapshot);
        }
      });
  }

  fetchStatsOnly(): void {
    this.http
      .get<PresenceStatsResponse>(`${this.presenceApiUrl}/stats`)
      .pipe(
        catchError(() => {
          this.apiReachable.set(false);
          return of(null);
        }),
      )
      .subscribe((stats) => {
        if (stats) {
          this.totalUsers.set(stats.totalUsers);
          this.onlineCount.set(stats.onlineCount);
          this.apiReachable.set(true);
        }
      });
  }

  sendHeartbeat(): void {
    if (!this.auth.getAccessToken()) return;
    this.http
      .post<PresenceStatsResponse>(`${this.presenceApiUrl}/heartbeat`, {
        sessionId: this.sessionId,
      })
      .pipe(
        catchError(() => {
          this.apiReachable.set(false);
          return of(null);
        }),
      )
      .subscribe((stats) => {
        if (stats) {
          this.totalUsers.set(stats.totalUsers);
          this.onlineCount.set(stats.onlineCount);
          this.apiReachable.set(true);
        }
      });
  }

  private applySnapshot(snapshot: OnlineUsersResponse): void {
    this.apiReachable.set(true);
    this.totalUsers.set(snapshot.totalUsers);
    this.onlineCount.set(snapshot.onlineCount);
    this.onlineUsers.set(snapshot.users);
    for (const user of snapshot.users) {
      this.profileService.upsertProfile(user);
    }
  }
}
