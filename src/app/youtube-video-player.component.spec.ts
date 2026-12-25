import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { YoutubeVideoPlayerComponent } from './youtube-video-player.component';

describe('YoutubeVideoPlayerComponent', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows a full-bleed thumbnail poster until clicked, then loads the player', () => {
    const fixture = TestBed.createComponent(YoutubeVideoPlayerComponent);
    fixture.componentRef.setInput('videoId', 'video-id');
    fixture.componentRef.setInput('title', 'Course video');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const poster = element.querySelector<HTMLButtonElement>('.video-poster');
    expect(poster).not.toBeNull();
    expect(element.querySelector('iframe')).toBeNull();

    poster?.click();
    fixture.detectChanges();

    expect(element.querySelector('.video-loading')?.textContent).toContain('Loading video');
    expect(element.querySelector('[aria-busy="true"]')).not.toBeNull();

    element.querySelector('iframe')?.dispatchEvent(new Event('load'));
    fixture.detectChanges();

    expect(element.querySelector('.video-loading')).toBeNull();
    expect(element.querySelector('[aria-busy="false"]')).not.toBeNull();
  });

  it('shows retry and direct-link options when loading takes too long', () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(YoutubeVideoPlayerComponent);
    fixture.componentRef.setInput('videoId', 'video-id');
    fixture.componentRef.setInput('title', 'Course video');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.video-poster')?.click();
    fixture.detectChanges();

    vi.advanceTimersByTime(20000);
    fixture.detectChanges();

    expect(element.querySelector('[role="alert"]')?.textContent).toContain(
      'taking longer than expected',
    );
    expect(element.querySelector<HTMLAnchorElement>('.video-error-actions a')?.href).toBe(
      'https://www.youtube.com/watch?v=video-id',
    );

    element.querySelector<HTMLButtonElement>('.video-error-actions button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.video-loading')).not.toBeNull();
    expect(element.querySelector('[role="alert"]')).toBeNull();
  });
});
