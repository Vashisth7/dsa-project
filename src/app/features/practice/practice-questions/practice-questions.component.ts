import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { PRACTICE_TOPICS, TOTAL_PRACTICE_QUESTIONS } from '../../../data/practice-questions';
import { PracticeDifficulty, PracticeLanguage, PracticeQuestion, PracticeTopicGroup } from '../../../data/practice-questions/types';
import { getTopicConcept, TopicConcept } from '../../../data/topic-concepts';
import { getConceptPreset } from '../../../data/concept-cues';
import { ConceptPreset } from '../../../core/services/cue-engine';
import { NarrationLang, VoiceNarratorService } from '../../../core/services/voice-narrator.service';
import { QuestionExplainerComponent } from '../question-explainer/question-explainer.component';
import { TopicConceptVisualComponent } from '../topic-concept-visual/topic-concept-visual.component';
import { ConceptVisualizerComponent } from '../concept-visualizer/concept-visualizer.component';

const SOLVED_STORAGE_KEY = 'pattern-prep-practice-solved';

@Component({
  selector: 'dsa-practice-questions',
  standalone: true,
  imports: [QuestionExplainerComponent, TopicConceptVisualComponent, ConceptVisualizerComponent],
  templateUrl: './practice-questions.component.html',
  styleUrl: './practice-questions.component.css',
})
export class PracticeQuestionsComponent {
  readonly defaultLanguage = input<PracticeLanguage>('cpp');

  protected readonly topics: PracticeTopicGroup[] = PRACTICE_TOPICS;
  protected readonly totalQuestions = TOTAL_PRACTICE_QUESTIONS;
  protected readonly narrator = inject(VoiceNarratorService);
  protected readonly speakingTopicId = signal<string | null>(null);

  protected readonly searchQuery = signal('');
  protected readonly difficultyFilter = signal<'All' | PracticeDifficulty>('All');
  protected readonly selectedTopicId = signal<'all' | string>('all');
  protected readonly openTopicIds = signal<Set<string>>(new Set([PRACTICE_TOPICS[0]?.id ?? '']));
  protected readonly openSolutionIds = signal<Set<string>>(new Set());
  protected readonly hiddenTopicConceptIds = signal<Set<string>>(new Set());
  protected readonly questionLangs = signal<Record<string, PracticeLanguage>>({});
  protected readonly globalLang = signal<PracticeLanguage>('cpp');
  protected readonly solvedIds = signal<Set<string>>(this.loadSolved());
  protected readonly copiedId = signal<string | null>(null);

  protected readonly languages: ReadonlyArray<{ id: PracticeLanguage; label: string; short: string }> = [
    { id: 'cpp', label: 'C++', short: 'C++' },
    { id: 'java', label: 'Java', short: 'Java' },
    { id: 'python', label: 'Python', short: 'Python' },
  ];

  protected readonly difficulties: ReadonlyArray<'All' | PracticeDifficulty> = [
    'All',
    'Easy',
    'Medium',
    'Hard',
  ];

  constructor() {
    effect(() => {
      const lang = this.defaultLanguage();
      this.globalLang.set(lang);
      this.questionLangs.set({});
    });
  }

  protected readonly filteredTopics = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const diff = this.difficultyFilter();
    const topicId = this.selectedTopicId();

    return this.topics
      .filter((topic) => topicId === 'all' || topic.id === topicId)
      .map((topic) => {
        const questions = topic.questions.filter((q) => {
          if (diff !== 'All' && q.difficulty !== diff) return false;
          if (!query) return true;
          return (
            q.title.toLowerCase().includes(query) ||
            q.explanation.toLowerCase().includes(query) ||
            topic.title.toLowerCase().includes(query)
          );
        });
        return { ...topic, questions };
      })
      .filter((topic) => topic.questions.length > 0);
  });

  protected readonly matchingCount = computed(() =>
    this.filteredTopics().reduce((sum, t) => sum + t.questions.length, 0),
  );

  protected readonly solvedCount = computed(() => {
    const solved = this.solvedIds();
    let count = 0;
    for (const topic of this.topics) {
      for (const q of topic.questions) {
        if (solved.has(q.id)) count++;
      }
    }
    return count;
  });

  protected readonly solvedPercent = computed(() =>
    this.totalQuestions ? Math.round((this.solvedCount() / this.totalQuestions) * 100) : 0,
  );

  protected isTopicOpen(topicId: string): boolean {
    if (this.searchQuery().trim().length > 0 || this.selectedTopicId() !== 'all') {
      return true;
    }
    return this.openTopicIds().has(topicId);
  }

  protected toggleTopic(topicId: string): void {
    this.openTopicIds.update((current) => {
      const next = new Set(current);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  }

  protected selectTopicPill(topicId: 'all' | string): void {
    this.selectedTopicId.set(topicId);
    if (topicId !== 'all') {
      this.openTopicIds.update((current) => {
        const next = new Set(current);
        next.add(topicId);
        return next;
      });
    }
  }

  protected expandAllTopics(): void {
    this.openTopicIds.set(new Set(this.topics.map((t) => t.id)));
  }

  protected collapseAllTopics(): void {
    this.openTopicIds.set(new Set());
  }

  protected isSolutionOpen(questionId: string): boolean {
    return this.openSolutionIds().has(questionId);
  }

  protected toggleSolution(questionId: string): void {
    this.openSolutionIds.update((current) => {
      const next = new Set(current);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  }

  protected setGlobalLanguage(lang: PracticeLanguage): void {
    this.globalLang.set(lang);
    this.questionLangs.set({});
  }

  protected activeLangFor(questionId: string): PracticeLanguage {
    return this.questionLangs()[questionId] ?? this.globalLang();
  }

  protected setLangFor(questionId: string, lang: PracticeLanguage): void {
    this.questionLangs.update((current) => ({ ...current, [questionId]: lang }));
  }

  protected codeFor(question: PracticeQuestion): string {
    const lang = this.activeLangFor(question.id);
    return question.solutions[lang];
  }

  protected langLabel(lang: PracticeLanguage): string {
    return lang === 'cpp' ? 'C++' : lang === 'java' ? 'Java' : 'Python';
  }

  protected isSolved(questionId: string): boolean {
    return this.solvedIds().has(questionId);
  }

  protected toggleSolved(questionId: string, event?: Event): void {
    event?.stopPropagation();
    this.solvedIds.update((current) => {
      const next = new Set(current);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      try {
        localStorage.setItem(SOLVED_STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }

  protected topicSolvedCount(topic: PracticeTopicGroup): number {
    const solved = this.solvedIds();
    return topic.questions.filter((q) => solved.has(q.id)).length;
  }

  protected conceptFor(topicId: string): TopicConcept {
    return getTopicConcept(topicId);
  }

  protected conceptPresetFor(topicId: string): ConceptPreset | null {
    // Use real SVG data-structure visuals instead of flat 1D cubes for upgraded topics.
    if (
      topicId === 'trees' ||
      topicId === 'stack-queue' ||
      topicId === 'linked-list' ||
      topicId === 'graphs' ||
      topicId === 'heap' ||
      topicId === 'dp'
    ) {
      return null;
    }
    return getConceptPreset(topicId);
  }

  protected isTopicConceptVisible(topicId: string): boolean {
    return !this.hiddenTopicConceptIds().has(topicId);
  }

  protected toggleTopicConcept(topicId: string): void {
    this.hiddenTopicConceptIds.update((current) => {
      const next = new Set(current);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  }

  protected isTopicSpeaking(topicId: string): boolean {
    return this.speakingTopicId() === topicId && this.narrator.isSpeaking();
  }

  protected setTopicVoiceLang(lang: NarrationLang, topic?: PracticeTopicGroup): void {
    this.narrator.setLang(lang);
    if (topic && this.speakingTopicId() === topic.id) {
      this.playTopicVoice(topic);
    }
  }

  protected playTopicVoice(topic: PracticeTopicGroup): void {
    if (this.isTopicSpeaking(topic.id)) {
      this.narrator.stop();
      this.speakingTopicId.set(null);
      return;
    }
    if (!this.narrator.voiceOn()) {
      this.narrator.toggleVoice();
    }
    const concept = this.conceptFor(topic.id);
    this.speakingTopicId.set(topic.id);
    this.narrator.speak(concept.voiceEn, () => {
      if (this.speakingTopicId() === topic.id) {
        this.speakingTopicId.set(null);
      }
    });
  }

  protected updateSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected setDifficulty(diff: 'All' | PracticeDifficulty): void {
    this.difficultyFilter.set(diff);
  }

  protected clearFilters(): void {
    this.searchQuery.set('');
    this.difficultyFilter.set('All');
    this.selectedTopicId.set('all');
  }

  protected async copyCode(question: PracticeQuestion): Promise<void> {
    const code = this.codeFor(question);
    try {
      await navigator.clipboard.writeText(code);
      this.copiedId.set(question.id);
      setTimeout(() => {
        if (this.copiedId() === question.id) {
          this.copiedId.set(null);
        }
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  private loadSolved(): Set<string> {
    try {
      const raw = localStorage.getItem(SOLVED_STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return new Set(
        Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [],
      );
    } catch {
      return new Set<string>();
    }
  }
}
