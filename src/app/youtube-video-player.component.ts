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
    <div class="video-frame" [attr.aria-busy]="isLoading()">
      @for (attempt of iframeAttempts(); track attempt) {
        <iframe
          [src]="embedUrl()"
          [title]="title()"
          loading="eager"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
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
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
    }

    .video-frame {
      position: relative;
      width: 100%;
      height: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: #080808;
    }

    iframe {
      display: block;
      width: 100%;
      height: 100%;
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
    }
  `,
})
export class YoutubeVideoPlayerComponent implements OnChanges, OnDestroy {
  readonly videoId = input.required<string>();
  readonly title = input.required<string>();

  protected readonly isLoading = signal(true);
  protected readonly hasError = signal(false);
  private readonly retryVersion = signal(0);
  protected readonly iframeAttempts = computed(() => [this.retryVersion()]);
  private readonly sanitizer = inject(DomSanitizer);
  private loadTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly embedUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${this.videoId()}`,
    ),
  );
  protected readonly watchUrl = computed(
    () => `https://www.youtube.com/watch?v=${this.videoId()}`,
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['videoId']) {
      this.startLoading();
    }
  }

  ngOnDestroy(): void {
    this.clearLoadTimeout();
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
