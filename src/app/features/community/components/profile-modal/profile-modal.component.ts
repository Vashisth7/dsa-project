import { CommonModule } from '@angular/common';
import { Component, computed, effect, HostListener, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ChatService } from '../../services/chat.service';
import {
  AVAILABLE_TRACKS,
  AVATAR_GRADIENTS,
  formatRelativeTime,
  getInitials,
  REPORT_REASONS,
  ReportReason,
  SkillTrack,
} from '../../models/community.models';
import { PresenceService } from '../../services/presence.service';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-profile-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (profileService.isProfileModalOpen()) {
      <div
        class="modal-backdrop"
        (click)="onBackdropClick($event)"
        role="presentation"
      >
        <section
          class="profile-modal"
          role="dialog"
          aria-modal="true"
          aria-label="User profile"
        >
          <button
            type="button"
            class="close-btn"
            (click)="close()"
            aria-label="Close profile"
          >
            ✕
          </button>

          @if (profileService.selectedProfile(); as profile) {
            @if (isEditing()) {
              <!-- EDIT OWN PROFILE -->
              <div class="modal-header-edit">
                <h3>Edit Profile</h3>
                <p>Customize how you appear in chat and the online learners list.</p>
              </div>

              <form class="edit-form" (ngSubmit)="saveProfile()">
                <div class="avatar-preview-row">
                  <span
                    class="avatar-lg"
                    [style.background]="editAvatarUrl ? 'transparent' : editAvatarColor"
                  >
                    @if (editAvatarUrl) {
                      <img [src]="editAvatarUrl" alt="Avatar preview" />
                    } @else {
                      {{ initials(editDisplayName || profile.displayName) }}
                    }
                  </span>
                  <div class="avatar-picker">
                    <span class="field-label">Avatar color</span>
                    <div class="swatch-row">
                      @for (grad of gradients; track grad) {
                        <button
                          type="button"
                          class="color-swatch"
                          [style.background]="grad"
                          [class.selected]="editAvatarColor === grad"
                          (click)="editAvatarColor = grad"
                          aria-label="Select avatar gradient"
                        ></button>
                      }
                    </div>
                  </div>
                </div>

                <label class="field">
                  <span>Avatar image URL (optional)</span>
                  <input
                    type="url"
                    [(ngModel)]="editAvatarUrl"
                    name="avatarUrl"
                    placeholder="https://example.com/avatar.png"
                  />
                </label>

                <label class="field">
                  <span>Username (unique)</span>
                  <input
                    type="text"
                    [(ngModel)]="editDisplayName"
                    name="displayName"
                    minlength="3"
                    maxlength="30"
                    required
                    placeholder="Your unique username"
                  />
                </label>

                <label class="field">
                  <span>Bio <small>({{ editBio.length }}/260)</small></span>
                  <textarea
                    [(ngModel)]="editBio"
                    name="bio"
                    rows="3"
                    maxlength="260"
                    placeholder="What are you preparing for? Share your goals."
                  ></textarea>
                </label>

                <div class="field">
                  <span>Skills &amp; tracks</span>
                  <div class="track-grid">
                    @for (track of availableTracks; track track) {
                      <button
                        type="button"
                        class="track-chip"
                        [class.selected]="editSkills().includes(track)"
                        (click)="toggleSkill(track)"
                      >
                        {{ track }}
                      </button>
                    }
                  </div>
                </div>

                <div class="edit-actions">
                  <button type="button" class="btn-outline" (click)="cancelEdit()">Cancel</button>
                  <button type="submit" class="btn-solid">Save profile</button>
                </div>
              </form>
            } @else {
              <!-- VIEW PROFILE -->
              <div class="profile-hero">
                <span
                  class="avatar-lg"
                  [style.background]="profile.avatarUrl ? 'transparent' : profile.avatarColor"
                >
                  @if (profile.avatarUrl) {
                    <img [src]="profile.avatarUrl" [alt]="profile.displayName" />
                  } @else {
                    {{ initials(profile.displayName) }}
                  }
                  <span
                    class="presence-ring-dot"
                    [class.online]="isOnline(profile.userId)"
                    aria-hidden="true"
                  ></span>
                </span>
                <div class="hero-copy">
                  <div class="name-line">
                    <h3>{{ profile.displayName }}</h3>
                  </div>
                  <p class="status-line">
                    <span [class.online-text]="isOnline(profile.userId)">
                      {{ isOnline(profile.userId) ? 'Online now' : 'Last seen ' + relativeTime(profile.lastSeenAt) }}
                    </span>
                    <span> · Joined {{ joinedDate(profile.joinedAt) }}</span>
                  </p>
                  @if (isSelf(profile.userId) && profile.email) {
                    <p class="email-line">
                      {{ profile.email }} · via {{ profile.authProvider | titlecase }}
                    </p>
                  }
                </div>
              </div>

              <!-- REAL PROGRESS STATS -->
              <div class="profile-stats-grid" aria-label="Preparation progress stats">
                <div class="pstat">
                  <strong>{{ profile.progress.completedCount }}/{{ profile.progress.totalStudyItems }}</strong>
                  <span>Done</span>
                </div>
                <div class="pstat">
                  <strong>{{ profile.progress.savedCount }}</strong>
                  <span>Saved</span>
                </div>
                <div class="pstat">
                  <strong>{{ profile.progress.playlistPercent }}%</strong>
                  <span>Playlist</span>
                </div>
              </div>

              <div class="profile-section">
                <h4>About</h4>
                <p class="bio-text">{{ profile.bio || 'No bio added yet.' }}</p>
              </div>

              <div class="profile-section">
                <h4>Skills &amp; Tracks</h4>
                <div class="skill-tags">
                  @for (skill of profile.skills; track skill) {
                    <span class="skill-tag">{{ skill }}</span>
                  } @empty {
                    <span class="muted">No tracks selected yet.</span>
                  }
                </div>
              </div>

              @if (isSelf(profile.userId)) {
                <div class="profile-actions">
                  <button type="button" class="btn-solid" (click)="startEdit()">Edit profile</button>
                  <button type="button" class="btn-outline" (click)="openMyMessages()">
                    Messages
                    @if (chat.totalBadgeCount() > 0) {
                      ({{ chat.totalBadgeCount() }})
                    }
                  </button>
                  <button type="button" class="btn-danger-ghost" (click)="logout()">Sign out</button>
                </div>
              } @else if (!auth.isLoggedIn()) {
                <div class="signin-prompt">
                  <p>Sign in to send a chat request or connect with {{ profile.displayName }}.</p>
                  <button type="button" class="btn-solid" (click)="goToLogin()">Sign in</button>
                </div>
              } @else {
                @if (showRequestBox()) {
                  <div class="inline-panel">
                    <label class="field">
                      <span>Optional intro message</span>
                      <textarea
                        [(ngModel)]="requestMessage"
                        rows="2"
                        maxlength="220"
                        [placeholder]="'Hi ' + profile.displayName + ', want to practice together?'"
                      ></textarea>
                    </label>
                    <div class="inline-actions">
                      <button type="button" class="btn-outline" (click)="showRequestBox.set(false)">
                        Cancel
                      </button>
                      <button type="button" class="btn-solid" (click)="sendRequest(profile.userId)">
                        Send request
                      </button>
                    </div>
                  </div>
                } @else if (showReportBox()) {
                  <div class="inline-panel">
                    <label class="field">
                      <span>Reason</span>
                      <select [(ngModel)]="reportReason" name="reportReason">
                        @for (reason of reportReasons; track reason) {
                          <option [value]="reason">{{ reason }}</option>
                        }
                      </select>
                    </label>
                    <label class="field">
                      <span>Details (optional)</span>
                      <textarea
                        [(ngModel)]="reportDetails"
                        rows="2"
                        maxlength="400"
                        placeholder="Describe the issue…"
                      ></textarea>
                    </label>
                    <div class="inline-actions">
                      <button type="button" class="btn-outline" (click)="showReportBox.set(false)">
                        Cancel
                      </button>
                      <button type="button" class="btn-danger" (click)="submitReport(profile.userId)">
                        Submit report
                      </button>
                    </div>
                  </div>
                } @else {
                  <div class="profile-actions">
                    @switch (relationship().status) {
                      @case ('conversation') {
                        <button type="button" class="btn-solid" (click)="openChat(profile.userId)">
                          Open 1:1 Chat
                        </button>
                      }
                      @case ('incoming-pending') {
                        <button type="button" class="btn-solid" (click)="acceptIncoming()">
                          Accept Request
                        </button>
                        <button type="button" class="btn-outline" (click)="declineIncoming()">
                          Decline
                        </button>
                      }
                      @case ('outgoing-pending') {
                        <button type="button" class="btn-outline" disabled>Request Pending</button>
                      }
                      @case ('blocked') {
                        <button type="button" class="btn-outline" (click)="chat.unblockUser(profile.userId)">
                          Unblock user
                        </button>
                      }
                      @default {
                        <button type="button" class="btn-solid" (click)="showRequestBox.set(true)">
                          Send Chat Request
                        </button>
                      }
                    }

                    @if (!chat.isBlocked(profile.userId)) {
                      <button type="button" class="btn-outline" (click)="chat.blockUser(profile.userId)">
                        Block
                      </button>
                    }
                    <button type="button" class="btn-danger-ghost" (click)="showReportBox.set(true)">
                      Report
                    </button>
                  </div>
                }
              }
            }
          } @else {
            <div class="loading-profile">
              <p>{{ profileService.isLoadingSelectedProfile() ? 'Loading profile…' : 'Profile could not be loaded.' }}</p>
            </div>
          }
        </section>
      </div>
    }
  `,
  styleUrl: './profile-modal.component.css',
})
export class ProfileModalComponent {
  readonly profileService = inject(ProfileService);
  readonly presence = inject(PresenceService);
  readonly chat = inject(ChatService);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly availableTracks = AVAILABLE_TRACKS;
  readonly gradients = AVATAR_GRADIENTS;
  readonly reportReasons = REPORT_REASONS;

  readonly isEditing = signal(false);
  readonly editSkills = signal<SkillTrack[]>([]);
  editDisplayName = '';
  editBio = '';
  editAvatarColor = AVATAR_GRADIENTS[0];
  editAvatarUrl = '';

  readonly showRequestBox = signal(false);
  requestMessage = '';

  readonly showReportBox = signal(false);
  reportReason: ReportReason = 'Spam';
  reportDetails = '';

  readonly relationship = computed(() => {
    const profile = this.profileService.selectedProfile();
    if (!profile) return { status: 'self' as const };
    return this.chat.getRelationship(profile.userId);
  });

  constructor() {
    effect(() => {
      const profile = this.profileService.selectedProfile();
      const editRequested = this.profileService.isEditModeRequested();
      if (profile) {
        this.showRequestBox.set(false);
        this.showReportBox.set(false);
        this.requestMessage = '';
        this.reportDetails = '';
        if (editRequested && profile.userId === this.profileService.currentUserId()) {
          this.populateForm(profile);
          this.isEditing.set(true);
        } else {
          this.isEditing.set(false);
        }
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.profileService.isProfileModalOpen()) {
      this.close();
    }
  }

  initials(name: string): string {
    return getInitials(name);
  }

  isSelf(userId: number): boolean {
    return userId === this.profileService.currentUserId();
  }

  isOnline(userId: number): boolean {
    return this.presence.isUserOnline(userId);
  }

  relativeTime(iso: string): string {
    return formatRelativeTime(iso);
  }

  joinedDate(iso: string): string {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'recently';
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  close(): void {
    this.isEditing.set(false);
    this.profileService.closeProfile();
  }

  startEdit(): void {
    const profile = this.profileService.selectedProfile();
    if (!profile) return;
    this.populateForm(profile);
    this.isEditing.set(true);
  }

  cancelEdit(): void {
    this.isEditing.set(false);
  }

  toggleSkill(track: SkillTrack): void {
    this.editSkills.update((list) =>
      list.includes(track) ? list.filter((s) => s !== track) : [...list, track],
    );
  }

  saveProfile(): void {
    this.profileService
      .updateCurrentProfile({
        displayName: this.editDisplayName,
        bio: this.editBio,
        skills: this.editSkills(),
        avatarColor: this.editAvatarColor,
        avatarUrl: this.editAvatarUrl,
      })
      .subscribe((saved) => {
        if (saved) {
          this.isEditing.set(false);
        }
      });
  }

  sendRequest(toUserId: number): void {
    this.chat.sendChatRequest(toUserId, this.requestMessage).subscribe((req) => {
      if (req) {
        this.showRequestBox.set(false);
        this.requestMessage = '';
      }
    });
  }

  openChat(userId: number): void {
    this.close();
    this.chat.openConversationWith(userId);
  }

  openMyMessages(): void {
    this.close();
    this.chat.openChat('chats');
  }

  acceptIncoming(): void {
    const rel = this.relationship();
    if (rel.status === 'incoming-pending') {
      this.chat.acceptRequest(rel.request.id);
      this.close();
    }
  }

  declineIncoming(): void {
    const rel = this.relationship();
    if (rel.status === 'incoming-pending') {
      this.chat.declineRequest(rel.request.id);
    }
  }

  submitReport(targetUserId: number): void {
    this.chat.reportUser(targetUserId, this.reportReason, this.reportDetails);
    this.showReportBox.set(false);
    this.reportDetails = '';
  }

  logout(): void {
    this.auth.logout();
    this.close();
    this.profileService.showToast('Signed out.');
  }

  goToLogin(): void {
    this.close();
    this.router.navigate(['/login']);
  }

  private populateForm(profile: {
    displayName: string;
    bio: string;
    skills: SkillTrack[];
    avatarColor: string;
    avatarUrl?: string | null;
  }): void {
    this.editDisplayName = profile.displayName;
    this.editBio = profile.bio;
    this.editSkills.set([...profile.skills]);
    this.editAvatarColor = profile.avatarColor;
    this.editAvatarUrl = profile.avatarUrl ?? '';
  }
}
