import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { DSA_VIDEO_PATTERNS, PATTERN_VIDEOS } from '../../../data/pattern-videos-data';
import { PatternVideoPlaylistComponent } from './pattern-video-playlist.component';

describe('PatternVideoPlaylistComponent', () => {
  beforeEach(async () => {
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
    });
    await TestBed.configureTestingModule({
      imports: [PatternVideoPlaylistComponent],
    }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('provides at least 3 videos with valid YouTube IDs for every required DSA pattern', () => {
    const requiredPatterns = [
      'Hash Map',
      'Two Pointers',
      'Sliding Window',
      'Monotonic Stack',
      'Fast & Slow Pointers',
      'Binary Search',
      'BFS/DFS',
      'Dynamic Programming',
    ];
    expect(DSA_VIDEO_PATTERNS).toEqual(requiredPatterns);

    const uniqueIds = new Set(PATTERN_VIDEOS.map((v) => v.youtubeId));
    expect(uniqueIds.size).toBe(PATTERN_VIDEOS.length);

    for (const pattern of requiredPatterns) {
      const items = PATTERN_VIDEOS.filter((v) => v.pattern === pattern);
      expect(items.length).toBeGreaterThanOrEqual(3);
      for (const item of items) {
        expect(item.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
        expect(item.title.length).toBeGreaterThan(0);
        expect(item.duration.length).toBeGreaterThan(0);
      }
    }
  });

  it('renders multiple video cards and filters by pattern', () => {
    const fixture = TestBed.createComponent(PatternVideoPlaylistComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('.pv-card')).toHaveLength(PATTERN_VIDEOS.length);

    const dpPill = Array.from(element.querySelectorAll<HTMLButtonElement>('.pv-pattern-pill')).find(
      (btn) => btn.textContent?.includes('Dynamic Programming'),
    );
    dpPill?.click();
    fixture.detectChanges();
    expect(element.querySelectorAll('.pv-card')).toHaveLength(3);
    expect(element.querySelector('.pv-now-playing h3')?.textContent).toContain('Climbing Stairs');
  });

  it('loads the clicked video card into the player and tracks watched state', () => {
    const fixture = TestBed.createComponent(PatternVideoPlaylistComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const cards = element.querySelectorAll<HTMLElement>('.pv-card');
    cards[2].click();
    fixture.detectChanges();
    expect(element.querySelector('.pv-now-playing h3')?.textContent).toContain(
      PATTERN_VIDEOS[2].title,
    );

    element.querySelector<HTMLButtonElement>('.pv-action-btn.primary')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.pv-progress-top strong')?.textContent).toContain('1');
  });
});
