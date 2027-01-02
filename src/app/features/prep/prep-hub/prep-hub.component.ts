import { Component, ElementRef, EventEmitter, Input, OnDestroy, Output, computed, inject, signal, viewChild } from '@angular/core';
import { VoiceNarratorService } from '../../../core/services/voice-narrator.service';
import { APTITUDE_CATEGORIES, APTITUDE_QUESTIONS, APTITUDE_TOPICS, AptitudeCategory, AptitudeQuestion, AptitudeTopicGuide } from '../../../data/aptitude-data';
import { COMPANIES, CompanyDsaRef, CompanyProfile } from '../../../data/company-prep-data';
import { CS_CONCEPTS, CS_SUBJECTS, CsConcept, CsSubject, QUIZ_QUESTIONS, QuizQuestion } from '../../../data/cs-fundamentals-data';
import { ENTRY_CODING_PROBLEMS, EntryCodingProblem } from '../../../data/entry-coding-data';
import { SQL_QUESTIONS, SqlQuestion } from '../../../data/sql-data';
import { SqlSsmsPlayerComponent } from '../sql-ssms-player/sql-ssms-player.component';
import { CsVisualSimulatorComponent } from '../cs-visual-simulator/cs-visual-simulator.component';
import { YoutubeVideoPlayerComponent } from '../../../shared/components/youtube-video-player/youtube-video-player.component';
import { InteractiveLabComponent } from '../../../shared/components/interactive-lab/interactive-lab.component';
import { INTERACTIVE_LABS } from '../../../data/interactive-labs';
import { IdeLayoutMode, OnlineCompilerComponent } from '../../practice/online-compiler/online-compiler.component';

export interface SqlVideoCourse {
  videoId: string;
  title: string;
  provider: string;
  detail: string;
  language: string;
  badge: string;
  youtubeUrl: string;
}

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
  imports: [SqlSsmsPlayerComponent, CsVisualSimulatorComponent, YoutubeVideoPlayerComponent, InteractiveLabComponent, OnlineCompilerComponent],
  templateUrl: './prep-hub.component.html',
  styleUrl: './prep-hub.component.css',
})
export class PrepHubComponent implements OnDestroy {
  protected readonly narrator = inject(VoiceNarratorService);
  protected readonly speakingKey = signal<string | null>(null);
  protected readonly voiceSpeeds = [0.75, 1, 1.25];
  @Input() set initialTab(value: PrepTab) {
    if (value) this.activeTab.set(value);
  }
  @Input() set globalSearch(value: string) {
    this.localSearch.set(value ?? '');
  }
  @Input() completedIds: Set<string> = new Set();
  @Input() bookmarkedIds: Set<string> = new Set();
  @Input() theme: 'light' | 'dark' = 'dark';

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

  protected readonly sqlVideos: SqlVideoCourse[] = [
    {
      videoId: 'hlGoQC332VM',
      title: 'SQL One Shot using MySQL — Complete Course in 3 Hours',
      provider: 'Apna College',
      detail: 'Databases, queries, keys, constraints, joins, subqueries & views',
      language: 'Hindi / Hinglish',
      badge: '01',
      youtubeUrl: 'https://www.youtube.com/watch?v=hlGoQC332VM',
    },
    {
      videoId: '7S_tz1z_5bA',
      title: 'SQL Course for Beginners [Full Course]',
      provider: 'Programming with Mosh',
      detail: 'Complete hands-on SQL & MySQL fundamentals from scratch',
      language: 'English',
      badge: '02',
      youtubeUrl: 'https://www.youtube.com/watch?v=7S_tz1z_5bA',
    },
    {
      videoId: 'yE6tIle64tU',
      title: 'SQL Full Course in Hindi — Complete MySQL Tutorial',
      provider: 'CodeWithHarry',
      detail: 'Full MySQL crash course in 1 video with practical queries',
      language: 'Hindi',
      badge: '03',
      youtubeUrl: 'https://www.youtube.com/watch?v=yE6tIle64tU',
    },
  ];
  protected readonly sqlVideoIndex = signal<number>(0);
  protected readonly isSqlIdeVisible = signal<boolean>(true);
  protected readonly sqlIdeLayout = signal<IdeLayoutMode>('side-by-side');
  protected readonly sqlShareCopied = signal<boolean>(false);
  private sqlShareTimer: ReturnType<typeof setTimeout> | null = null;
  protected readonly activeSqlVideo = computed<SqlVideoCourse>(
    () => this.sqlVideos[this.sqlVideoIndex()] ?? this.sqlVideos[0],
  );

  protected toggleSqlIdeVisibility(): void {
    this.isSqlIdeVisible.update((v) => !v);
  }

  protected setSqlIdeLayout(mode: IdeLayoutMode): void {
    this.sqlIdeLayout.set(mode);
  }

  protected toggleSqlIdeLayout(): void {
    this.sqlIdeLayout.update((mode) => (mode === 'side-by-side' ? 'stacked' : 'side-by-side'));
  }

  protected shareSqlStudio(): void {
    const vid = this.activeSqlVideo();
    const shareUrl = `${window.location.origin}${window.location.pathname}#sql`;
    const shareText = `Practice SQL live (${vid.title} + SQL Query Runner for MySQL/SQL Server/PostgreSQL/SQLite): ${shareUrl}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title: 'DSA with Vashisth — SQL Studio', text: shareText, url: shareUrl }).catch(() => {
        this.copySqlShareFallback(shareUrl);
      });
      return;
    }
    this.copySqlShareFallback(shareUrl);
  }

  private copySqlShareFallback(url: string): void {
    this.copyRequested.emit(url);
    this.sqlShareCopied.set(true);
    if (this.sqlShareTimer) clearTimeout(this.sqlShareTimer);
    this.sqlShareTimer = setTimeout(() => this.sqlShareCopied.set(false), 2200);
  }

  protected selectSqlVideo(index: number): void {
    this.stopVoice();
    if (index >= 0 && index < this.sqlVideos.length) {
      this.sqlVideoIndex.set(index);
    }
  }

  protected nextSqlVideo(): void {
    this.stopVoice();
    this.sqlVideoIndex.update((i) => (i + 1) % this.sqlVideos.length);
  }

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

  protected labFor(conceptId: string) {
    return INTERACTIVE_LABS[conceptId] ?? null;
  }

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
    this.stopVoice();
    this.activeTab.set(tab);
    this.expandedId.set(null);
  }

  ngOnDestroy(): void {
    this.stopVoice();
    if (this.sqlShareTimer) {
      clearTimeout(this.sqlShareTimer);
      this.sqlShareTimer = null;
    }
  }

  protected isSpeakingKey(key: string): boolean {
    return this.speakingKey() === key && this.narrator.isSpeaking();
  }

  protected stopVoice(): void {
    this.narrator.stop();
    this.speakingKey.set(null);
  }

  protected setVoiceSpeed(rate: number): void {
    this.narrator.setSpeed(rate);
    const active = this.speakingKey();
    if (!active) return;
    if (active.startsWith('sql:')) {
      const q = this.sqlQuestions.find((item) => `sql:${item.id}` === active);
      if (q) this.speakScript(active, this.buildSqlScript(q));
    } else if (active.startsWith('cs:')) {
      const c = this.csConcepts.find((item) => `cs:${item.id}` === active);
      if (c) this.speakScript(active, this.buildCsScript(c));
    }
  }

  protected toggleSqlVoice(q: SqlQuestion, event?: Event): void {
    event?.stopPropagation();
    const key = `sql:${q.id}`;
    if (this.isSpeakingKey(key)) {
      this.stopVoice();
      return;
    }
    this.speakScript(key, this.buildSqlScript(q));
  }

  protected toggleSqlGotchasVoice(q: SqlQuestion, event?: Event): void {
    event?.stopPropagation();
    const key = `sql-gotcha:${q.id}`;
    if (this.isSpeakingKey(key)) {
      this.stopVoice();
      return;
    }
    const text = this.cleanForSpeech(
      `Common interview traps for ${q.title}. ${q.gotchas.map((g, i) => `Point ${i + 1}: ${g}`).join(' ')}`,
    );
    this.speakScript(key, text);
  }

  protected toggleCsVoice(concept: CsConcept, event?: Event): void {
    event?.stopPropagation();
    const key = `cs:${concept.id}`;
    if (this.isSpeakingKey(key)) {
      this.stopVoice();
      return;
    }
    this.speakScript(key, this.buildCsScript(concept));
  }

  protected toggleCsQaVoice(conceptId: string, qaIndex: number, q: string, a: string, event?: Event): void {
    event?.stopPropagation();
    const key = `cs-qa:${conceptId}:${qaIndex}`;
    if (this.isSpeakingKey(key)) {
      this.stopVoice();
      return;
    }
    const text = this.cleanForSpeech(`Question: ${q}. Answer: ${a}`);
    this.speakScript(key, text);
  }

  protected buildSqlScript(q: SqlQuestion): string {
    const cleanedSql = q.sql
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('--'))
      .join(' ')
      .replace(/;/g, '. ')
      .replace(/\s+/g, ' ')
      .trim();

    const parts = [
      `${q.title}.`,
      `Question: ${q.question}`,
      `Short answer: ${q.shortAnswer}`,
      cleanedSql ? `Here is how the SQL query reads: ${cleanedSql}.` : '',
      q.gotchas.length ? `Interview tip: ${q.gotchas.join(' ')}` : '',
    ];
    return this.cleanForSpeech(parts.filter(Boolean).join(' '));
  }

  protected buildCsScript(concept: CsConcept): string {
    const qaText = concept.interviewQA
      .map((item) => `Interview question: ${item.q} Answer: ${item.a}`)
      .join(' ');
    const parts = [
      `${concept.title}.`,
      concept.summary,
      concept.keyPoints.length ? `Key points to remember: ${concept.keyPoints.join(' ')}` : '',
      qaText,
    ];
    return this.cleanForSpeech(parts.filter(Boolean).join(' '));
  }

  private speakScript(key: string, text: string): void {
    if (!this.narrator.voiceOn()) {
      this.narrator.toggleVoice();
    }
    this.speakingKey.set(key);
    this.narrator.speak(text, () => {
      if (this.speakingKey() === key) {
        this.speakingKey.set(null);
      }
    });
  }

  private cleanForSpeech(raw: string): string {
    return raw
      .replace(/`([^`]*)`/g, '$1')
      .replace(/\\([a-z])/gi, '$1')
      .replace(/\s*→\s*/g, ' leads to ')
      .replace(/\s*!=\s*/g, ' is not equal to ')
      .replace(/\s*<=\s*/g, ' is less than or equal to ')
      .replace(/\s*>=\s*/g, ' is greater than or equal to ')
      .replace(/\s+/g, ' ')
      .trim();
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
    this.stopVoice();
    this.expandedId.update((curr) => (curr === id ? null : id));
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
}
