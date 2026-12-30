import { CommonModule } from '@angular/common';
import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ChatService } from '../../services/chat.service';
import { getInitials, UserProfile } from '../../models/community.models';
import { PresenceService } from '../../services/presence.service';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-presence-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="presence-root" [class.open]="presence.isWidgetOpen()">
      @if (presence.isWidgetOpen()) {
        <section
          class="presence-panel"
          role="dialog"
          aria-label="Online users panel"
        >
          <header class="panel-header">
            <div class="panel-title-group">
              <span
                class="status-dot"
                [class.connected]="presence.isConnected()"
                [class.disconnected]="!presence.isConnected()"
                aria-hidden="true"
              ></span>
              <div>
                <strong>Community</strong>
                <span class="panel-subtitle">{{ presence.connectionLabel() }}</span>
              </div>
            </div>
            <button
              type="button"
              class="icon-btn"
              (click)="presence.closeWidget()"
              aria-label="Close online users panel"
            >
              ✕
            </button>
          </header>

          <div class="panel-stats">
            <div class="stat-box">
              <strong>{{ formattedTotal() }}</strong>
              <span>Registered</span>
            </div>
            <div class="stat-box">
              <strong class="online-num">{{ presence.onlineCount() }}</strong>
              <span>Online now</span>
            </div>
          </div>

          <div class="panel-actions">
            <button type="button" class="quick-btn primary" (click)="openMessages()">
              <span>Messages</span>
              @if (chat.totalBadgeCount() > 0) {
                <span class="mini-badge">{{ chat.totalBadgeCount() }}</span>
              }
            </button>
            @if (auth.isLoggedIn()) {
              <button type="button" class="quick-btn" (click)="openMyProfile()">
                My Profile
              </button>
            } @else {
              <button type="button" class="quick-btn" (click)="goToLogin()">
                Sign in
              </button>
            }
          </div>

          <div class="search-wrap">
            <input
              type="search"
              [value]="filterTerm()"
              (input)="updateFilter($event)"
              placeholder="Filter online learners…"
              aria-label="Filter online users"
            />
          </div>

          <div class="online-list" role="list" aria-label="Users online right now">
            @for (user of filteredOnlineUsers(); track user.userId) {
              <div class="online-row" role="listitem">
                <button
                  type="button"
                  class="user-hit"
                  (click)="viewProfile(user)"
                  [attr.aria-label]="'View profile of ' + user.displayName"
                >
                  <span
                    class="avatar"
                    [style.background]="user.avatarUrl ? 'transparent' : user.avatarColor"
                  >
                    @if (user.avatarUrl) {
                      <img [src]="user.avatarUrl" [alt]="user.displayName" />
                    } @else {
                      {{ initials(user.displayName) }}
                    }
                    <span class="avatar-dot" aria-hidden="true"></span>
                  </span>
                  <span class="user-meta">
                    <span class="user-name">
                      {{ user.displayName }}
                      @if (user.userId === profileService.currentUserId()) {
                        <em class="you-tag">You</em>
                      }
                    </span>
                    <span class="user-sub">
                      <span class="inline-status">Online</span>
                      @if (user.skills.length > 0) {
                        <span> · {{ user.skills.slice(0, 2).join(', ') }}</span>
                      }
                    </span>
                  </span>
                </button>
                @if (user.userId !== profileService.currentUserId()) {
                  <button
                    type="button"
                    class="row-msg-btn"
                    (click)="startAction(user)"
                    [title]="actionLabel(user)"
                    [attr.aria-label]="actionLabel(user) + ' ' + user.displayName"
                  >
                    {{ actionIcon(user) }}
                  </button>
                }
              </div>
            } @empty {
              <div class="empty-online">
                @if (!presence.isConnected()) {
                  <span>Server unreachable. Real-time presence will resume when connected.</span>
                } @else {
                  <span>No other authenticated users are online right now.</span>
                }
              </div>
            }
          </div>
        </section>
      }

      <button
        type="button"
        class="presence-pill"
        [class.disconnected]="!presence.isConnected()"
        (click)="presence.toggleWidget()"
        [attr.aria-expanded]="presence.isWidgetOpen()"
        [attr.aria-label]="formattedTotal() + ' users, ' + presence.onlineCount() + ' online. Click to view online users.'"
      >
        <span
          class="status-dot"
          [class.connected]="presence.isConnected()"
          [class.disconnected]="!presence.isConnected()"
          aria-hidden="true"
        ></span>
        <span class="pill-total">{{ formattedTotal() }} users</span>
        <span class="pill-sep" aria-hidden="true">·</span>
        <span class="pill-online">{{ presence.onlineCount() }} online</span>
        <span class="pill-compact-count">{{ presence.onlineCount() }}</span>
        @if (chat.totalBadgeCount() > 0) {
          <span class="pill-badge" [attr.aria-label]="chat.totalBadgeCount() + ' notifications'">
            {{ chat.totalBadgeCount() > 9 ? '9+' : chat.totalBadgeCount() }}
          </span>
        }
      </button>
    </div>
  `,
  styleUrl: './presence-widget.component.css',
})
export class PresenceWidgetComponent {
  readonly presence = inject(PresenceService);
  readonly profileService = inject(ProfileService);
  readonly chat = inject(ChatService);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly filterTerm = signal('');

  readonly formattedTotal = computed(() =>
    new Intl.NumberFormat('en-US').format(this.presence.totalUsers()),
  );

  readonly filteredOnlineUsers = computed(() => {
    const q = this.filterTerm().trim().toLowerCase();
    const list = this.presence.onlineUsers();
    if (!q) return list;
    return list.filter(
      (u) =>
        u.displayName.toLowerCase().includes(q) ||
        u.skills.some((s) => s.toLowerCase().includes(q)),
    );
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.presence.isWidgetOpen()) {
      this.presence.closeWidget();
    }
  }

  initials(name: string): string {
    return getInitials(name);
  }

  updateFilter(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.filterTerm.set(input.value);
  }

  viewProfile(user: UserProfile): void {
    this.profileService.openProfile(user.userId, false);
  }

  openMyProfile(): void {
    this.presence.closeWidget();
    this.profileService.openMyProfile(false);
  }

  openMessages(): void {
    this.presence.closeWidget();
    if (!this.auth.isLoggedIn()) {
      this.profileService.showToast('Sign in to access chat and requests.');
      this.router.navigate(['/login']);
      return;
    }
    this.chat.openChat(this.chat.pendingRequestCount() > 0 ? 'requests' : 'chats');
  }

  goToLogin(): void {
    this.presence.closeWidget();
    this.router.navigate(['/login']);
  }

  actionLabel(user: UserProfile): string {
    const rel = this.chat.getRelationship(user.userId);
    if (rel.status === 'conversation') return 'Open chat with';
    if (rel.status === 'outgoing-pending') return 'Request pending for';
    if (rel.status === 'incoming-pending') return 'Review request from';
    return 'Send chat request to';
  }

  actionIcon(user: UserProfile): string {
    const rel = this.chat.getRelationship(user.userId);
    if (rel.status === 'conversation') return '💬';
    if (rel.status === 'outgoing-pending') return '⏳';
    if (rel.status === 'incoming-pending') return '📩';
    return '+';
  }

  startAction(user: UserProfile): void {
    if (!this.auth.isLoggedIn()) {
      this.profileService.openProfile(user.userId, false);
      return;
    }
    const rel = this.chat.getRelationship(user.userId);
    if (rel.status === 'conversation' || rel.status === 'incoming-pending') {
      this.presence.closeWidget();
      this.chat.openConversationWith(user.userId);
      return;
    }
    this.profileService.openProfile(user.userId, false);
  }
}
