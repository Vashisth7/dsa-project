import { Component, computed, signal } from '@angular/core';
import {
  DSA_VIDEO_PATTERNS,
  DsaPatternVideo,
  DsaVideoPattern,
  PATTERN_VIDEOS,
} from '../../../data/pattern-videos-data';
import {
  YoutubeVideoPlayerComponent,
  VideoPlaybackState,
} from '../../../shared/components/youtube-video-player/youtube-video-player.component';

@Component({
  selector: 'dsa-pattern-video-playlist',
  standalone: true,
  imports: [YoutubeVideoPlayerComponent],
  templateUrl: './pattern-video-playlist.component.html',
  styleUrl: './pattern-video-playlist.component.css',
})
export class PatternVideoPlaylistComponent {
  protected readonly patterns = DSA_VIDEO_PATTERNS;
  protected readonly allVideos = PATTERN_VIDEOS;

  protected readonly selectedPattern = signal<'All' | DsaVideoPattern>('All');
  protected readonly selectedDifficulty = signal<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  protected readonly searchQuery = signal('');
  protected readonly activeVideo = signal<DsaPatternVideo>(PATTERN_VIDEOS[0]);
  protected readonly watchedIds = signal<Set<string>>(this.loadWatched());
  protected readonly isVideoPlaying = signal(false);

  protected readonly filteredVideos = computed<DsaPatternVideo[]>(() => {
    const pattern = this.selectedPattern();
    const diff = this.selectedDifficulty();
    const query = this.searchQuery().trim().toLowerCase();

    return this.allVideos.filter((video) => {
      if (pattern !== 'All' && video.pattern !== pattern) return false;
      if (diff !== 'All' && video.difficulty !== diff) return false;
      if (
        query &&
        !video.title.toLowerCase().includes(query) &&
        !video.pattern.toLowerCase().includes(query) &&
        !(video.channel?.toLowerCase().includes(query) ?? false)
      ) {
        return false;
      }
      return true;
    });
  });

  protected readonly watchedCount = computed(() =>
    this.allVideos.filter((v) => this.watchedIds().has(v.youtubeId)).length,
  );

  protected readonly watchedPercent = computed(() =>
    this.allVideos.length ? Math.round((this.watchedCount() / this.allVideos.length) * 100) : 0,
  );

  protected countForPattern(pattern: DsaVideoPattern): number {
    return this.allVideos.filter((v) => v.pattern === pattern).length;
  }

  protected selectPattern(pattern: 'All' | DsaVideoPattern): void {
    this.selectedPattern.set(pattern);
    const list = this.filteredVideos();
    if (list.length > 0 && !list.some((v) => v.youtubeId === this.activeVideo().youtubeId)) {
      this.activeVideo.set(list[0]);
    }
  }

  protected setDifficulty(diff: 'All' | 'Easy' | 'Medium' | 'Hard'): void {
    this.selectedDifficulty.set(diff);
    const list = this.filteredVideos();
    if (list.length > 0 && !list.some((v) => v.youtubeId === this.activeVideo().youtubeId)) {
      this.activeVideo.set(list[0]);
    }
  }

  protected updateSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected playVideo(video: DsaPatternVideo): void {
    this.isVideoPlaying.set(false);
    this.activeVideo.set(video);
  }

  protected onPlaybackStateChange(state: VideoPlaybackState): void {
    this.isVideoPlaying.set(state === 'playing');
  }

  protected thumbnailUrl(youtubeId: string): string {
    return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  }

  protected isWatched(youtubeId: string): boolean {
    return this.watchedIds().has(youtubeId);
  }

  protected toggleWatched(youtubeId: string, event?: Event): void {
    event?.stopPropagation();
    this.watchedIds.update((current) => {
      const next = new Set(current);
      if (next.has(youtubeId)) next.delete(youtubeId);
      else next.add(youtubeId);
      try {
        localStorage.setItem('pattern-prep-watched-videos', JSON.stringify([...next]));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }

  protected playNext(): void {
    const list = this.filteredVideos();
    if (!list.length) return;
    const idx = list.findIndex((v) => v.youtubeId === this.activeVideo().youtubeId);
    const next = list[(idx + 1) % list.length];
    this.isVideoPlaying.set(false);
    this.activeVideo.set(next);
  }

  protected clearFilters(): void {
    this.selectedPattern.set('All');
    this.selectedDifficulty.set('All');
    this.searchQuery.set('');
  }

  private loadWatched(): Set<string> {
    try {
      const raw = localStorage.getItem('pattern-prep-watched-videos');
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []);
    } catch {
      return new Set<string>();
    }
  }
}
