import {
  Component,
  ElementRef,
  HostListener,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export type VideoPlaybackState = 'idle' | 'playing' | 'paused' | 'ended';

@Component({
  selector: 'youtube-video-player',
  standalone: true,
  template: `
    <div
      class="video-frame"
      [class.is-playing]="playbackState() === 'playing'"
      [class.is-paused]="playbackState() === 'paused'"
      [attr.aria-busy]="isActivated() && isLoading()"
    >
      @if (!isActivated()) {
        <button
          type="button"
          class="video-poster"
          (click)="activatePlayer()"
          [attr.aria-label]="'Play video: ' + title()"
        >
          @if (thumbnailUrl()) {
            <img
              [src]="thumbnailUrl()"
              [alt]="title()"
              loading="eager"
            />
          } @else {
            <span class="poster-playlist-bg" aria-hidden="true"></span>
          }
          <span class="poster-scrim" aria-hidden="true"></span>
          <span class="poster-play-btn" aria-hidden="true">
            <svg viewBox="0 0 68 48" width="68" height="48">
              <path
                d="M66.52 7.74a8 8 0 0 0-5.63-5.66C55.92.75 34 .75 34 .75s-21.92 0-26.89 1.33A8 8 0 0 0 1.48 7.74C.15 12.71.15 24 .15 24s0 11.29 1.33 16.26a8 8 0 0 0 5.63 5.66C12.08 47.25 34 47.25 34 47.25s21.92 0 26.89-1.33a8 8 0 0 0 5.63-5.66C67.85 35.29 67.85 24 67.85 24s0-11.29-1.33-16.26Z"
                fill="#ff0033"
              />
              <path d="M27 34V14l18 10-18 10Z" fill="#fff" />
            </svg>
          </span>
          <span class="poster-title">{{ title() }}</span>
        </button>
      } @else {
        @if (showIframe() && playbackState() !== 'ended') {
          <iframe
            #playerIframe
            [src]="embedUrl()"
            [title]="title()"
            width="560"
            height="315"
            loading="eager"
            referrerpolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-presentation"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            (load)="onIframeLoad()"
            (error)="onIframeError()"
          ></iframe>
        }

        @if (playbackState() === 'paused' && !isLoading() && !hasError()) {
          <div class="paused-title-bar" aria-live="polite">
            <span class="paused-pill">PAUSED</span>
            <span class="paused-title-text">{{ title() }}</span>
          </div>
        }

        @if (playbackState() === 'ended' && !isLoading() && !hasError()) {
          <div class="video-status video-ended" role="region" aria-label="Video completed">
            <span class="ended-kicker">VIDEO COMPLETE</span>
            <strong>{{ title() }}</strong>
            <span>Continue learning right here in the course.</span>
            <div class="video-error-actions">
              <button type="button" (click)="replay()">↺ Replay video</button>
              @if (hasNext()) {
                <button type="button" class="primary-ended-btn" (click)="nextRequested.emit()">
                  {{ nextLabel() }}
                </button>
              }
            </div>
          </div>
        }

        @if (isLoading()) {
          <div class="video-status video-loading" role="status" aria-live="polite">
            <span class="loading-spinner" aria-hidden="true"></span>
            <strong>Loading video...</strong>
            <span>A slow connection can take a little longer.</span>
          </div>
        }

        @if (hasError()) {
          <div class="video-status video-error" role="alert">
            <strong>This video is taking longer than expected.</strong>
            <span>Check your connection and try loading it again right here.</span>
            <div class="video-error-actions">
              <button type="button" (click)="retry()">Try again</button>
            </div>
          </div>
        }
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
    }

    .video-frame {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: #080808;
    }

    .video-poster {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      background: #080808;
      cursor: pointer;
      overflow: hidden;
    }

    .video-poster img {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      transition: transform 0.28s ease;
    }

    .poster-playlist-bg {
      position: absolute;
      inset: 0;
      display: block;
      background:
        radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.35), transparent 55%),
        radial-gradient(circle at 80% 75%, rgba(34, 211, 238, 0.25), transparent 55%),
        linear-gradient(135deg, #0b1020 0%, #111827 50%, #090d16 100%);
    }

    .video-poster:hover img,
    .video-poster:focus-visible img {
      transform: scale(1.03);
    }

    .poster-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to top,
        rgba(8, 10, 16, 0.78) 0%,
        rgba(0, 0, 0, 0.18) 45%,
        rgba(0, 0, 0, 0.22) 100%
      );
      pointer-events: none;
    }

    .poster-play-btn {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      pointer-events: none;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .poster-play-btn svg {
      width: clamp(52px, 14%, 72px);
      height: auto;
      filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.45));
    }

    .poster-title {
      position: absolute;
      left: 16px;
      right: 16px;
      bottom: 14px;
      color: #f8fafc;
      font-size: 13px;
      font-weight: 600;
      text-align: left;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      pointer-events: none;
    }

    .video-poster:hover .poster-play-btn,
    .video-poster:focus-visible .poster-play-btn {
      transform: scale(1.08);
    }

    iframe {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      max-width: none;
      border: 0;
    }

    .paused-title-bar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 4;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      background: linear-gradient(to bottom, rgba(8, 12, 20, 0.88), rgba(8, 12, 20, 0));
      color: #f8fafc;
      pointer-events: none;
      animation: fade-slide-in 180ms ease;
    }

    .paused-pill {
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(59, 130, 246, 0.88);
      color: #ffffff;
      font-size: 10px;
      font-weight: 750;
      letter-spacing: 0.08em;
      flex-shrink: 0;
    }

    .paused-title-text {
      font-size: 13px;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .video-status {
      position: absolute;
      inset: 0;
      z-index: 5;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 24px;
      background: #111318;
      color: #f5f5f5;
      text-align: center;
    }

    .video-ended {
      background: radial-gradient(circle at top, rgba(37, 99, 235, 0.24), #0c1018 72%);
    }

    .ended-kicker {
      font-size: 10px;
      font-weight: 750;
      letter-spacing: 0.14em;
      color: #93c5fd;
    }

    .video-status span {
      color: #b6bbc5;
      font-size: 13px;
      line-height: 1.5;
    }

    .loading-spinner {
      width: 36px;
      height: 36px;
      border: 3px solid #ffffff3b;
      border-top-color: #b9b4ff;
      border-radius: 50%;
      animation: spin 850ms linear infinite;
    }

    .video-error-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 4px;
    }

    .video-error-actions button {
      display: inline-flex;
      min-height: 38px;
      align-items: center;
      justify-content: center;
      padding: 0 16px;
      border: 1px solid #ffffff42;
      border-radius: 10px;
      background: transparent;
      color: #fff;
      font: inherit;
      font-size: 13px;
      font-weight: 650;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease;
    }

    .video-error-actions button:hover {
      background: #ffffff14;
    }

    .video-error-actions .primary-ended-btn {
      border-color: #2563eb;
      background: #2563eb;
      color: #fff;
    }

    .video-error-actions .primary-ended-btn:hover {
      background: #1d4ed8;
      border-color: #1d4ed8;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes fade-slide-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .loading-spinner {
        animation-duration: 2s;
      }

      .video-poster img,
      .poster-play-btn,
      .paused-title-bar {
        transition: none;
        animation: none;
      }
    }
  `,
})
export class YoutubeVideoPlayerComponent implements OnChanges, OnDestroy {
  readonly videoId = input<string>('');
  readonly playlistId = input<string>('');
  readonly title = input.required<string>();
  readonly hasNext = input<boolean>(false);
  readonly nextLabel = input<string>('Next video →');

  readonly playbackStateChange = output<VideoPlaybackState>();
  readonly nextRequested = output<void>();

  protected readonly isActivated = signal(false);
  protected readonly isLoading = signal(false);
  protected readonly hasError = signal(false);
  protected readonly showIframe = signal(true);
  protected readonly playbackState = signal<VideoPlaybackState>('idle');

  private readonly playerIframe = viewChild<ElementRef<HTMLIFrameElement>>('playerIframe');
  private readonly sanitizer = inject(DomSanitizer);
  private loadTimeout: ReturnType<typeof setTimeout> | null = null;
  private subscribeRetryTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly thumbnailUrl = computed(() =>
    this.videoId() ? `https://i.ytimg.com/vi/${this.videoId()}/hqdefault.jpg` : '',
  );
  protected readonly embedUrl = computed<SafeResourceUrl>(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : '';
    const listId = this.playlistId().trim();
    const vid = this.videoId().trim();
    const base =
      !vid && listId
        ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(listId)}&`
        : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `${base}autoplay=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1${origin}`,
    );
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['videoId'] || changes['playlistId']) {
      this.clearLoadTimeout();
      this.isActivated.set(false);
      this.isLoading.set(false);
      this.hasError.set(false);
      this.showIframe.set(true);
      this.setPlaybackState('idle');
    }
  }

  ngOnDestroy(): void {
    this.clearLoadTimeout();
  }

  @HostListener('window:message', ['$event'])
  protected onWindowMessage(event: MessageEvent): void {
    const iframe = this.playerIframe()?.nativeElement;
    if (!iframe || event.source !== iframe.contentWindow) return;

    if (
      event.origin !== 'https://www.youtube-nocookie.com' &&
      event.origin !== 'https://www.youtube.com'
    ) {
      return;
    }

    let payload: unknown = event.data;
    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload);
      } catch {
        return;
      }
    }

    if (!payload || typeof payload !== 'object') return;
    const msg = payload as { event?: string; info?: unknown };

    let stateCode: number | undefined;
    if (msg.event === 'onStateChange' && typeof msg.info === 'number') {
      stateCode = msg.info;
    } else if (
      msg.event === 'infoDelivery' &&
      msg.info &&
      typeof msg.info === 'object' &&
      'playerState' in msg.info &&
      typeof (msg.info as { playerState?: unknown }).playerState === 'number'
    ) {
      stateCode = (msg.info as { playerState: number }).playerState;
    }

    if (stateCode === 1) {
      this.setPlaybackState('playing');
    } else if (stateCode === 2) {
      this.setPlaybackState('paused');
    } else if (stateCode === 0) {
      this.setPlaybackState('ended');
    }
  }

  protected activatePlayer(): void {
    this.isActivated.set(true);
    this.showIframe.set(true);
    this.startLoading();
  }

  protected onIframeLoad(): void {
    this.clearLoadTimeout();
    this.isLoading.set(false);
    this.hasError.set(false);
    this.subscribeToPlayerEvents();
  }

  protected onIframeError(): void {
    this.clearLoadTimeout();
    this.isLoading.set(false);
    this.hasError.set(true);
  }

  protected retry(): void {
    this.reloadIframe();
  }

  protected replay(): void {
    this.setPlaybackState('playing');
    this.reloadIframe();
  }

  private reloadIframe(): void {
    this.startLoading();
    this.showIframe.set(false);
    queueMicrotask(() => this.showIframe.set(true));
  }

  private subscribeToPlayerEvents(): void {
    this.sendListeningMessage();
    if (this.subscribeRetryTimeout !== null) {
      clearTimeout(this.subscribeRetryTimeout);
    }
    this.subscribeRetryTimeout = setTimeout(() => {
      this.sendListeningMessage();
      this.subscribeRetryTimeout = null;
    }, 350);
  }

  private sendListeningMessage(): void {
    const win = this.playerIframe()?.nativeElement?.contentWindow;
    if (!win) return;
    const message = JSON.stringify({ event: 'listening', id: 1, channel: 'widget' });
    try {
      win.postMessage(message, 'https://www.youtube-nocookie.com');
    } catch {
      // Ignore cross-origin postMessage errors
    }
  }

  private setPlaybackState(state: VideoPlaybackState): void {
    if (this.playbackState() === state) return;
    this.playbackState.set(state);
    this.playbackStateChange.emit(state);
  }

  private startLoading(): void {
    this.clearLoadTimeout();
    this.isLoading.set(true);
    this.hasError.set(false);
    this.loadTimeout = setTimeout(() => {
      this.isLoading.set(false);
      this.hasError.set(true);
      this.loadTimeout = null;
    }, 20000);
  }

  private clearLoadTimeout(): void {
    if (this.loadTimeout !== null) {
      clearTimeout(this.loadTimeout);
      this.loadTimeout = null;
    }
    if (this.subscribeRetryTimeout !== null) {
      clearTimeout(this.subscribeRetryTimeout);
      this.subscribeRetryTimeout = null;
    }
  }
}
