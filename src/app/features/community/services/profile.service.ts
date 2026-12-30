import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { getRuntimeConfig } from '../../../core/config/runtime.config';
import { SkillTrack, UserProfile, UserProgressStats } from '../models/community.models';
import { SignalRClientService } from '../../../core/services/signalr-client.service';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly hub = inject(SignalRClientService);

  private get userApiUrl(): string {
    return `${getRuntimeConfig().apiBaseUrl}/User`;
  }

  private readonly profilesByIdState = signal<Map<number, UserProfile>>(new Map());
  readonly currentProfile = signal<UserProfile | null>(null);
  readonly currentUserId = computed<number | null>(
    () => this.currentProfile()?.userId ?? this.authService.currentUser()?.userId ?? null,
  );

  // Global profile modal state (open from anywhere by clicking name/avatar)
  readonly selectedProfileId = signal<number | null>(null);
  readonly isProfileModalOpen = computed(() => this.selectedProfileId() !== null);
  readonly isEditModeRequested = signal(false);
  readonly isLoadingSelectedProfile = signal(false);
  readonly selectedProfile = computed<UserProfile | null>(() => {
    const id = this.selectedProfileId();
    if (id === null) return null;
    if (id === this.currentProfile()?.userId) return this.currentProfile();
    return this.profilesByIdState().get(id) ?? null;
  });

  readonly toastMessage = signal<string | null>(null);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private lastSyncedProgressKey = '';

  constructor() {
    effect(() => {
      const token = this.authService.accessToken();
      if (token) {
        this.loadMyProfile();
      } else {
        this.currentProfile.set(null);
      }
    });

    this.hub.on('ProfileUpdated', (payload: unknown) => {
      const profile = payload as UserProfile;
      if (profile && typeof profile.userId === 'number') {
        this.upsertProfile(profile);
        if (profile.userId === this.currentProfile()?.userId) {
          this.currentProfile.update((prev) => (prev ? { ...prev, ...profile } : profile));
        }
      }
    });
  }

  getProfileById(userId: number | null | undefined): UserProfile | undefined {
    if (typeof userId !== 'number') return undefined;
    if (userId === this.currentProfile()?.userId) return this.currentProfile() ?? undefined;
    return this.profilesByIdState().get(userId);
  }

  upsertProfile(profile: UserProfile): void {
    this.profilesByIdState.update((map) => {
      const next = new Map(map);
      next.set(profile.userId, profile);
      return next;
    });
  }

  loadMyProfile(): void {
    if (!this.authService.getAccessToken()) return;
    this.http
      .get<UserProfile>(`${this.userApiUrl}/me`)
      .pipe(catchError(() => of(null)))
      .subscribe((profile) => {
        if (profile) {
          this.currentProfile.set(profile);
          this.upsertProfile(profile);
        }
      });
  }

  fetchProfile(userId: number): Observable<UserProfile | null> {
    this.isLoadingSelectedProfile.set(true);
    return this.http.get<UserProfile>(`${this.userApiUrl}/${userId}`).pipe(
      tap((profile) => {
        if (profile) {
          this.upsertProfile(profile);
          if (profile.userId === this.currentUserId()) {
            this.currentProfile.set(profile);
          }
        }
        this.isLoadingSelectedProfile.set(false);
      }),
      catchError(() => {
        this.isLoadingSelectedProfile.set(false);
        return of(null);
      }),
    );
  }

  openProfile(userId: number, editMode = false): void {
    this.isEditModeRequested.set(editMode && userId === this.currentUserId());
    this.selectedProfileId.set(userId);
    this.fetchProfile(userId).subscribe();
  }

  openMyProfile(editMode = false): void {
    const id = this.currentUserId();
    if (id !== null) {
      this.openProfile(id, editMode);
    }
  }

  closeProfile(): void {
    this.selectedProfileId.set(null);
    this.isEditModeRequested.set(false);
  }

  updateCurrentProfile(patch: {
    displayName: string;
    bio: string;
    skills: SkillTrack[];
    avatarColor: string;
    avatarUrl?: string;
  }): Observable<UserProfile | null> {
    const currentId = this.currentUserId();
    if (currentId === null) {
      return of(null);
    }

    return this.http
      .put<UserProfile>(`${this.userApiUrl}/${currentId}`, {
        displayName: patch.displayName.trim(),
        bio: patch.bio.trim().slice(0, 260),
        skills: patch.skills,
        avatarColor: patch.avatarColor,
        avatarUrl: patch.avatarUrl?.trim() || null,
      })
      .pipe(
        tap((updated) => {
          if (updated) {
            this.currentProfile.set(updated);
            this.upsertProfile(updated);
            const authUser = this.authService.currentUser();
            if (authUser) {
              this.authService.setCurrentUser({
                ...authUser,
                fullName: updated.displayName,
                avatarUrl: updated.avatarUrl ?? null,
              });
            }
            this.showToast('Profile saved.');
          }
        }),
        catchError((err) => {
          this.showToast(err?.error?.message || 'Could not save profile. Please try again.');
          return of(null);
        }),
      );
  }

  /** Syncs the authenticated user's real site progress stats to the backend DB. */
  syncMyProgress(stats: UserProgressStats): void {
    if (!this.authService.getAccessToken()) return;
    const key = `${stats.completedCount}:${stats.totalStudyItems}:${stats.savedCount}:${stats.playlistPercent}`;
    if (key === this.lastSyncedProgressKey) return;
    this.lastSyncedProgressKey = key;

    this.http
      .put<UserProgressStats>(`${this.userApiUrl}/me/progress`, stats)
      .pipe(catchError(() => of(null)))
      .subscribe((saved) => {
        if (saved) {
          this.currentProfile.update((prev) => (prev ? { ...prev, progress: saved } : prev));
        }
      });
  }

  showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2800);
  }
}
