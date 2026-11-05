import { Component, output } from '@angular/core';

@Component({
  selector: 'dsa-hero',
  standalone: true,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly practiceRequested = output<void>();
}
