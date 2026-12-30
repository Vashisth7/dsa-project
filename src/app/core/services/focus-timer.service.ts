import { computed, Injectable, OnDestroy, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FocusTimerService implements OnDestroy {
  readonly isOpen = signal(false);
  readonly secondsLeft = signal(25 * 60);
  readonly running = signal(false);
  readonly presetMinutes = signal(25);

  readonly formatted = computed(() => {
    const total = this.secondsLeft();
    const mins = Math.floor(total / 60).toString().padStart(2, '0');
    const secs = (total % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  });

  private handle: ReturnType<typeof setInterval> | null = null;

  togglePanel(): void {
    this.isOpen.update((open) => !open);
  }

  setPreset(minutes: number): void {
    this.stop();
    this.presetMinutes.set(minutes);
    this.secondsLeft.set(minutes * 60);
    this.running.set(false);
  }

  toggleRunning(onComplete?: () => void): void {
    if (this.running()) {
      this.stop();
      this.running.set(false);
      return;
    }

    this.running.set(true);
    this.handle = setInterval(() => {
      this.secondsLeft.update((sec) => {
        if (sec <= 1) {
          this.stop();
          this.running.set(false);
          onComplete?.();
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
  }

  ngOnDestroy(): void {
    this.stop();
  }

  private stop(): void {
    if (this.handle !== null) {
      clearInterval(this.handle);
      this.handle = null;
    }
  }
}
