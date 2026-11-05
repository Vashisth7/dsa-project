import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { Problem, TOPICS, Topic, WorkedExample } from './dsa-data';
import { addCodeLineExplanations } from './problem-solutions';
import { getProblemLanguageSolutionById } from './problem-language-solutions';
import { CodeExplanationComponent } from './code-explanation.component';
import { MemoryWalkthroughComponent } from './memory-walkthrough.component';

@Component({
  selector: 'app-root',
  imports: [CodeExplanationComponent, MemoryWalkthroughComponent],
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  protected readonly topics = TOPICS;
  protected readonly practiceTracks = [
    {
      id: 'c',
      name: 'C',
      icon: 'C',
      color: 'blue',
      accent: '#659ad2',
      logo: 'https://cdn.simpleicons.org/c/659ad2',
      problemCount: 47,
      status: 'completed',
      description:
        'Solve DSA challenges in C. Reference walkthroughs are available in C++, Java, and Python.',
      language: 'cpp',
    },
    {
      id: 'cpp',
      name: 'C++',
      icon: 'C++',
      color: 'violet',
      accent: '#00599c',
      logo: 'https://cdn.simpleicons.org/cplusplus/00599c',
      problemCount: 47,
      status: 'current',
      description: 'Practice interview patterns with the existing C++17 solutions.',
      language: 'cpp',
    },
    {
      id: 'java',
      name: 'Java',
      icon: 'J',
      color: 'orange',
      accent: '#f89820',
      logo: 'https://cdn.simpleicons.org/java/f89820',
      problemCount: 42,
      status: 'upcoming',
      description: 'Work through the curated problems with Java 17 examples.',
      language: 'java',
    },
    {
      id: 'python',
      name: 'Python',
      icon: 'Py',
      color: 'green',
      accent: '#3776ab',
      logo: 'https://cdn.simpleicons.org/python/3776ab',
      problemCount: 58,
      status: 'upcoming',
      description: 'Build problem-solving fluency with Python 3 examples.',
      language: 'python',
    },
    {
      id: 'dsa',
      name: 'DSA',
      icon: '⌘',
      color: 'pink',
      accent: '#a855f7',
      logo: '',
      problemCount: 47,
      status: 'upcoming',
      description: 'Choose from 12 data-structure and algorithm topics.',
      language: 'cpp',
    },
  ] as const;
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
  protected readonly roadmapPhases = [
    {
      number: 0,
      title: 'Foundations',
      duration: '1 week',
      topics: [
        'Choose one language: C++, Java, Python, or one you already know.',
        'Variables, loops, functions, arrays, and input/output.',
        'Time and space complexity (Big-O) with simple examples.',
        'Recursion basics: factorial and Fibonacci.',
      ],
    },
    {
      number: 1,
      title: 'Arrays and strings',
      duration: '2 weeks',
      topics: [
        'Traversal, reverse, rotate, and frequency count.',
        'Prefix sum, two pointers, and sliding window.',
        'Hashing with hash maps and hash sets.',
        'String problems: palindrome, anagram, and substring.',
      ],
    },
    {
      number: 2,
      title: 'Searching and sorting',
      duration: '1.5 weeks',
      topics: [
        'Linear search and binary search.',
        'Binary search on the answer.',
        'Bubble, selection, and insertion sort.',
        'Merge sort and quick sort.',
      ],
    },
    {
      number: 3,
      title: 'Linked list, stack, and queue',
      duration: '2 weeks',
      topics: [
        'Singly and doubly linked lists: reverse, middle, and merge.',
        'Cycle detection with slow and fast pointers.',
        'Stack: balanced brackets and next greater element.',
        'Queue, deque, and circular queue.',
      ],
    },
    {
      number: 4,
      title: 'Recursion and backtracking',
      duration: '2 weeks',
      topics: [
        'Generate subsets, permutations, and combinations.',
        'Solve N-Queens and Sudoku-style problems.',
      ],
    },
    {
      number: 5,
      title: 'Trees',
      duration: '3 weeks',
      topics: [
        'Binary tree traversals: inorder, preorder, postorder, and level-order.',
        'Height, diameter, and lowest common ancestor.',
        'Binary search trees: insert, search, delete, and validate.',
        'Heap and priority queue for top-K problems; then learn tries.',
      ],
    },
    {
      number: 6,
      title: 'Graphs',
      duration: '3 weeks',
      topics: [
        'Represent graphs with adjacency lists and matrices.',
        'BFS and DFS, including grid problems such as islands and flood fill.',
        'Cycle detection, topological sort, and Union-Find.',
        'Shortest paths with Dijkstra; minimum spanning trees with Kruskal and Prim.',
      ],
    },
    {
      number: 7,
      title: 'Dynamic programming',
      duration: '4 weeks',
      topics: [
        '1D DP: climbing stairs and house robber.',
        '2D and grid DP.',
        'Knapsack and subset sum.',
        'LCS, LIS, and edit distance.',
      ],
    },
    {
      number: 8,
      title: 'Greedy, bits, and intervals',
      duration: '1.5 weeks',
      topics: [
        'Greedy: activity selection and jump game.',
        'Interval problems: merge and insert.',
        'Bit manipulation basics.',
      ],
    },
    {
      number: 9,
      title: 'Revision and mock rounds',
      duration: '2 weeks',
      topics: [
        'Re-solve your weakest topics.',
        'Practice timed mixed sets of 2 to 3 problems.',
        'Run mock interviews.',
      ],
    },
  ];
  protected readonly roadmapStudyLoop = [
    'Learn the concept and dry-run it by hand.',
    'Solve 10 to 20 problems, from easy to medium.',
    'Write a one-page revision note with the pattern and common mistakes.',
    'Revisit the problems after 3 days and again after 2 weeks.',
  ];
  protected readonly currentView = signal<'overview' | 'topic'>('overview');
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

  constructor() {
    this.applyTheme(this.theme());
  }

  ngAfterViewInit(): void {
    const section = this.sectionFromHash();
    if (section === 'learn') return;

    const target = document.getElementById(section);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'instant' });
    }
  }

  @HostListener('window:hashchange')
  protected syncActiveSection(): void {
    this.activeSection.set(this.sectionFromHash());
  }

  @HostListener('window:keydown', ['$event'])
  protected focusSearchOnShortcut(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.isSearchOpen.set(true);
      this.globalSearchInput()?.nativeElement.focus();
    }
  }

  private sectionFromHash(): 'learn' | 'practice' | 'roadmap' | 'about' {
    const section = typeof window === 'undefined' ? '' : window.location.hash.slice(1);
    if (section === 'practice' || section === 'roadmap' || section === 'about') return section;
    return 'learn';
  }

  protected selectTopic(topicId: string, scrollToTop = true): void {
    this.activeTopicId.set(topicId);
    this.currentView.set('topic');
    this.activeSection.set('practice');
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

  protected openSection(id: string): void {
    if (id === 'learn' || id === 'practice' || id === 'roadmap' || id === 'about') {
      this.activeSection.set(id);
    }
    this.currentView.set('overview');
    if (id === 'practice') {
      this.practiceStarted.set(false);
      this.searchTerm.set('');
      this.difficultyFilter.set('All levels');
    }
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
}
