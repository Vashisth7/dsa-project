import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Topic } from './dsa-data';

@Component({
  selector: 'dsa-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  @Input({ required: true }) topics: Topic[] = [];
  @Input({ required: true }) activeTopicId = '';
  @Input() completedCount = 0;
  @Input() totalProblemCount = 0;
  @Output() topicSelected = new EventEmitter<string>();
  @Output() sectionSelected = new EventEmitter<string>();
  @Output() cheatSheetRequested = new EventEmitter<void>();
  @Output() themeToggleRequested = new EventEmitter<void>();
}
