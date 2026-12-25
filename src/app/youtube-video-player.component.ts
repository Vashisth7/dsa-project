import {
  Component,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'youtube-video-player',
  standalone: true,
  template: `
    <div class="video-frame" [attr.aria-busy]="isActivated() && isLoading()">
      @if (!isActivated()) {
        <button
          type="button"
          class="video-poster"
          (click)="activatePlayer()"
          [attr.aria-label]="'Play video: ' + title()"
        >
          <img
            [src]="thumbnailUrl()"
            [alt]="title()"
            loading="eager"
          />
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
        </button>
      } @else {
        @for (attempt of iframeAttempts(); track attempt) {
          <iframe
            [src]="embedUrl()"
            [title]="title()"
            width="560"
            height="315"
            loading="eager"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            (load)="onIframeLoad()"
            (error)="onIframeError()"
          ></iframe>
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
            <span>Check your connection, or open the video directly on YouTube.</span>
            <div class="video-error-actions">
              <button type="button" (click)="retry()">Try again</button>
              <a [href]="watchUrl()" target="_blank" rel="noopener noreferrer">Open on YouTube</a>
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

    .video-poster:hover img,
    .video-poster:focus-visible img {
      transform: scale(1.03);
    }

    .poster-scrim {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at center, rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0.36));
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

    .video-status {
      position: absolute;
      inset: 0;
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

    .video-error-actions button,
    .video-error-actions a {
      display: inline-flex;
      min-height: 38px;
      align-items: center;
      justify-content: center;
      padding: 0 14px;
      border: 1px solid #ffffff42;
      border-radius: 8px;
      background: transparent;
      color: #fff;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
    }

    .video-error-actions button:hover,
    .video-error-actions a:hover {
      background: #ffffff14;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .loading-spinner {
        animation-duration: 2s;
      }

      .video-poster img,
      .poster-play-btn {
        transition: none;
      }
    }
  `,
})
export class YoutubeVideoPlayerComponent implements OnChanges, OnDestroy {
  readonly videoId = input.required<string>();
  readonly title = input.required<string>();

  protected readonly isActivated = signal(false);
  protected readonly isLoading = signal(false);
  protected readonly hasError = signal(false);
  private readonly retryVersion = signal(0);
  protected readonly iframeAttempts = computed(() => [this.retryVersion()]);
  private readonly sanitizer = inject(DomSanitizer);
  private loadTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly thumbnailUrl = computed(
    () => `https://i.ytimg.com/vi/${this.videoId()}/hqdefault.jpg`,
  );
  protected readonly embedUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${this.videoId()}?autoplay=1&playsinline=1&rel=0`,
    ),
  );
  protected readonly watchUrl = computed(
    () => `https://www.youtube.com/watch?v=${this.videoId()}`,
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['videoId']) {
      this.clearLoadTimeout();
      this.isActivated.set(false);
      this.isLoading.set(false);
      this.hasError.set(false);
    }
  }

  ngOnDestroy(): void {
    this.clearLoadTimeout();
  }

  protected activatePlayer(): void {
    this.isActivated.set(true);
    this.startLoading();
  }

  protected onIframeLoad(): void {
    this.clearLoadTimeout();
    this.isLoading.set(false);
    this.hasError.set(false);
  }

  protected onIframeError(): void {
    this.clearLoadTimeout();
    this.isLoading.set(false);
    this.hasError.set(true);
  }

  protected retry(): void {
    this.startLoading();
    this.retryVersion.update((version) => version + 1);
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
  }
}
