import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { VideoPlaybackState, YoutubeVideoPlayerComponent } from './youtube-video-player.component';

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
    expect(element.querySelector('iframe')?.getAttribute('src')).toContain('rel=0');
    expect(element.querySelector('iframe')?.getAttribute('src')).toContain('enablejsapi=1');
  });

  it('shows retry option without external YouTube link when loading takes too long', async () => {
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
    expect(element.querySelector('.video-error-actions a')).toBeNull();

    element.querySelector<HTMLButtonElement>('.video-error-actions button')?.click();
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();
    expect(element.querySelector('.video-loading')).not.toBeNull();
    expect(element.querySelector('[role="alert"]')).toBeNull();
  });

  it('emits playback states on YouTube postMessage play, pause, and end events', () => {
    const fixture = TestBed.createComponent(YoutubeVideoPlayerComponent);
    fixture.componentRef.setInput('videoId', 'video-id');
    fixture.componentRef.setInput('title', 'Course video');
    fixture.componentRef.setInput('hasNext', true);
    fixture.detectChanges();

    const states: VideoPlaybackState[] = [];
    fixture.componentInstance.playbackStateChange.subscribe((state) => states.push(state));

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.video-poster')?.click();
    fixture.detectChanges();

    const iframe = element.querySelector<HTMLIFrameElement>('iframe')!;
    iframe.dispatchEvent(new Event('load'));
    fixture.detectChanges();

    window.dispatchEvent(
      new MessageEvent('message', {
        origin: 'https://www.youtube-nocookie.com',
        source: iframe.contentWindow,
        data: JSON.stringify({ event: 'onStateChange', info: 1 }),
      }),
    );
    fixture.detectChanges();
    expect(element.querySelector('.paused-title-bar')).toBeNull();

    window.dispatchEvent(
      new MessageEvent('message', {
        origin: 'https://www.youtube-nocookie.com',
        source: iframe.contentWindow,
        data: JSON.stringify({ event: 'onStateChange', info: 2 }),
      }),
    );
    fixture.detectChanges();
    expect(element.querySelector('.paused-title-bar')?.textContent).toContain('Course video');

    window.dispatchEvent(
      new MessageEvent('message', {
        origin: 'https://www.youtube-nocookie.com',
        source: iframe.contentWindow,
        data: JSON.stringify({ event: 'onStateChange', info: 0 }),
      }),
    );
    fixture.detectChanges();
    expect(element.querySelector('.video-ended')?.textContent).toContain('VIDEO COMPLETE');
    expect(states).toEqual(['playing', 'paused', 'ended']);
  });
});
