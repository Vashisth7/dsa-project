import { Component, ElementRef, EventEmitter, Input, Output, computed, signal, viewChild } from '@angular/core';
import { APTITUDE_CATEGORIES, APTITUDE_QUESTIONS, APTITUDE_TOPICS, AptitudeCategory, AptitudeQuestion, AptitudeTopicGuide } from '../../../data/aptitude-data';
import { COMPANIES, CompanyDsaRef, CompanyProfile } from '../../../data/company-prep-data';
import { CS_CONCEPTS, CS_SUBJECTS, CsConcept, CsSubject, QUIZ_QUESTIONS, QuizQuestion } from '../../../data/cs-fundamentals-data';
import { ENTRY_CODING_PROBLEMS, EntryCodingProblem } from '../../../data/entry-coding-data';
import { SQL_QUESTIONS, SqlQuestion } from '../../../data/sql-data';

export type PrepTab = 'companies' | 'aptitude' | 'entry' | 'sql' | 'cs' | 'quiz';

export interface FlashcardItem {
  id: string;
  subject: string;
  front: string;
  back: string;
}

@Component({
  selector: 'dsa-prep-hub',
  standalone: true,
  templateUrl: './prep-hub.component.html',
  styleUrl: './prep-hub.component.css',
})
export class PrepHubComponent {
  @Input() set initialTab(value: PrepTab) {
    if (value) this.activeTab.set(value);
  }
  @Input() set globalSearch(value: string) {
    this.localSearch.set(value ?? '');
  }
  @Input() completedIds: Set<string> = new Set();
  @Input() bookmarkedIds: Set<string> = new Set();

  @Output() toggleCompleteRequested = new EventEmitter<string>();
  @Output() toggleBookmarkRequested = new EventEmitter<string>();
  @Output() copyRequested = new EventEmitter<string>();
  @Output() openDsaProblem = new EventEmitter<{ topicId: string; title: string }>();

  protected readonly companies = COMPANIES;
  protected readonly aptitudeTopics = APTITUDE_TOPICS;
  protected readonly aptitudeQuestions = APTITUDE_QUESTIONS;
  protected readonly aptitudeCategories = APTITUDE_CATEGORIES;
  protected readonly entryProblems = ENTRY_CODING_PROBLEMS;
  protected readonly sqlQuestions = SQL_QUESTIONS;
  protected readonly csSubjects = CS_SUBJECTS;
  protected readonly csConcepts = CS_CONCEPTS;

  protected readonly activeTab = signal<PrepTab>('companies');
  protected readonly selectedCompanyId = signal<string>(COMPANIES[0].id);
  protected readonly companySectionFilter = signal<'all' | 'aptitude' | 'dsa' | 'entry' | 'sql' | 'cs'>('all');
  protected readonly aptitudeCategory = signal<'All' | AptitudeCategory>('All');
  protected readonly aptitudeCompanyFilter = signal<string>('all');
  protected readonly aptitudeAnswers = signal<Record<string, number>>({});
  protected readonly aptitudeSubView = signal<'practice' | 'formulas'>('practice');
  protected readonly entryCategory = signal<string>('All');
  protected readonly sqlCategory = signal<string>('All');
  protected readonly activeCsSubject = signal<CsSubject>('os');
  protected readonly localSearch = signal<string>('');
  protected readonly bookmarkedOnly = signal<boolean>(false);
  protected readonly codeLang = signal<'cpp' | 'java' | 'python'>('cpp');
  protected readonly expandedId = signal<string | null>(null);
  protected readonly openNoteId = signal<string | null>(null);
  protected readonly notes = signal<Record<string, string>>(this.loadNotes());

  // Quiz & Flashcard state
  protected readonly quizMode = signal<'mcq' | 'flashcards'>('mcq');
  protected readonly quizSubject = signal<'all' | CsSubject | 'sql'>('all');
  protected readonly quizIndex = signal<number>(0);
  protected readonly selectedOption = signal<number | null>(null);
  protected readonly quizScore = signal<number>(0);
  protected readonly quizFinished = signal<boolean>(false);
  protected readonly wrongQuizIds = signal<string[]>([]);
  protected readonly retryWrongOnly = signal<boolean>(false);
  protected readonly flashIndex = signal<number>(0);
  protected readonly flashFlipped = signal<boolean>(false);
  protected readonly quizQuestions = QUIZ_QUESTIONS;

  private readonly companySlider = viewChild<ElementRef<HTMLDivElement>>('companySlider');

  protected readonly entryCategories = ['All', 'Strings', 'Arrays', 'Numbers & Logic', 'Sorting & Searching'];
  protected readonly sqlCategories = ['All', 'Queries & Ranking', 'JOINs', 'NULL Handling', 'Procedures & Triggers', 'Core SQL'];

  protected readonly activeCompany = computed<CompanyProfile>(
    () => this.companies.find((c) => c.id === this.selectedCompanyId()) ?? this.companies[0],
  );

  protected readonly companyEntryProblems = computed(() => {
    const cid = this.activeCompany().id;
    const ids = new Set(this.activeCompany().entryIds);
    return this.entryProblems.filter(
      (p) => (ids.has(p.id) || p.companies.includes(cid)) && this.matchesCommonFilters(p.id, p.title + ' ' + p.prompt),
    );
  });

  protected readonly companyDsaRefs = computed(() => {
    const query = this.localSearch().trim().toLowerCase();
    return this.activeCompany().dsaRefs.filter((ref) => {
      if (this.bookmarkedOnly() && !this.bookmarkedIds.has(ref.problemId)) return false;
      if (!query) return true;
      return ref.title.toLowerCase().includes(query) || ref.tag.toLowerCase().includes(query);
    });
  });

  protected readonly companySqlQuestions = computed(() => {
    const cid = this.activeCompany().id;
    const ids = new Set(this.activeCompany().sqlIds);
    return this.sqlQuestions.filter(
      (q) => (ids.has(q.id) || q.companies.includes(cid)) && this.matchesCommonFilters(q.id, q.title + ' ' + q.question),
    );
  });

  protected readonly companyCsConcepts = computed(() => {
    const cid = this.activeCompany().id;
    const ids = new Set(this.activeCompany().csIds);
    return this.csConcepts.filter(
      (c) => (ids.has(c.id) || c.companies.includes(cid)) && this.matchesCommonFilters(c.id, c.title + ' ' + c.summary),
    );
  });

  protected readonly companyAptitudeTopics = computed<AptitudeTopicGuide[]>(() => {
    const cid = this.activeCompany().id;
    return this.aptitudeTopics.filter(
      (t) => t.companies.includes(cid) && this.matchesCommonFilters(t.id, t.title + ' ' + t.summary),
    );
  });

  protected readonly companyAptitudeQuestions = computed<AptitudeQuestion[]>(() => {
    const cid = this.activeCompany().id;
    return this.aptitudeQuestions.filter(
      (q) => q.companies.includes(cid) && this.matchesCommonFilters(q.id, q.question + ' ' + q.solution),
    );
  });

  protected readonly filteredAptitudeTopics = computed<AptitudeTopicGuide[]>(() => {
    const cat = this.aptitudeCategory();
    const cid = this.aptitudeCompanyFilter();
    return this.aptitudeTopics.filter(
      (t) =>
        (cat === 'All' || t.category === cat) &&
        (cid === 'all' || t.companies.includes(cid)) &&
        this.matchesCommonFilters(t.id, t.title + ' ' + t.summary + ' ' + t.formulas.join(' ')),
    );
  });

  protected readonly filteredAptitudeQuestions = computed<AptitudeQuestion[]>(() => {
    const cat = this.aptitudeCategory();
    const cid = this.aptitudeCompanyFilter();
    return this.aptitudeQuestions.filter(
      (q) =>
        (cat === 'All' || q.category === cat) &&
        (cid === 'all' || q.companies.includes(cid)) &&
        this.matchesCommonFilters(q.id, q.question + ' ' + q.solution),
    );
  });

  protected readonly aptitudeScore = computed(() => {
    const answers = this.aptitudeAnswers();
    let attempted = 0;
    let correct = 0;
    for (const q of this.filteredAptitudeQuestions()) {
      if (answers[q.id] !== undefined) {
        attempted++;
        if (answers[q.id] === q.answerIndex) correct++;
      }
    }
    return { attempted, correct, total: this.filteredAptitudeQuestions().length };
  });

  protected readonly aptitudeProgress = computed(() => this.calcProgress(this.aptitudeQuestions.map((q) => q.id)));

  protected readonly companyProgress = computed(() => {
    const allIds = this.companyAllIds(this.activeCompany());
    const done = allIds.filter((id) => this.completedIds.has(id)).length;
    return { done, total: allIds.length, percent: allIds.length ? Math.round((done / allIds.length) * 100) : 0 };
  });

  protected readonly filteredEntryProblems = computed<EntryCodingProblem[]>(() => {
    const cat = this.entryCategory();
    return this.entryProblems.filter(
      (p) => (cat === 'All' || p.category === cat) && this.matchesCommonFilters(p.id, p.title + ' ' + p.prompt + ' ' + p.approach),
    );
  });

  protected readonly filteredSqlQuestions = computed<SqlQuestion[]>(() => {
    const cat = this.sqlCategory();
    return this.sqlQuestions.filter(
      (q) => (cat === 'All' || q.category === cat) && this.matchesCommonFilters(q.id, q.title + ' ' + q.question + ' ' + q.shortAnswer),
    );
  });

  protected readonly filteredCsConcepts = computed<CsConcept[]>(() => {
    const subj = this.activeCsSubject();
    return this.csConcepts.filter(
      (c) => c.subject === subj && this.matchesCommonFilters(c.id, c.title + ' ' + c.summary + ' ' + c.keyPoints.join(' ')),
    );
  });

  protected readonly activeCsSubjectInfo = computed(
    () => this.csSubjects.find((s) => s.id === this.activeCsSubject()) ?? this.csSubjects[0],
  );

  protected readonly csSubjectCounts = computed<Record<CsSubject, number>>(() => {
    const counts: Record<CsSubject, number> = { os: 0, dbms: 0, networks: 0, oop: 0 };
    for (const c of this.csConcepts) counts[c.subject]++;
    return counts;
  });

  protected readonly quizSubjectCounts = computed(() => {
    const counts = { all: QUIZ_QUESTIONS.length, sql: 0, os: 0, dbms: 0, networks: 0, oop: 0 };
    for (const q of QUIZ_QUESTIONS) counts[q.subject]++;
    return counts;
  });

  protected readonly flashcards = computed<FlashcardItem[]>(() => {
    const subj = this.quizSubject();
    const csCards: FlashcardItem[] = this.csConcepts
      .filter((c) => subj === 'all' || c.subject === subj)
      .flatMap((c) =>
        c.interviewQA.map((qa, idx) => ({
          id: `${c.id}-fc-${idx}`,
          subject: c.subject,
          front: qa.q,
          back: qa.a,
        })),
      );
    const sqlCards: FlashcardItem[] =
      subj === 'all' || subj === 'sql'
        ? this.sqlQuestions.map((q) => ({
            id: `${q.id}-fc`,
            subject: 'sql',
            front: q.question,
            back: q.shortAnswer,
          }))
        : [];
    return [...sqlCards, ...csCards];
  });

  protected readonly currentFlashcard = computed<FlashcardItem | undefined>(() => {
    const list = this.flashcards();
    return list.length ? list[this.flashIndex() % list.length] : undefined;
  });

  protected readonly quizPool = computed<QuizQuestion[]>(() => {
    if (this.retryWrongOnly() && this.wrongQuizIds().length > 0) {
      const wrongSet = new Set(this.wrongQuizIds());
      return QUIZ_QUESTIONS.filter((q) => wrongSet.has(q.id));
    }
    const subj = this.quizSubject();
    return subj === 'all' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.subject === subj);
  });

  protected readonly currentQuizQuestion = computed<QuizQuestion | undefined>(
    () => this.quizPool()[this.quizIndex()],
  );

  protected readonly quizPercent = computed(() => {
    const total = this.quizPool().length;
    if (!total) return 0;
    const step = this.quizFinished() ? total : this.quizIndex() + (this.selectedOption() !== null ? 1 : 0);
    return Math.round((step / total) * 100);
  });

  protected readonly entryProgress = computed(() => this.calcProgress(this.entryProblems.map((p) => p.id)));
  protected readonly sqlProgress = computed(() => this.calcProgress(this.sqlQuestions.map((q) => q.id)));
  protected readonly csProgress = computed(() => this.calcProgress(this.csConcepts.map((c) => c.id)));

  protected setTab(tab: PrepTab): void {
    this.activeTab.set(tab);
    this.expandedId.set(null);
    this.openNoteId.set(null);
  }

  protected selectCompany(companyId: string): void {
    this.selectedCompanyId.set(companyId);
    this.companySectionFilter.set('all');
    this.expandedId.set(null);
  }

  protected scrollCompanySlider(direction: -1 | 1): void {
    const el = this.companySlider()?.nativeElement;
    if (el && typeof el.scrollBy === 'function') {
      el.scrollBy({ left: direction * 260, behavior: 'smooth' });
    }
  }

  protected companyShortBadge(companyId: string): string {
    return this.companies.find((c) => c.id === companyId)?.shortName ?? companyId.toUpperCase();
  }

  protected companyDoneCount(company: CompanyProfile): number {
    return this.companyAllIds(company).filter((id) => this.completedIds.has(id)).length;
  }

  protected companyTotalCount(company: CompanyProfile): number {
    return this.companyAllIds(company).length;
  }

  private companyAllIds(company: CompanyProfile): string[] {
    const entrySet = new Set(company.entryIds);
    const sqlSet = new Set(company.sqlIds);
    const csSet = new Set(company.csIds);
    const ids = new Set<string>([
      ...this.aptitudeQuestions.filter((q) => q.companies.includes(company.id)).map((q) => q.id),
      ...this.entryProblems.filter((p) => entrySet.has(p.id) || p.companies.includes(company.id)).map((p) => p.id),
      ...company.dsaRefs.map((d) => d.problemId),
      ...this.sqlQuestions.filter((q) => sqlSet.has(q.id) || q.companies.includes(company.id)).map((q) => q.id),
      ...this.csConcepts.filter((c) => csSet.has(c.id) || c.companies.includes(company.id)).map((c) => c.id),
    ]);
    return [...ids];
  }

  protected updateLocalSearch(event: Event): void {
    this.localSearch.set((event.target as HTMLInputElement).value);
  }

  protected toggleBookmarkedOnly(): void {
    this.bookmarkedOnly.update((v) => !v);
  }

  protected toggleExpand(id: string): void {
    this.expandedId.update((curr) => (curr === id ? null : id));
  }

  protected toggleNote(id: string): void {
    this.openNoteId.update((curr) => (curr === id ? null : id));
  }

  protected saveNote(id: string, event: Event): void {
    const value = (event.target as HTMLTextAreaElement).value;
    this.notes.update((prev) => {
      const next = { ...prev };
      if (value.trim()) next[id] = value;
      else delete next[id];
      try {
        localStorage.setItem('pattern-prep-notes', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }

  protected isDone(id: string): boolean {
    return this.completedIds.has(id);
  }

  protected isBookmarked(id: string): boolean {
    return this.bookmarkedIds.has(id);
  }

  protected openDsaRef(ref: CompanyDsaRef): void {
    this.openDsaProblem.emit({ topicId: ref.topicId, title: ref.title });
  }

  protected jumpToEntry(id: string): void {
    this.activeTab.set('entry');
    this.entryCategory.set('All');
    this.localSearch.set('');
    this.expandedId.set(id);
  }

  protected jumpToSql(id: string): void {
    this.activeTab.set('sql');
    this.sqlCategory.set('All');
    this.localSearch.set('');
    this.expandedId.set(id);
  }

  protected jumpToCs(concept: CsConcept): void {
    this.activeTab.set('cs');
    this.activeCsSubject.set(concept.subject);
    this.localSearch.set('');
    this.expandedId.set(concept.id);
  }

  protected jumpToCompanyAptitude(): void {
    this.aptitudeCompanyFilter.set(this.activeCompany().id);
    this.aptitudeCategory.set('All');
    this.aptitudeSubView.set('practice');
    this.activeTab.set('aptitude');
    this.localSearch.set('');
  }

  protected selectAptitudeOption(q: AptitudeQuestion, optionIndex: number): void {
    if (this.aptitudeAnswers()[q.id] !== undefined) return;
    this.aptitudeAnswers.update((prev) => ({ ...prev, [q.id]: optionIndex }));
    if (optionIndex === q.answerIndex && !this.completedIds.has(q.id)) {
      this.toggleCompleteRequested.emit(q.id);
    }
  }

  protected resetAptitudeAnswers(): void {
    this.aptitudeAnswers.set({});
  }

  // Quiz methods
  protected setQuizSubject(subj: 'all' | CsSubject | 'sql'): void {
    this.quizSubject.set(subj);
    this.flashIndex.set(0);
    this.flashFlipped.set(false);
    this.resetQuiz(false);
  }

  protected toggleFlashcard(): void {
    this.flashFlipped.update((v) => !v);
  }

  protected stepFlashcard(delta: -1 | 1): void {
    const len = this.flashcards().length;
    if (!len) return;
    this.flashIndex.update((i) => (i + delta + len) % len);
    this.flashFlipped.set(false);
  }

  protected randomFlashcard(): void {
    const len = this.flashcards().length;
    if (len <= 1) return;
    let next = Math.floor(Math.random() * len);
    if (next === this.flashIndex()) next = (next + 1) % len;
    this.flashIndex.set(next);
    this.flashFlipped.set(false);
  }

  protected answerQuiz(optionIndex: number): void {
    const q = this.currentQuizQuestion();
    if (!q || this.selectedOption() !== null) return;
    this.selectedOption.set(optionIndex);
    if (optionIndex === q.answerIndex) {
      this.quizScore.update((s) => s + 1);
    } else {
      this.wrongQuizIds.update((ids) => (ids.includes(q.id) ? ids : [...ids, q.id]));
    }
  }

  protected nextQuizQuestion(): void {
    if (this.quizIndex() + 1 >= this.quizPool().length) {
      this.quizFinished.set(true);
    } else {
      this.quizIndex.update((i) => i + 1);
      this.selectedOption.set(null);
    }
  }

  protected resetQuiz(wrongOnly: boolean): void {
    this.retryWrongOnly.set(wrongOnly);
    if (!wrongOnly) this.wrongQuizIds.set([]);
    this.quizIndex.set(0);
    this.selectedOption.set(null);
    this.quizScore.set(0);
    this.quizFinished.set(false);
  }

  private matchesCommonFilters(id: string, haystack: string): boolean {
    if (this.bookmarkedOnly() && !this.bookmarkedIds.has(id)) return false;
    const query = this.localSearch().trim().toLowerCase();
    return !query || haystack.toLowerCase().includes(query);
  }

  private calcProgress(ids: string[]): { done: number; total: number; percent: number } {
    const done = ids.filter((id) => this.completedIds.has(id)).length;
    return { done, total: ids.length, percent: ids.length ? Math.round((done / ids.length) * 100) : 0 };
  }

  private loadNotes(): Record<string, string> {
    try {
      const raw = localStorage.getItem('pattern-prep-notes');
      const parsed: unknown = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, string>)
        : {};
    } catch {
      return {};
    }
  }
}
