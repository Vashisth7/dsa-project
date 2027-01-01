import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { FocusTimerService } from './core/services/focus-timer.service';
import { ChatDrawerComponent } from './features/community/components/chat-drawer/chat-drawer.component';
import { ChatService } from './features/community/services/chat.service';
import { getInitials } from './features/community/models/community.models';
import { PresenceWidgetComponent } from './features/community/components/presence-widget/presence-widget.component';
import { ProfileModalComponent } from './features/community/components/profile-modal/profile-modal.component';
import { ProfileService } from './features/community/services/profile.service';
import { Problem, TOPICS, Topic, WorkedExample } from './data/dsa-data';
import { addCodeLineExplanations } from './data/problem-solutions';
import { getProblemLanguageSolutionById } from './data/problem-language-solutions';
import { SERIES_PLAYLIST_VIDEOS } from './data/playlist-series-videos';
import {
  CPP_COURSE_CHAPTERS,
  CourseChapter,
  LEARNING_COURSES,
  LEARNING_COURSE_CARDS,
  LEARNING_SERIES,
  LearningCourseId,
  LearningSeries,
  PRACTICE_TRACKS,
  ROADMAP_PHASES,
  ROADMAP_STUDY_LOOP,
} from './data/courses.data';
import { LoginComponent } from './features/auth/login/login.component';
import { CodeExplanationComponent } from './features/practice/code-explanation/code-explanation.component';
import { LearningWalkthroughComponent } from './features/practice/learning-walkthrough/learning-walkthrough.component';
import { MemoryWalkthroughComponent } from './features/practice/memory-walkthrough/memory-walkthrough.component';
import { PracticeQuestionsComponent } from './features/practice/practice-questions/practice-questions.component';
import { PrepHubComponent, PrepTab } from './features/prep/prep-hub/prep-hub.component';
import { YoutubeVideoPlayerComponent, VideoPlaybackState } from './shared/components/youtube-video-player/youtube-video-player.component';
import { AiChatWidgetComponent } from './shared/components/ai-chat-widget/ai-chat-widget.component';
import { IdeLayoutMode, OnlineCompilerComponent } from './features/practice/online-compiler/online-compiler.component';
import { APTITUDE_QUESTIONS, APTITUDE_TOPICS } from './data/aptitude-data';
import { COMPANIES } from './data/company-prep-data';
import { ENTRY_CODING_PROBLEMS } from './data/entry-coding-data';
import { SQL_QUESTIONS } from './data/sql-data';
import { CS_CONCEPTS, QUIZ_QUESTIONS } from './data/cs-fundamentals-data';
import { RouterLink, RouterOutlet } from '@angular/router';

interface DailyChallengeItem {
  id: string;
  category: 'Coding' | 'SQL' | 'OS' | 'DBMS' | 'Networks' | 'OOP';
  question: string;
  answer: string;
  openTab: PrepTab;
}

interface CourseProgressEntry {
  lastLesson: number;
  watchedLessons: number[];
}

type CourseProgressMap = Record<string, CourseProgressEntry>;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AiChatWidgetComponent,
    ChatDrawerComponent,
    CodeExplanationComponent,
    LearningWalkthroughComponent,
    MemoryWalkthroughComponent,
    OnlineCompilerComponent,
    PracticeQuestionsComponent,
    PrepHubComponent,
    PresenceWidgetComponent,
    ProfileModalComponent,
    RouterLink,
    RouterOutlet,
    YoutubeVideoPlayerComponent,
  ],
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  private readonly authService = inject(AuthService);
  private readonly focusTimer = inject(FocusTimerService);
  protected readonly profileService = inject(ProfileService);
  protected readonly chatService = inject(ChatService);
  protected readonly currentUser = this.authService.currentUser;
  protected readonly isLoggedIn = this.authService.isLoggedIn;
  protected readonly currentProfile = this.profileService.currentProfile;
  protected readonly topics = TOPICS;
  protected readonly practiceTracks = PRACTICE_TRACKS;
  protected readonly featuredTopics = [
    ['arrays', 'Arrays'],
    ['strings', 'Strings'],
    ['trees', 'Trees'],
    ['graphs', 'Graphs'],
    ['dynamic-programming', 'DP'],
    ['sliding-window', 'Sliding Window'],
    ['two-pointers', 'Two Pointers'],
    ['backtracking', 'Backtracking'],
  ].flatMap(([id, label]) => {
    const topic = this.topics.find((item) => item.id === id);
    return topic ? [{ topic, label }] : [];
  });
  protected readonly roadmapPhases = ROADMAP_PHASES;
  protected readonly roadmapStudyLoop = ROADMAP_STUDY_LOOP;
  protected readonly currentView = signal<'overview' | 'topic' | 'course' | 'prep'>(
    this.courseIdFromPath() ? 'course' : 'overview',
  );
  protected readonly activePrepTab = signal<PrepTab>('companies');
  protected readonly companiesCount = COMPANIES.length;
  protected readonly aptitudeCount = APTITUDE_QUESTIONS.length;
  protected readonly aptitudeTopicCount = APTITUDE_TOPICS.length;
  protected readonly entryCount = ENTRY_CODING_PROBLEMS.length;
  protected readonly sqlCount = SQL_QUESTIONS.length;
  protected readonly csCount = CS_CONCEPTS.length;
  protected readonly quizCount = QUIZ_QUESTIONS.length;

  protected readonly placementHighlights = [
    {
      tab: 'companies' as PrepTab,
      icon: '◆',
      kicker: 'COMPANIES',
      title: 'Company-Wise Prep',
      detail: `${COMPANIES.length} companies: TCS, EPAM, Infosys, Wipro, Zoho, Accenture & more.`,
      accent: '#6366f1',
    },
    {
      tab: 'aptitude' as PrepTab,
      icon: '%',
      kicker: 'APTITUDE',
      title: 'Quant, Logic & Verbal',
      detail: `${APTITUDE_TOPICS.length} simple formula guides & ${APTITUDE_QUESTIONS.length} practice MCQs.`,
      accent: '#ec4899',
    },
    {
      tab: 'entry' as PrepTab,
      icon: '</>',
      kicker: 'BASIC CODING',
      title: 'Easy Coding Practice',
      detail: `${ENTRY_CODING_PROBLEMS.length} common array, string & logic problems with simple code.`,
      accent: '#0ea5e9',
    },
    {
      tab: 'sql' as PrepTab,
      icon: '⛁',
      kicker: 'SQL',
      title: 'SQL Questions',
      detail: `${SQL_QUESTIONS.length} easy guides: top salaries, JOINs, NULLs, triggers & more.`,
      accent: '#10b981',
    },
    {
      tab: 'cs' as PrepTab,
      icon: '◎',
      kicker: 'CS BASICS',
      title: 'OS, DBMS, CN & OOP',
      detail: `${CS_CONCEPTS.length} simple notes, ${QUIZ_QUESTIONS.length} quiz MCQs & flip flashcards.`,
      accent: '#f59e0b',
    },
  ];
  protected readonly homeVideoCourseId = signal<LearningCourseId>('cpp');
  protected readonly activeHomeVideoCourse = computed(() => LEARNING_COURSES[this.homeVideoCourseId()]);

  // Interactive Quick Interview Challenge
  protected readonly challengeCategory = signal<'All' | DailyChallengeItem['category']>('All');
  protected readonly challengeCategories: Array<'All' | DailyChallengeItem['category']> = [
    'All',
    'Coding',
    'SQL',
    'OS',
    'DBMS',
    'Networks',
    'OOP',
  ];
  protected readonly challengeIndex = signal<number>(0);
  protected readonly challengeRevealed = signal<boolean>(false);
  protected readonly challengeItems: DailyChallengeItem[] = [
    ...ENTRY_CODING_PROBLEMS.slice(0, 8).map((p) => ({
      id: p.id,
      category: 'Coding' as const,
      question: `${p.title}: ${p.prompt}`,
      answer: `${p.approach} (${p.complexity})`,
      openTab: 'entry' as PrepTab,
    })),
    ...SQL_QUESTIONS.slice(0, 8).map((q) => ({
      id: q.id,
      category: 'SQL' as const,
      question: q.question,
      answer: q.shortAnswer,
      openTab: 'sql' as PrepTab,
    })),
    ...CS_CONCEPTS.map((c) => ({
      id: c.id,
      category: (c.subject === 'os'
        ? 'OS'
        : c.subject === 'dbms'
          ? 'DBMS'
          : c.subject === 'networks'
            ? 'Networks'
            : 'OOP') as DailyChallengeItem['category'],
      question: c.interviewQA[0]?.q ?? c.title,
      answer: c.interviewQA[0]?.a ?? c.summary,
      openTab: 'cs' as PrepTab,
    })),
  ];
  protected readonly filteredChallenges = computed(() => {
    const cat = this.challengeCategory();
    return cat === 'All'
      ? this.challengeItems
      : this.challengeItems.filter((item) => item.category === cat);
  });
  protected readonly activeChallenge = computed(() => {
    const list = this.filteredChallenges();
    return list[this.challengeIndex() % Math.max(list.length, 1)];
  });

  // Pomodoro Focus Timer (delegated to FocusTimerService)
  protected readonly isTimerOpen = this.focusTimer.isOpen;
  protected readonly timerSecondsLeft = this.focusTimer.secondsLeft;
  protected readonly timerRunning = this.focusTimer.running;
  protected readonly timerPresetMinutes = this.focusTimer.presetMinutes;
  protected readonly formattedTimer = this.focusTimer.formatted;

  protected readonly bookmarkedIds = signal<Set<string>>(this.loadBookmarks());
  protected readonly totalStudyItems =
    APTITUDE_QUESTIONS.length + ENTRY_CODING_PROBLEMS.length + SQL_QUESTIONS.length + CS_CONCEPTS.length;
  protected readonly totalPrepCompleted = computed(() => {
    const ids = [
      ...APTITUDE_QUESTIONS.map((q) => q.id),
      ...ENTRY_CODING_PROBLEMS.map((p) => p.id),
      ...SQL_QUESTIONS.map((q) => q.id),
      ...CS_CONCEPTS.map((c) => c.id),
    ];
    return ids.filter((id) => this.completedIds().has(id)).length;
  });
  protected readonly overallReadinessPercent = computed(() =>
    this.totalStudyItems ? Math.round((this.totalPrepCompleted() / this.totalStudyItems) * 100) : 0,
  );
  protected readonly currentCourseId = signal<LearningCourseId | null>(this.courseIdFromPath());
  protected readonly selectedSeriesId = signal<string>('');
  protected readonly seriesTypeFilter = signal<'all' | 'playlist' | 'oneshot'>('all');
  protected readonly activeCourseSeries = computed<LearningSeries[]>(() => {
    const id = this.currentCourseId();
    return id ? LEARNING_SERIES[id] : [];
  });
  protected readonly filteredCourseSeries = computed<LearningSeries[]>(() => {
    const filter = this.seriesTypeFilter();
    const list = this.activeCourseSeries();
    return filter === 'all' ? list : list.filter((s) => s.type === filter);
  });
  protected readonly activeSeries = computed<LearningSeries | null>(() => {
    const list = this.activeCourseSeries();
    if (!list.length) return null;
    const chosen = this.selectedSeriesId();
    return list.find((s) => s.id === chosen) ?? list[0];
  });
  protected readonly isPrimarySeries = computed<boolean>(() => {
    const series = this.activeSeries();
    return !series || !!series.isPrimary;
  });
  protected readonly activeProgressKey = computed<string>(() => {
    const id = this.currentCourseId();
    const series = this.activeSeries();
    if (!id) return '';
    return series && !series.isPrimary ? series.id : id;
  });
  protected readonly activePlaylistVideos = computed<Array<{ id: string; title: string }>>(() => {
    const id = this.currentCourseId();
    const series = this.activeSeries();
    if (!id) return [];
    if (series && !series.isPrimary) {
      const list = SERIES_PLAYLIST_VIDEOS[series.id];
      if (list && list.length > 0) return [...list];
      if (series.videoId) return [{ id: series.videoId, title: series.title }];
      return [];
    }
    const course = LEARNING_COURSES[id];
    const titles: string[] = [];
    if (id === 'cpp') {
      for (const ch of CPP_COURSE_CHAPTERS) {
        titles.push(...ch.lessons);
      }
    }
    return course.videoIds.map((vid, idx) => ({
      id: vid,
      title: titles[idx] ?? (course.videoIds.length === 1 ? (series?.title ?? course.title) : `Video ${idx + 1}`),
    }));
  });
  protected readonly hasPlaylistNavigation = computed<boolean>(
    () => this.activePlaylistVideos().length > 1,
  );
  protected readonly activeVideoId = computed<string>(() => {
    const list = this.activePlaylistVideos();
    if (!list.length) return '';
    const idx = Math.max(0, Math.min(list.length - 1, this.currentLesson() - 1));
    return list[idx].id;
  });
  protected readonly activeVideoCount = computed<number>(
    () => this.activePlaylistVideos().length,
  );
  protected readonly courseProgressMap = signal<CourseProgressMap>(this.loadCourseProgress());
  protected readonly currentLesson = signal(this.initialLessonForCourse(this.courseIdFromPath()));
  protected readonly isIdeVisible = signal(true);
  protected readonly ideLayout = signal<IdeLayoutMode>(this.loadIdeLayout());
  protected readonly isVideoPlaying = signal(false);
  protected readonly learningCourses = LEARNING_COURSE_CARDS;
  protected readonly cppCourseChapters = CPP_COURSE_CHAPTERS;
  protected readonly activeCourseChapters = computed<CourseChapter[]>(() => {
    return this.currentCourseId() === 'cpp' ? this.cppCourseChapters : [];
  });
  protected readonly currentLessonTitle = computed<string>(() => {
    const list = this.activePlaylistVideos();
    const current = this.currentLesson();
    if (list.length > 0) {
      const idx = Math.max(0, Math.min(list.length - 1, current - 1));
      return list[idx].title;
    }
    return `Video ${current}`;
  });
  protected readonly aiContextLabel = computed<string>(() => {
    const view = this.currentView();
    if (view === 'course') {
      const course = this.activeCourse();
      return course ? `${course.title} (${this.currentLessonTitle()})` : 'DSA Video Course';
    }
    if (view === 'topic') {
      return `DSA Topic: ${this.activeTopic().name}`;
    }
    if (view === 'prep') {
      return `Placement Prep: ${this.activePrepTab()}`;
    }
    return 'PlacementPrep Home';
  });
  protected readonly activeCourseProgress = computed<CourseProgressEntry>(() => {
    const key = this.activeProgressKey();
    if (!key) return { lastLesson: 1, watchedLessons: [] };
    return this.courseProgressMap()[key] ?? { lastLesson: 1, watchedLessons: [] };
  });
  protected readonly watchedLessonsSet = computed(
    () => new Set(this.activeCourseProgress().watchedLessons),
  );
  protected readonly watchedLessonsCount = computed(() => {
    const total = this.activeVideoCount();
    if (!total) return 0;
    const watched = this.watchedLessonsSet();
    let count = 0;
    for (const num of watched) {
      if (num >= 1 && num <= total) count++;
    }
    return count;
  });
  protected readonly courseProgressPercent = computed(() => {
    const total = this.activeVideoCount();
    if (!total) return 0;
    return Math.round((this.watchedLessonsCount() / total) * 100);
  });
  protected readonly isCurrentLessonWatched = computed(() =>
    this.watchedLessonsSet().has(this.currentLesson()),
  );
  protected readonly courseLessonOptions = computed(() => {
    const list = this.activePlaylistVideos();
    const watched = this.watchedLessonsSet();
    return list.map((video, idx) => {
      const lessonNumber = idx + 1;
      const label =
        video.title && video.title !== `Video ${lessonNumber}`
          ? `${lessonNumber}. ${video.title}`
          : `Video ${lessonNumber}`;
      return {
        number: lessonNumber,
        label,
        watched: watched.has(lessonNumber),
      };
    });
  });
  protected readonly activeCourse = computed(() => {
    const id = this.currentCourseId();
    return id ? LEARNING_COURSES[id] : null;
  });
  protected readonly activeSection = signal(this.sectionFromHash());
  protected readonly practiceStarted = signal(false);
  protected readonly activeTopicId = signal('arrays');
  protected readonly searchTerm = signal('');
  protected readonly difficultyFilter = signal('All levels');
  protected readonly expandedProblemId = signal<string | null>(null);
  protected readonly expandedCodeId = signal<string | null>(null);
  protected readonly isExampleOpen = signal(false);
  protected readonly isRealWorldExampleOpen = signal(false);
  protected readonly isTopicGuideOpen = signal(false);
  protected readonly activeExampleDifficulty = signal<'Easy' | 'Medium' | 'Hard'>('Easy');
  protected readonly activeLanguage = signal<'cpp' | 'java' | 'ts' | 'python'>('cpp');
  protected readonly problemLanguage = signal<'cpp' | 'java' | 'python'>('cpp');
  protected readonly copiedToast = signal<string | null>(null);
  protected readonly isCheatSheetOpen = signal(false);
  private readonly cheatSheetDialog =
    viewChild.required<ElementRef<HTMLDialogElement>>('cheatSheetDialog');
  protected readonly isMobileMenuOpen = signal(false);
  protected readonly isSearchOpen = signal(false);
  protected readonly isLoginPage = signal(false);
  protected readonly theme = signal<'light' | 'dark'>(this.loadTheme());
  protected readonly completedIds = signal<Set<string>>(this.loadProgress());
  private readonly globalSearchInput = viewChild<ElementRef<HTMLInputElement>>('globalSearchInput');

  protected readonly activeTopic = computed(
    () => this.topics.find((topic) => topic.id === this.activeTopicId()) ?? this.topics[0],
  );

  protected readonly activeWorkedExample = computed<WorkedExample | undefined>(() => {
    const examples = this.activeTopic().examples;
    if (!examples || examples.length === 0) return undefined;
    return examples.find((e) => e.difficulty === this.activeExampleDifficulty()) ?? examples[0];
  });

  protected readonly activeCode = computed<string>(() => {
    const ex = this.activeWorkedExample();
    if (!ex) return this.activeTopic().exampleCode;
    switch (this.activeLanguage()) {
      case 'ts':
        return addCodeLineExplanations(ex.tsCode, 'ts');
      case 'python':
        return addCodeLineExplanations(ex.pythonCode, 'python');
      case 'java':
        if (!ex.javaCode) {
          throw new Error(
            `Missing Java worked example for ${this.activeTopicId()} ${this.activeExampleDifficulty()}`,
          );
        }
        return addCodeLineExplanations(ex.javaCode, 'java');
      default:
        return addCodeLineExplanations(ex.cppCode, 'cpp');
    }
  });

  protected readonly matchingProblems = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const source = search
      ? this.topics
      : this.topics.filter((topic) => topic.id === this.activeTopicId());

    return source
      .flatMap((topic) => topic.problems.map((problem) => ({ topic, problem })))
      .filter(({ topic, problem }) => {
        return (
          !search ||
          problem.title.toLowerCase().includes(search) ||
          topic.name.toLowerCase().includes(search) ||
          problem.approach.toLowerCase().includes(search)
        );
      });
  });

  protected readonly visibleProblems = computed(() =>
    this.matchingProblems().filter(
      ({ problem }) =>
        this.difficultyFilter() === 'All levels' || problem.difficulty === this.difficultyFilter(),
    ),
  );

  protected readonly problemCounts = computed(() => {
    const source = this.matchingProblems().map(({ problem }) => problem);

    return {
      all: source.length,
      easy: source.filter((problem) => problem.difficulty === 'Easy').length,
      medium: source.filter((problem) => problem.difficulty === 'Medium').length,
      hard: source.filter((problem) => problem.difficulty === 'Hard').length,
    };
  });

  protected readonly completedCount = computed(
    () =>
      this.activeTopic().problems.filter((problem) => this.completedIds().has(problem.id)).length,
  );

  protected readonly progressPercent = computed(() =>
    Math.round((this.completedCount() / this.activeTopic().problems.length) * 100),
  );

  protected readonly totalProblems = this.topics.reduce(
    (total, topic) => total + topic.problems.length,
    0,
  );

  protected readonly overallPlaylistPercent = computed(() => {
    const progressMap = this.courseProgressMap();
    const totalVideos =
      LEARNING_COURSES.cpp.videoIds.length +
      LEARNING_COURSES.java.videoIds.length +
      LEARNING_COURSES.python.videoIds.length;
    if (!totalVideos) return 0;
    const watched =
      (progressMap['cpp']?.watchedLessons?.length ?? 0) +
      (progressMap['java']?.watchedLessons?.length ?? 0) +
      (progressMap['python']?.watchedLessons?.length ?? 0);
    return Math.min(100, Math.round((watched / totalVideos) * 100));
  });

  constructor() {
    this.applyTheme(this.theme());

    // Keep authenticated user's real progress stats synced with the backend DB
    effect(() => {
      if (!this.authService.isLoggedIn()) return;
      this.profileService.syncMyProgress({
        completedCount: this.totalPrepCompleted(),
        totalStudyItems: this.totalStudyItems,
        savedCount: this.bookmarkedIds().size,
        playlistPercent: this.overallPlaylistPercent(),
      });
    });
  }

  ngAfterViewInit(): void {
    const section = this.sectionFromHash();
    if (section === 'learn') return;

    const target = document.getElementById(section);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'instant' });
    }
  }

  protected selectHomeVideoCourse(courseId: LearningCourseId): void {
    this.homeVideoCourseId.set(courseId);
  }

  protected nextHomeVideoCourse(): void {
    const idx = this.learningCourses.findIndex((c) => c.id === this.homeVideoCourseId());
    const next = this.learningCourses[(idx + 1) % this.learningCourses.length];
    if (next) this.homeVideoCourseId.set(next.id);
  }

  protected setChallengeCategory(cat: 'All' | DailyChallengeItem['category']): void {
    this.challengeCategory.set(cat);
    this.challengeIndex.set(0);
    this.challengeRevealed.set(false);
  }

  protected revealChallenge(): void {
    this.challengeRevealed.update((v) => !v);
  }

  protected nextChallenge(): void {
    const len = this.filteredChallenges().length;
    if (len <= 1) return;
    this.challengeIndex.update((i) => (i + 1) % len);
    this.challengeRevealed.set(false);
  }

  protected shuffleChallenge(): void {
    const len = this.filteredChallenges().length;
    if (len <= 1) return;
    let next = Math.floor(Math.random() * len);
    if (next === this.challengeIndex()) next = (next + 1) % len;
    this.challengeIndex.set(next);
    this.challengeRevealed.set(false);
  }

  protected toggleTimerPanel(): void {
    this.focusTimer.togglePanel();
  }

  protected setTimerPreset(minutes: number): void {
    this.focusTimer.setPreset(minutes);
  }

  protected toggleTimerRunning(): void {
    this.focusTimer.toggleRunning(() => {
      this.copiedToast.set('Focus session complete! Take a short break.');
      setTimeout(() => this.copiedToast.set(null), 3500);
    });
  }

  protected resetAllProgress(): void {
    this.completedIds.set(new Set());
    try {
      localStorage.removeItem('pattern-prep-progress');
    } catch {
      // Ignore storage errors
    }
    this.copiedToast.set('Progress cleared.');
    setTimeout(() => this.copiedToast.set(null), 2200);
  }

  @HostListener('window:hashchange')
  protected syncActiveSection(): void {
    this.activeSection.set(this.sectionFromHash());
  }

  @HostListener('window:popstate')
  protected syncViewFromPath(): void {
    const courseId = this.courseIdFromPath();
    this.currentCourseId.set(courseId);
    this.currentLesson.set(this.initialLessonForCourse(courseId));
    this.currentView.set(courseId ? 'course' : 'overview');
  }

  @HostListener('window:keydown', ['$event'])
  protected focusSearchOnShortcut(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.isSearchOpen.set(true);
      this.globalSearchInput()?.nativeElement.focus();
    }
  }

  private sectionFromHash(): 'learn' | 'dsa' | 'companies' | 'aptitude' | 'entry' | 'sql' | 'cs' | 'quiz' {
    const section = typeof window === 'undefined' ? '' : window.location.hash.slice(1);
    if (section === 'dsa' || section === 'practice-questions') {
      return 'dsa';
    }
    if (
      section === 'companies' ||
      section === 'aptitude' ||
      section === 'entry' ||
      section === 'sql' ||
      section === 'cs' ||
      section === 'quiz'
    ) {
      return section;
    }
    return 'learn';
  }

  private courseIdFromPath(): LearningCourseId | null {
    if (typeof window === 'undefined') return null;
    const match = window.location.pathname.match(/^\/learn\/(cpp|java|python)\/?$/);
    return match ? (match[1] as LearningCourseId) : null;
  }

  protected openLearningCourse(event: MouseEvent, courseId: LearningCourseId): void {
    event.preventDefault();
    window.history.pushState({}, '', `/learn/${courseId}`);
    this.currentCourseId.set(courseId);
    this.selectedSeriesId.set(LEARNING_SERIES[courseId][0]?.id ?? '');
    this.seriesTypeFilter.set('all');
    this.currentLesson.set(this.initialLessonForCourse(courseId));
    this.isVideoPlaying.set(false);
    this.currentView.set('course');
    this.practiceStarted.set(false);
    this.closeMobileMenu();
    window.scrollTo(0, 0);
  }

  protected selectSeries(seriesId: string): void {
    this.selectedSeriesId.set(seriesId);
    this.isVideoPlaying.set(false);
    const key = this.activeProgressKey();
    const total = this.activeVideoCount();
    const saved = key ? this.courseProgressMap()[key]?.lastLesson : undefined;
    const nextLesson =
      typeof saved === 'number' && Number.isFinite(saved) && total > 0
        ? Math.max(1, Math.min(total, Math.floor(saved)))
        : 1;
    this.currentLesson.set(nextLesson);
  }

  protected setSeriesTypeFilter(type: 'all' | 'playlist' | 'oneshot'): void {
    this.seriesTypeFilter.set(type);
  }

  protected onCoursePlaybackChange(state: VideoPlaybackState): void {
    this.isVideoPlaying.set(state === 'playing');
  }

  protected getLessonNumber(chapterIndex: number, lessonIndex: number, lessonTitle: string): number {
    const chapters = this.activeCourseChapters();
    let count = 0;
    for (let c = 0; c < chapterIndex; c++) {
      count += chapters[c].lessons.length;
    }
    return count + lessonIndex + 1;
  }

  protected isLessonActive(chapterIndex: number, lessonIndex: number, lessonTitle: string): boolean {
    return this.getLessonNumber(chapterIndex, lessonIndex, lessonTitle) === this.currentLesson();
  }

  protected isLessonAvailable(chapterIndex: number, lessonIndex: number, lessonTitle: string): boolean {
    const course = this.activeCourse();
    return !!course && this.getLessonNumber(chapterIndex, lessonIndex, lessonTitle) <= course.videoIds.length;
  }

  protected isChapterActive(chapter: CourseChapter, chapterIndex: number): boolean {
    return chapter.lessons.some((lesson, lessonIndex) =>
      this.isLessonActive(chapterIndex, lessonIndex, lesson)
    );
  }

  protected isChapterOpen(chapter: CourseChapter, chapterIndex: number): boolean {
    return chapterIndex === 0 || this.isChapterActive(chapter, chapterIndex);
  }

  protected selectLesson(chapterIndex: number, lessonIndex: number, lessonTitle: string): void {
    const lessonNum = this.getLessonNumber(chapterIndex, lessonIndex, lessonTitle);
    this.goToLesson(lessonNum);
  }

  protected selectLessonFromDropdown(event: Event): void {
    const select = event.currentTarget;
    if (!(select instanceof HTMLSelectElement)) return;
    const lessonNum = Number.parseInt(select.value, 10);
    if (Number.isNaN(lessonNum)) return;
    this.goToLesson(lessonNum);
  }

  protected goToLesson(lessonNum: number): void {
    const total = this.activeVideoCount();
    const key = this.activeProgressKey();
    if (!total || !key) return;
    const clamped = Math.max(1, Math.min(total, lessonNum));
    this.isVideoPlaying.set(false);
    this.currentLesson.set(clamped);
    this.updateCourseProgress(key, (entry) => ({
      ...entry,
      lastLesson: clamped,
    }));
  }

  protected toggleCurrentLessonWatched(): void {
    const key = this.activeProgressKey();
    const lesson = this.currentLesson();
    if (!key) return;
    this.updateCourseProgress(key, (entry) => {
      const next = new Set(entry.watchedLessons);
      if (next.has(lesson)) {
        next.delete(lesson);
      } else {
        next.add(lesson);
      }
      return {
        lastLesson: lesson,
        watchedLessons: [...next].sort((a, b) => a - b),
      };
    });
  }

  protected resetCurrentCourseProgress(): void {
    const key = this.activeProgressKey();
    if (!key) return;
    this.isVideoPlaying.set(false);
    this.currentLesson.set(1);
    this.updateCourseProgress(key, () => ({
      lastLesson: 1,
      watchedLessons: [],
    }));
    this.copiedToast.set('Course progress reset.');
    setTimeout(() => this.copiedToast.set(null), 2200);
  }

  protected toggleIdeVisibility(): void {
    this.isIdeVisible.update((visible) => !visible);
  }

  protected toggleIdeLayout(): void {
    const next: IdeLayoutMode =
      this.ideLayout() === 'side-by-side' ? 'stacked' : 'side-by-side';
    this.ideLayout.set(next);
    try {
      localStorage.setItem('dsa-ide-layout', next);
    } catch {
      // Ignore storage errors
    }
  }

  protected nextLesson(): void {
    const total = this.activeVideoCount();
    if (this.hasPlaylistNavigation() && this.currentLesson() < total) {
      this.goToLesson(this.currentLesson() + 1);
    }
  }

  protected previousLesson(): void {
    if (this.hasPlaylistNavigation() && this.currentLesson() > 1) {
      this.goToLesson(this.currentLesson() - 1);
    }
  }

  protected goHome(event: MouseEvent): void {
    event.preventDefault();
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    this.currentCourseId.set(null);
    this.isVideoPlaying.set(false);
    this.currentView.set('overview');
    this.activeSection.set('learn');
    this.closeMobileMenu();
    window.scrollTo(0, 0);
  }

  protected selectTopic(topicId: string, scrollToTop = true): void {
    this.activeTopicId.set(topicId);
    this.currentView.set('topic');
    this.activeSection.set('learn');
    this.practiceStarted.set(true);
    this.searchTerm.set('');
    this.difficultyFilter.set('All levels');
    this.expandedProblemId.set(null);
    this.expandedCodeId.set(null);
    this.isRealWorldExampleOpen.set(false);
    this.isTopicGuideOpen.set(false);
    this.activeExampleDifficulty.set('Easy');
    if (scrollToTop) window.scrollTo(0, 0);
  }

  protected openPrepHub(tab: PrepTab, event?: Event): void {
    event?.preventDefault();
    this.isVideoPlaying.set(false);
    this.activePrepTab.set(tab);
    this.currentView.set('prep');
    this.activeSection.set(tab);
    this.closeMobileMenu();
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected openDsaProblemFromHub(payload: { topicId: string; title: string }): void {
    this.selectTopic(payload.topicId, false);
    const topic = this.topics.find((t) => t.id === payload.topicId);
    const matched = topic?.problems.find((p) => p.title === payload.title);
    if (matched) {
      this.expandedProblemId.set(matched.id);
      this.expandedCodeId.set(matched.id);
    }
    requestAnimationFrame(() => {
      document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  protected toggleBookmark(id: string): void {
    this.bookmarkedIds.update((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('pattern-prep-bookmarks', JSON.stringify([...next]));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  protected isBookmarked(id: string): boolean {
    return this.bookmarkedIds().has(id);
  }

  protected openSection(id: string, event?: Event): void {
    event?.preventDefault();
    if (id === 'companies' || id === 'aptitude' || id === 'entry' || id === 'sql' || id === 'cs' || id === 'quiz') {
      this.openPrepHub(id);
      return;
    }
    if (id === 'dsa') {
      this.activeSection.set('dsa');
      this.currentView.set('overview');
      this.practiceStarted.set(false);
      this.searchTerm.set('');
      const scrollToDsa = (attempt = 0) => {
        const el = document.getElementById('practice-questions');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (attempt < 6) {
          setTimeout(() => scrollToDsa(attempt + 1), 80);
        }
      };
      requestAnimationFrame(() => scrollToDsa());
      return;
    }
    this.activeSection.set('learn');
    this.currentView.set('overview');
    this.practiceStarted.set(false);
    this.searchTerm.set('');
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  protected logout(): void {
    this.authService.logout();
    this.copiedToast.set('Logged out successfully.');
    setTimeout(() => this.copiedToast.set(null), 2200);
  }

  protected openMyProfile(): void {
    this.profileService.openMyProfile(false);
  }

  protected openMessagesDrawer(): void {
    this.chatService.openChat(this.chatService.pendingRequestCount() > 0 ? 'requests' : 'chats');
  }

  protected userInitials(name: string | undefined | null): string {
    return getInitials(name || 'U');
  }

  protected onRouteActivate(component: unknown): void {
    this.isLoginPage.set(component instanceof LoginComponent);
  }

  protected onRouteDeactivate(): void {
    this.isLoginPage.set(false);
  }

  protected selectTopicFromDropdown(event: Event): void {
    const select = event.currentTarget;
    if (!(select instanceof HTMLSelectElement) || !select.value) return;

    const topicId = select.value;
    if (this.topics.some((topic) => topic.id === topicId)) {
      this.selectTopic(topicId, false);
    }
  }

  protected startPracticeTrack(trackId: (typeof this.practiceTracks)[number]['id']): void {
    const track = this.practiceTracks.find((item) => item.id === trackId);
    if (!track) return;

    this.problemLanguage.set(track.language);
    this.activeLanguage.set(track.language);
    this.selectTopic('arrays', false);
  }

  protected languageProgress(track: (typeof this.practiceTracks)[number]): number {
    if (track.status === 'completed') return 100;
    if (track.status === 'upcoming') return 0;
    return Math.min(100, Math.round((this.completedIds().size / track.problemCount) * 100));
  }

  protected toggleSearch(): void {
    this.isSearchOpen.update((open) => !open);
    if (this.isSearchOpen()) {
      requestAnimationFrame(() => this.globalSearchInput()?.nativeElement.focus());
    }
  }

  protected updateSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    if (value.trim()) this.practiceStarted.set(true);
  }

  protected setDifficulty(event: Event): void {
    this.difficultyFilter.set((event.target as HTMLSelectElement).value);
  }

  protected setDifficultyFilterValue(diff: string): void {
    this.difficultyFilter.set(diff);
  }

  protected clearFilters(): void {
    this.searchTerm.set('');
    this.difficultyFilter.set('All levels');
    this.expandedProblemId.set(null);
    this.expandedCodeId.set(null);
  }

  protected setExampleDifficulty(diff: 'Easy' | 'Medium' | 'Hard'): void {
    this.activeExampleDifficulty.set(diff);
  }

  protected setLanguage(lang: 'cpp' | 'java' | 'ts' | 'python'): void {
    this.activeLanguage.set(lang);
  }

  protected setProblemLanguage(lang: 'cpp' | 'java' | 'python'): void {
    this.problemLanguage.set(lang);
  }

  protected exampleCodeExtension(): string {
    switch (this.activeLanguage()) {
      case 'java':
        return 'java';
      case 'python':
        return 'py';
      case 'ts':
        return 'ts';
      default:
        return 'cpp';
    }
  }

  protected codeExtension(): string {
    return this.problemLanguage() === 'python'
      ? 'py'
      : this.problemLanguage() === 'java'
        ? 'java'
        : 'cpp';
  }

  protected problemCode(problem: Problem): string {
    const language = this.problemLanguage();
    if (language === 'cpp') return problem.code;
    const code = getProblemLanguageSolutionById(problem.id, language);
    if (!code) {
      throw new Error(`Missing ${language} solution for ${problem.id}`);
    }
    return addCodeLineExplanations(code, language);
  }

  protected async copyCode(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copiedToast.set('Code copied to clipboard!');
      setTimeout(() => this.copiedToast.set(null), 2500);
    } catch {
      this.copiedToast.set('Could not copy automatically');
      setTimeout(() => this.copiedToast.set(null), 2500);
    }
  }

  protected toggleSolution(problemId: string): void {
    if (this.expandedProblemId() === problemId) {
      this.expandedProblemId.set(null);
      this.expandedCodeId.set(null);
      return;
    }

    this.expandedProblemId.set(problemId);
    this.expandedCodeId.set(problemId);
  }

  protected toggleProblemCode(problemId: string): void {
    this.expandedCodeId.update((current) => (current === problemId ? null : problemId));
  }

  protected toggleComplete(problemId: string): void {
    this.completedIds.update((current) => {
      const next = new Set(current);
      if (next.has(problemId)) {
        next.delete(problemId);
      } else {
        next.add(problemId);
      }
      localStorage.setItem('pattern-prep-progress', JSON.stringify([...next]));
      return next;
    });
  }

  protected isCompleted(problemId: string): boolean {
    return this.completedIds().has(problemId);
  }

  protected scrollToPractice(): void {
    document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' });
  }

  protected toggleExample(): void {
    this.isExampleOpen.update((open) => !open);
  }

  protected toggleRealWorldExample(): void {
    this.isRealWorldExampleOpen.update((open) => !open);
    this.isTopicGuideOpen.set(true);
  }

  protected toggleTopicGuide(): void {
    this.isTopicGuideOpen.update((open) => !open);
  }

  protected toggleCheatSheet(): void {
    const dialog = this.cheatSheetDialog().nativeElement;
    if (dialog.open) {
      dialog.close();
      return;
    }

    dialog.showModal();
    this.isCheatSheetOpen.set(true);
  }

  protected closeCheatSheet(): void {
    const dialog = this.cheatSheetDialog().nativeElement;
    if (dialog.open) dialog.close();
    this.isCheatSheetOpen.set(false);
  }

  protected onCheatSheetClosed(): void {
    this.isCheatSheetOpen.set(false);
  }

  protected closeCheatSheetOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeCheatSheet();
  }

  protected toggleTheme(): void {
    const next = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(next);
    this.applyTheme(next);
    localStorage.setItem('pattern-prep-theme', next);
  }

  private applyTheme(theme: 'light' | 'dark'): void {
    document.documentElement.dataset['theme'] = theme;
    document.documentElement.style.colorScheme = theme;
  }

  private loadTheme(): 'light' | 'dark' {
    try {
      return localStorage.getItem('pattern-prep-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  }

  private loadProgress(): Set<string> {
    try {
      const stored = localStorage.getItem('pattern-prep-progress');
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      return new Set(
        Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [],
      );
    } catch {
      return new Set<string>();
    }
  }

  private loadBookmarks(): Set<string> {
    try {
      const stored = localStorage.getItem('pattern-prep-bookmarks');
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      return new Set(
        Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [],
      );
    } catch {
      return new Set<string>();
    }
  }

  private loadCourseProgress(): CourseProgressMap {
    try {
      const stored = localStorage.getItem('dsa-course-progress');
      const parsed: unknown = stored ? JSON.parse(stored) : {};
      if (!parsed || typeof parsed !== 'object') return {};
      return parsed as CourseProgressMap;
    } catch {
      return {};
    }
  }

  private saveCourseProgress(map: CourseProgressMap): void {
    try {
      localStorage.setItem('dsa-course-progress', JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }

  private initialLessonForCourse(courseId: LearningCourseId | null): number {
    if (!courseId) return 1;
    const saved = this.courseProgressMap()[courseId]?.lastLesson;
    const max = LEARNING_COURSES[courseId].videoIds.length;
    if (typeof saved === 'number' && Number.isFinite(saved)) {
      return Math.max(1, Math.min(max, Math.floor(saved)));
    }
    return 1;
  }

  private updateCourseProgress(
    progressKey: string,
    updater: (current: CourseProgressEntry) => CourseProgressEntry,
  ): void {
    this.courseProgressMap.update((current) => {
      const existing = current[progressKey] ?? { lastLesson: 1, watchedLessons: [] };
      const next: CourseProgressMap = {
        ...current,
        [progressKey]: updater(existing),
      };
      this.saveCourseProgress(next);
      return next;
    });
  }

  private loadIdeLayout(): IdeLayoutMode {
    try {
      return localStorage.getItem('dsa-ide-layout') === 'stacked' ? 'stacked' : 'side-by-side';
    } catch {
      return 'side-by-side';
    }
  }
}
