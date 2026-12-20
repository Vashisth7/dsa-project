import { Component, OnChanges, SimpleChanges, computed, input, signal } from '@angular/core';

export interface LearningStep {
  title: string;
  detail: string;
}

@Component({
  selector: 'dsa-learning-walkthrough',
  standalone: true,
  template: `
    <section class="learning-walkthrough" [attr.aria-label]="title()">
      <header class="walkthrough-heading">
        <div>
          <p class="walkthrough-label">{{ label() }}</p>
          <h5>{{ title() }}</h5>
        </div>
        <span class="walkthrough-count">STEP {{ stepNumber() }} / {{ steps().length }}</span>
      </header>

      <p class="walkthrough-intro">{{ intro() }}</p>

      <nav class="step-navigation" aria-label="Choose an explanation step">
        @for (step of steps(); track $index) {
          <button
            type="button"
            class="step-navigation-item"
            [class.active]="activeStepIndex() === $index"
            [attr.aria-current]="activeStepIndex() === $index ? 'step' : null"
            [attr.aria-label]="'Show step ' + ($index + 1) + ': ' + step.title"
            (click)="selectStep($index)"
          >
            <span>{{ $index + 1 }}</span>
            <span>{{ step.title }}</span>
          </button>
        }
      </nav>

      <article class="active-step" aria-live="polite" aria-atomic="true">
        <p class="active-step-label">STEP {{ stepNumber() }}</p>
        <h6>{{ activeStep().title }}</h6>
        <p>{{ activeStep().detail }}</p>
      </article>

      <div
        class="step-progress"
        role="progressbar"
        [attr.aria-label]="title() + ' progress'"
        [attr.aria-valuenow]="stepNumber()"
        aria-valuemin="1"
        [attr.aria-valuemax]="steps().length"
      >
        <span [style.width.%]="progressPercent()"></span>
      </div>

      <footer class="walkthrough-controls">
        <button type="button" (click)="previous()" [disabled]="activeStepIndex() === 0">
          ← Previous
        </button>
        <button
          type="button"
          (click)="next()"
          [disabled]="activeStepIndex() === steps().length - 1"
        >
          Next step →
        </button>
      </footer>
    </section>
  `,
  styles: `
    :host {
      display: block;
      margin: 14px 0;
    }

    .learning-walkthrough {
      display: grid;
      gap: 14px;
      padding: 18px;
      border: 1px solid var(--border, #34343e);
      border-radius: 12px;
      background: color-mix(in srgb, var(--surface, #19191f) 88%, transparent);
      color: var(--text-primary, #ededed);
    }

    .walkthrough-heading,
    .walkthrough-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .walkthrough-label,
    .active-step-label {
      margin: 0 0 5px;
      color: var(--accent, #8b88ff);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .walkthrough-heading h5,
    .active-step h6 {
      margin: 0;
      color: var(--text-primary, #ededed);
      font-size: 15px;
      font-weight: 650;
      line-height: 1.45;
    }

    .walkthrough-count {
      flex: 0 0 auto;
      color: var(--text-muted, #9999a5);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10px;
    }

    .walkthrough-intro,
    .active-step > p:last-child {
      margin: 0;
      color: var(--text-muted, #b2b2bd);
      font-size: 13px;
      line-height: 1.65;
    }

    .step-navigation {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 8px;
    }

    .step-navigation-item {
      display: flex;
      min-width: 0;
      min-height: 42px;
      align-items: center;
      gap: 9px;
      padding: 7px 9px;
      border: 1px solid var(--border, #34343e);
      border-radius: 8px;
      background: var(--bg, #101014);
      color: var(--text-muted, #b2b2bd);
      font: inherit;
      font-size: 11px;
      line-height: 1.4;
      text-align: left;
      cursor: pointer;
    }

    .step-navigation-item > span:first-child {
      display: grid;
      width: 23px;
      height: 23px;
      flex: 0 0 23px;
      place-items: center;
      border: 1px solid var(--border, #34343e);
      border-radius: 50%;
      color: var(--text-muted, #9999a5);
      font-size: 10px;
      font-weight: 700;
    }

    .step-navigation-item.active {
      border-color: var(--accent, #7779f5);
      background: color-mix(in srgb, var(--accent, #7779f5) 12%, var(--surface, #19191f));
      color: var(--text-primary, #ededed);
    }

    .step-navigation-item.active > span:first-child {
      border-color: var(--accent, #7779f5);
      background: var(--accent, #7779f5);
      color: #fff;
    }

    .step-navigation-item:focus-visible,
    .walkthrough-controls button:focus-visible {
      outline: 2px solid var(--accent, #7779f5);
      outline-offset: 2px;
    }

    .active-step {
      display: grid;
      gap: 7px;
      min-height: 112px;
      align-content: center;
      padding: 15px;
      border: 1px solid var(--border, #34343e);
      border-radius: 9px;
      background: var(--bg, #101014);
    }

    .active-step-label {
      margin-bottom: 0;
    }

    .active-step h6 {
      font-size: 14px;
    }

    .step-progress {
      height: 4px;
      overflow: hidden;
      border-radius: 4px;
      background: var(--border, #34343e);
    }

    .step-progress span {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--accent, #7779f5);
      transition: width 180ms ease;
    }

    .walkthrough-controls button {
      min-height: 34px;
      padding: 0 11px;
      border: 1px solid var(--border, #34343e);
      border-radius: 7px;
      background: var(--surface, #19191f);
      color: var(--text-primary, #ededed);
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }

    .walkthrough-controls button:hover:not(:disabled) {
      border-color: var(--accent, #7779f5);
    }

    .walkthrough-controls button:disabled {
      cursor: not-allowed;
      opacity: 0.45;
    }

    @media (max-width: 520px) {
      .learning-walkthrough {
        padding: 14px;
      }

      .step-navigation {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .step-progress span {
        transition: none;
      }
    }
  `,
})
export class LearningWalkthroughComponent implements OnChanges {
  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly intro = input.required<string>();
  readonly steps = input.required<readonly LearningStep[]>();

  protected readonly activeStepIndex = signal(0);
  protected readonly activeStep = computed(() => {
    const step = this.steps()[this.activeStepIndex()];
    if (!step) {
      throw new Error('A learning walkthrough must contain at least one step.');
    }
    return step;
  });
  protected readonly stepNumber = computed(() => this.activeStepIndex() + 1);
  protected readonly progressPercent = computed(
    () => (this.stepNumber() / this.steps().length) * 100,
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['steps']) {
      this.activeStepIndex.set(0);
    }
  }

  protected selectStep(index: number): void {
    if (index >= 0 && index < this.steps().length) {
      this.activeStepIndex.set(index);
    }
  }

  protected previous(): void {
    this.selectStep(this.activeStepIndex() - 1);
  }

  protected next(): void {
    this.selectStep(this.activeStepIndex() + 1);
  }
}
