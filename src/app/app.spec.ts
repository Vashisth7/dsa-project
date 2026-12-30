import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { App } from './app';
import { TOPICS } from './data/dsa-data';
import { JAVA_WORKED_EXAMPLES } from './data/java-worked-examples';
import { getProblemLanguageSolutionById } from './data/problem-language-solutions';
import { addCodeLineExplanations } from './data/problem-solutions';
import { CPP_COURSE_VIDEO_IDS, JAVA_COURSE_VIDEO_IDS } from './data/learning-course-videos';
import { MemoryWalkthroughComponent } from './features/practice/memory-walkthrough/memory-walkthrough.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
    });
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideRouter(routes)],
    }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the search-first language roadmap landing page', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('#home-title')?.textContent).toContain('Learn by doing.');
    expect(element.querySelector('.home-hero-copy')?.textContent).toContain(
      'Solve real interview problems',
    );
    expect(element.querySelector('.brand')?.textContent).toContain('DSA with Vashisth');
    expect(
      element.querySelector<HTMLInputElement>('.global-search input')?.placeholder,
    ).toBe('Search topics, languages, problems...');
    expect(element.querySelectorAll('.language-card')).toHaveLength(4);
    expect(element.querySelectorAll('.language-logo img')).toHaveLength(4);
    expect(element.querySelectorAll('.language-progress[role="progressbar"]')).toHaveLength(4);
    expect(element.querySelectorAll('.pattern-chip')).toHaveLength(8);
    expect(element.querySelectorAll('.problem-card')).toHaveLength(0);
    expect(element.querySelector('#learn')).not.toBeNull();
    expect(element.querySelector('#about')).not.toBeNull();
  });

  it('shows language progress states and featured DSA patterns', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('.language-node[data-status="completed"]')).toHaveLength(1);
    expect(element.querySelectorAll('.language-node[data-status="current"]')).toHaveLength(1);
    expect(element.querySelectorAll('.language-node[data-status="upcoming"]')).toHaveLength(2);
    expect(element.querySelector('.patterns-count')?.textContent).toContain('47');
    expect(
      Array.from(element.querySelectorAll('.pattern-chip')).map((chip) =>
        chip.querySelector('span')?.textContent?.trim(),
      ),
    ).toEqual([
      'Arrays',
      'Strings',
      'Trees',
      'Graphs',
      'DP',
      'Sliding Window',
      'Two Pointers',
      'Backtracking',
    ]);
  });

  it('keeps long topic guides collapsed until requested', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    fixture.componentInstance['selectTopic']('arrays', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('#topic-guide-content')).toBeNull();
    const guideToggle = element.querySelector<HTMLButtonElement>('.guide-expand-toggle');
    expect(guideToggle?.textContent).toContain('Read guide');
    guideToggle?.click();
    fixture.detectChanges();
    expect(element.querySelector('#topic-guide-content')).not.toBeNull();
    expect(element.querySelector('dsa-learning-walkthrough')?.textContent).toContain(
      'Follow Arrays step by step',
    );
    expect(guideToggle?.getAttribute('aria-expanded')).toBe('true');
  });

  it('provides a clear navigation bar with valid homepage and roadmap targets', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('.top-nav .nav-link')).toHaveLength(7);
    expect(element.querySelector('#roadmap')).toBeNull();
    expect(element.querySelector('#about')).toBeNull();
    expect(element.querySelector<HTMLButtonElement>('.login-button')?.textContent).toContain(
      'Sign in',
    );
    for (const id of ['learn', 'patterns', 'placement-tracks']) {
      expect(element.querySelector(`#${id}`)).not.toBeNull();
    }
  });

  it('opens the practice section when Practice is selected in the navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const practiceLink = Array.from(element.querySelectorAll<HTMLAnchorElement>('.top-nav .nav-link'))
      .find((link) => link.textContent?.trim() === 'Practice');

    practiceLink?.click();
    fixture.detectChanges();

    expect(element.querySelector('#practice')).not.toBeNull();
    expect(element.querySelector('.practice-section h1')?.textContent).toContain('Practice Coding');
    expect(element.querySelector('.topic-picker select')).not.toBeNull();
    expect(practiceLink?.getAttribute('aria-current')).toBe('location');
  });

  it('explains the project and opens the About section from the header', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const app = fixture.componentInstance;
    const element = fixture.nativeElement as HTMLElement;
    const aboutLink = element.querySelector<HTMLAnchorElement>('.about-link');

    expect(aboutLink?.getAttribute('href')).toBe('#about');
    expect(element.querySelector('#about-title')?.textContent).toContain('DSA with Vashisth');
    expect(element.querySelector('.about-copy')?.textContent).toContain(
      'beginner-friendly learning hub for data structures and algorithms',
    );
    expect(element.querySelectorAll('.about-features li')).toHaveLength(4);
    expect(element.querySelector('.about-stats')?.textContent).toContain('language tracks');

    vi.stubGlobal('requestAnimationFrame', vi.fn());
    app['openSection']('about');
    fixture.detectChanges();
    expect(app['activeSection']()).toBe('about');
    expect(aboutLink?.getAttribute('aria-current')).toBe('location');
  });

  it('opens the compact mobile search control', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.mobile-search-toggle')?.click();
    fixture.detectChanges();

    expect(element.querySelector('.global-search')?.classList.contains('mobile-open')).toBe(true);
    expect(element.querySelector<HTMLInputElement>('.global-search input')).not.toBeNull();
  });

  it('opens and closes the cheat sheet as a native modal dialog', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const dialog = element.querySelector<HTMLDialogElement>('#cheat-sheet-dialog')!;
    const showModal = vi.fn(() => dialog.setAttribute('open', ''));
    const close = vi.fn(() => {
      dialog.removeAttribute('open');
      dialog.dispatchEvent(new Event('close'));
    });
    Object.defineProperties(dialog, {
      showModal: { configurable: true, value: showModal },
      close: { configurable: true, value: close },
    });

    element.querySelector<HTMLButtonElement>('.cheat-sheet-btn')?.click();
    fixture.detectChanges();
    expect(showModal).toHaveBeenCalledOnce();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(element.querySelector('.cheat-sheet-btn')?.getAttribute('aria-expanded')).toBe('true');

    element.querySelector<HTMLButtonElement>('.close-drawer-btn')?.click();
    fixture.detectChanges();
    expect(close).toHaveBeenCalledOnce();
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(element.querySelector('.cheat-sheet-btn')?.getAttribute('aria-expanded')).toBe('false');
  });

  it('navigates to the dedicated sign-in page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLAnchorElement>('.login-button')?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(window.location.pathname).toBe('/login');
    expect(element.querySelector('.app-hidden-for-login')).not.toBeNull();
    const loginPage = element.querySelector('app-login');
    expect(loginPage).not.toBeNull();
    expect(element.querySelector('.page-shell')?.contains(loginPage)).toBe(false);

    window.history.replaceState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    await fixture.whenStable();
  });

  it('removes the Two Sum lab and keeps the remaining navigation targets valid', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('#visualizer-lab')).toBeNull();
    expect(element.querySelector('.secondary-button')).toBeNull();
    expect(element.querySelectorAll('a[href="#visualizer-lab"]')).toHaveLength(0);
    expect(element.querySelector('.sidebar-navigation')).toBeNull();
    expect(element.querySelector('.mobile-quick-dock')).toBeNull();
  });

  it('opens a curriculum topic and changes it from the topic dropdown', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const app = fixture.componentInstance;
    app['startPracticeTrack']('dsa');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(app['currentView']()).toBe('topic');
    const topicPicker = element.querySelector<HTMLSelectElement>('.topic-picker select')!;
    topicPicker.value = 'strings';
    topicPicker.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();

    expect(app['activeTopicId']()).toBe('strings');
    expect(element.querySelector('.lesson-intro h3')?.textContent).toContain('Strings');
    expect(topicPicker.value).toBe('strings');
    expect(element.querySelectorAll('.problem-card')).toHaveLength(15);
  });

  it('starts the selected language track and reveals its practice questions', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const javaCard = Array.from(element.querySelectorAll<HTMLButtonElement>('.language-card')).find(
      (card) => card.getAttribute('aria-label')?.includes('Java'),
    );
    javaCard?.click();
    fixture.detectChanges();

    expect(fixture.componentInstance['practiceStarted']()).toBe(true);
    expect(fixture.componentInstance['problemLanguage']()).toBe('java');
    expect(element.querySelectorAll('.language-card')).toHaveLength(0);
    expect(element.querySelectorAll('.problem-card')).toHaveLength(15);
  });

  it('shows difficulty totals for the current topic or search scope', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const app = fixture.componentInstance;
    expect(app['problemCounts']().all).toBe(15);

    app['selectTopic']('strings', false);
    fixture.detectChanges();
    const strings = TOPICS.find((topic) => topic.id === 'strings')!;
    expect(app['problemCounts']().all).toBe(strings.problems.length);
    expect(app['problemCounts']().easy).toBe(
      strings.problems.filter((problem) => problem.difficulty === 'Easy').length,
    );
    expect(fixture.nativeElement.textContent).toContain('All levels (15)');

    app['searchTerm'].set('Two Sum');
    expect(app['problemCounts']().all).toBe(app['visibleProblems']().length);
  });

  it('clears search and difficulty filters from the empty state', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const app = fixture.componentInstance;
    app['searchTerm'].set('no matching problem');
    app['setDifficultyFilterValue']('Hard');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.empty-state')).not.toBeNull();
    element.querySelector<HTMLButtonElement>('.empty-state button')?.click();
    fixture.detectChanges();

    expect(app['searchTerm']()).toBe('');
    expect(app['difficultyFilter']()).toBe('All levels');
    expect(app['visibleProblems']()).toHaveLength(15);
  });

  it('provides 15 solution outlines for each of the 12 topics', () => {
    expect(TOPICS).toHaveLength(12);
    expect(TOPICS.every((topic) => topic.problems.length === 15)).toBe(true);
    expect(
      TOPICS.every((topic) =>
        topic.problems.every(
          (problem) =>
            problem.approach.length > 0 &&
            problem.explanation.length > problem.approach.length &&
            problem.code.includes('#include <iostream>') &&
            problem.code.includes('int main()'),
        ),
      ),
    ).toBe(true);
  });

  it('provides clear explanations and detailed real-world examples for every topic', () => {
    expect(
      TOPICS.every(
        (topic) =>
          topic.simpleExplanation.length > 0 &&
          topic.realWorldExample.split(/\s+/).length >= 45 &&
          topic.learningGuide.scenario.length > 0 &&
          topic.learningGuide.intuition.length > 0 &&
          topic.learningGuide.aha.length > 0 &&
          topic.learningGuide.traceSteps.length >= 2 &&
          topic.learningGuide.realWorldSteps.length >= 2,
      ),
    ).toBe(true);

    for (const topic of TOPICS) {
      for (const example of topic.examples) {
        expect(example.javaCode).toContain('public static void main');
        expect(example.javaCode).not.toContain('//');
        expect(example.pythonCode).toContain('print(');
      }
    }
  });

  it('shows line-by-line explanations for Java and Python worked examples', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const app = fixture.componentInstance;
    app['selectTopic']('arrays', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.view-code-toggle')?.click();
    app['setLanguage']('python');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(element.querySelector('.code-window')).not.toBeNull();
    expect(app['activeCode']().match(/^\s*two_sum\(\[/gm)).toHaveLength(1);
    expect(element.querySelector('.explanation-pane')?.textContent).toContain(
      'Define the function that solves this problem.',
    );

    app['setLanguage']('java');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(app['activeCode']()).toContain('public class TwoSum');
    expect(element.querySelector('.explanation-pane')?.textContent).toContain(
      'Start the Java program with its example input.',
    );
  });

  it('opens and steps through the C++ DSA playlist from the homepage', () => {
    window.history.replaceState({}, '', '/');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const courseCard = element.querySelector<HTMLAnchorElement>('.cpp-learning-card[href="/learn/cpp"]');
    expect(element.querySelectorAll('.cpp-learning-card')).toHaveLength(3);
    expect(courseCard?.textContent).toContain('Apna College');

    courseCard?.click();
    fixture.detectChanges();

    expect(window.location.pathname).toBe('/learn/cpp');
    expect(element.querySelector('#cpp-course-title')?.textContent).toContain('Learn C++ & DSA');
    expect(element.querySelector('.cpp-course-details')?.textContent).toContain('144');
    expect(element.querySelector('.video-loading')?.textContent).toContain('Loading video');
    const player = element.querySelector<HTMLIFrameElement>('.cpp-playlist-player iframe')!;
    expect(player.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${CPP_COURSE_VIDEO_IDS[0]}`,
    );
    player.dispatchEvent(new Event('load'));
    fixture.detectChanges();
    expect(element.querySelector('.video-loading')).toBeNull();
    expect(element.querySelector('.cpp-course-player-controls')?.textContent).toContain('Next: Video 2');
    expect(element.querySelector('.cpp-course-outline')).toBeNull();
    expect(element.querySelectorAll('.cpp-course-chapter')).toHaveLength(0);

    element.querySelector<HTMLButtonElement>('.cpp-course-player-controls button:last-child')?.click();
    fixture.detectChanges();
    expect(player.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${CPP_COURSE_VIDEO_IDS[1]}`,
    );
    expect(element.querySelector('.cpp-course-player-controls')?.textContent).toContain('Video 2 of 144');

    element.querySelector<HTMLButtonElement>('.cpp-course-player-controls button:first-child')?.click();
    fixture.detectChanges();
    expect(player.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${CPP_COURSE_VIDEO_IDS[0]}`,
    );
    expect(element.querySelector('.cpp-course-player-controls')?.textContent).toContain('Video 1 of 144');

    window.history.replaceState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    fixture.detectChanges();
    expect(element.querySelector('#home-title')).not.toBeNull();
    expect(element.querySelector('#cpp-course-title')).toBeNull();
  });

  it('opens the CodeHelp Java playlist and Python DSA video in embedded players', () => {
    window.history.replaceState({}, '', '/');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLAnchorElement>('.cpp-learning-card[href="/learn/java"]')?.click();
    fixture.detectChanges();
    expect(window.location.pathname).toBe('/learn/java');
    expect(element.querySelector('#cpp-course-title')?.textContent).toContain('Learn Java & DSA');
    expect(element.querySelector('.hero-eyebrow')?.textContent).toContain('CodeHelp by Babbar');
    const javaPlayer = element.querySelector<HTMLIFrameElement>('.cpp-playlist-player iframe')!;
    expect(javaPlayer.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${JAVA_COURSE_VIDEO_IDS[0]}`,
    );
    expect(element.querySelector('.cpp-course-player-controls')?.textContent)
      .toContain(`Video 1 of ${JAVA_COURSE_VIDEO_IDS.length}`);
    expect(element.querySelectorAll('.cpp-course-page a[target="_blank"]')).toHaveLength(0);
    expect(element.querySelector('.cpp-course-outline')).toBeNull();
    expect(element.querySelectorAll('.cpp-course-chapter')).toHaveLength(0);
    expect(element.querySelectorAll('.cpp-course-lesson-btn')).toHaveLength(0);
    expect(element.querySelector('.cpp-course-active-lesson')?.textContent).toContain('Video 1');
    expect(javaPlayer.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${JAVA_COURSE_VIDEO_IDS[0]}`,
    );

    element.querySelector<HTMLButtonElement>('.cpp-course-player-controls button:last-child')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.cpp-course-player-controls')?.textContent)
      .toContain(`Video 2 of ${JAVA_COURSE_VIDEO_IDS.length}`);
    expect(javaPlayer.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${JAVA_COURSE_VIDEO_IDS[1]}`,
    );

    element.querySelector<HTMLButtonElement>('.cpp-course-player-controls button:first-child')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.cpp-course-player-controls')?.textContent)
      .toContain(`Video 1 of ${JAVA_COURSE_VIDEO_IDS.length}`);
    expect(javaPlayer.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${JAVA_COURSE_VIDEO_IDS[0]}`,
    );

    const nextButton = element.querySelector<HTMLButtonElement>(
      '.cpp-course-player-controls button:last-child',
    )!;
    for (let lesson = 1; lesson < JAVA_COURSE_VIDEO_IDS.length; lesson++) {
      nextButton.click();
      fixture.detectChanges();
    }
    expect(element.querySelector('.cpp-course-player-controls')?.textContent)
      .toContain(`Video ${JAVA_COURSE_VIDEO_IDS.length} of ${JAVA_COURSE_VIDEO_IDS.length}`);
    expect(javaPlayer.getAttribute('src')).toBe(
      `https://www.youtube-nocookie.com/embed/${JAVA_COURSE_VIDEO_IDS[JAVA_COURSE_VIDEO_IDS.length - 1]}`,
    );
    expect(element.querySelector<HTMLButtonElement>('.cpp-course-player-controls button:last-child')?.disabled)
      .toBe(true);

    window.history.replaceState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    fixture.detectChanges();
    element.querySelector<HTMLAnchorElement>('.cpp-learning-card[href="/learn/python"]')?.click();
    fixture.detectChanges();
    expect(window.location.pathname).toBe('/learn/python');
    expect(element.querySelector('#cpp-course-title')?.textContent).toContain('DSA in Python');
    expect(element.querySelector<HTMLIFrameElement>('.cpp-playlist-player iframe')?.getAttribute('src'))
      .toBe('https://www.youtube-nocookie.com/embed/mj4kU-XDI3I');
    expect(element.querySelector('.cpp-course-player-controls')).toBeNull();

    window.history.replaceState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    fixture.detectChanges();
  });

  it('animates the Two Sum memory state through lookup and result frames', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    fixture.componentInstance['selectTopic']('arrays', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const twoSum = Array.from(element.querySelectorAll<HTMLElement>('.problem-card')).find(
      (card) => card.querySelector('h4')?.textContent?.includes('Two Sum'),
    );
    twoSum?.querySelector<HTMLButtonElement>('.solution-button')?.click();
    fixture.detectChanges();

    const questionGuide = twoSum?.querySelector('dsa-learning-walkthrough');
    expect(questionGuide?.textContent).toContain('How Two Sum works');
    expect(questionGuide?.textContent).toContain('Understand the goal');
    questionGuide
      ?.querySelector<HTMLButtonElement>('.walkthrough-controls button:last-child')
      ?.click();
    fixture.detectChanges();
    expect(questionGuide?.textContent).toContain('Choose the pattern');

    const walkthrough = element.querySelector('dsa-memory-walkthrough');
    expect(walkthrough?.textContent).toContain('How Two Sum works in memory');
    expect(walkthrough?.textContent).toContain('ARRAY · nums');
    expect(walkthrough?.textContent).toContain('Create the lookup table');

    walkthrough?.querySelectorAll<HTMLButtonElement>('.step-controls .walkthrough-button')[2].click();
    fixture.detectChanges();
    expect(walkthrough?.textContent).toContain('Read index 0');
    expect(walkthrough?.textContent).toContain('2 → 0');

    walkthrough?.querySelectorAll<HTMLButtonElement>('.step-controls .walkthrough-button')[2].click();
    fixture.detectChanges();
    expect(walkthrough?.textContent).toContain('Read index 1');
    expect(walkthrough?.querySelector('.memory-registers')?.textContent).toContain(
      'complement 2',
    );

    walkthrough?.querySelectorAll<HTMLButtonElement>('.step-controls .walkthrough-button')[2].click();
    fixture.detectChanges();
    expect(walkthrough?.textContent).toContain('Return the answer');
    expect(walkthrough?.textContent).toContain('[0, 1]');
  });

  it('shows concrete binary-search and flood-fill memory states', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app['searchTerm'].set('Binary Search');
    app['practiceStarted'].set(true);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const binaryCard = Array.from(element.querySelectorAll<HTMLElement>('.problem-card')).find(
      (card) => card.querySelector('h4')?.textContent?.trim() === 'Binary Search',
    );
    binaryCard?.querySelector<HTMLButtonElement>('.solution-button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('dsa-memory-walkthrough')?.textContent).toContain(
      'nums[mid]: 3',
    );
    expect(element.querySelector('dsa-memory-walkthrough .memory-cell.active')?.textContent).toContain(
      '3',
    );

    app['searchTerm'].set('Flood Fill');
    fixture.detectChanges();
    const floodFillCard = Array.from(element.querySelectorAll<HTMLElement>('.problem-card')).find(
      (card) => card.querySelector('h4')?.textContent?.trim() === 'Flood Fill',
    );
    floodFillCard?.querySelector<HTMLButtonElement>('.solution-button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('dsa-memory-walkthrough')?.textContent).toContain(
      'Initialize the queue',
    );
    expect(element.querySelectorAll('dsa-memory-walkthrough .grid-cell')).toHaveLength(9);
  });

  it('renders and advances a visual walkthrough for all 180 questions', () => {
    const fixture = TestBed.createComponent(MemoryWalkthroughComponent);
    let questionCount = 0;

    for (const topic of TOPICS) {
      for (const problem of topic.problems) {
        questionCount++;
        fixture.componentRef.setInput('topic', topic);
        fixture.componentRef.setInput('problem', problem);
        fixture.detectChanges();

        const element = fixture.nativeElement as HTMLElement;
        const walkthrough = element.querySelector<HTMLElement>('.memory-walkthrough');
        expect(walkthrough?.querySelector('h5')?.textContent).toContain(problem.title);
        expect(walkthrough?.querySelector('.walkthrough-step-count')?.textContent).toMatch(
          /^STEP 1 \/ [3-4]$/,
        );
        expect(
          walkthrough?.querySelector('.memory-diagram, .memory-array, .memory-grid'),
        ).not.toBeNull();

        walkthrough?.querySelector<HTMLButtonElement>('.step-controls .walkthrough-button:last-child')?.click();
        fixture.detectChanges();
        expect(walkthrough?.querySelector('.walkthrough-step-count')?.textContent).toMatch(
          /^STEP 2 \/ [3-4]$/,
        );
      }
    }

    expect(questionCount).toBe(180);
    fixture.destroy();
  });

  it('adds explanations to Java and Python code for every topic and problem', () => {
    for (const topic of TOPICS) {
      for (const problem of topic.problems) {
        for (const language of ['java', 'python'] as const) {
          const code = getProblemLanguageSolutionById(problem.id, language);
          if (!code) throw new Error(`Missing ${language} solution for ${problem.id}`);

          const sourceLines = code.split('\n');
          const explained = addCodeLineExplanations(code, language).split('\n');
          expect(explained).toHaveLength(code.split('\n').length);
          sourceLines.forEach((line, index) => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith(language === 'python' ? '#' : '//')) return;
            expect(explained[index]).toContain(language === 'python' ? ' # ' : ' // ');
          });
        }
      }

      for (const example of topic.examples) {
        const explainedPython = addCodeLineExplanations(example.pythonCode, 'python');
        expect(explainedPython).toContain(' # ');
        if (example.javaCode) {
          expect(addCodeLineExplanations(example.javaCode, 'java')).toContain(' // ');
        }
      }
    }
  });

  it('adds a concise inline explanation to every displayed C++ solution line', () => {
    for (const topic of TOPICS) {
      for (const problem of topic.problems) {
        const codeLines = problem.code.split('\n').filter((line) => line.trim());
        expect(codeLines.every((line) => line.includes('//'))).toBe(true);
      }
    }
  });

  it('provides structured step-by-step guidance for each problem', () => {
    expect(
      TOPICS.every((topic) =>
        topic.problems.every(
          (problem) =>
            problem.explanationSteps.length === 4 &&
            problem.explanationSteps.every((step) => step.title && step.detail),
        ),
      ),
    ).toBe(true);
  });

  it('provides standalone Java and Python examples for all 180 problems', () => {
    let problemCount = 0;
    for (const topic of TOPICS) {
      for (const problem of topic.problems) {
        problemCount++;
        const java = getProblemLanguageSolutionById(problem.id, 'java');
        const python = getProblemLanguageSolutionById(problem.id, 'python');
        if (!java || !python) {
          throw new Error(`Missing language solution for ${problem.id}`);
        }
        expect(java).toMatch(/public class [A-Za-z][A-Za-z0-9]* \{/);
        expect(java).toContain('public static void main(String[] args)');
        expect(python).toContain('print(');
        expect(python).toMatch(/^def [a-z0-9_]+\(/m);
        expect(python).not.toContain('if __name__');
      }
    }
    expect(problemCount).toBe(180);
  });

  it('provides a standalone C++ example and explanation for every topic', () => {
    expect(
      TOPICS.every(
        (topic) =>
          topic.exampleCode.includes('#include <iostream>') &&
          topic.exampleCode.includes('int main()') &&
          topic.exampleExplanation.length > 0,
      ),
    ).toBe(true);
  });

  it('shows a problem solution when requested', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    fixture.componentInstance['selectTopic']('arrays', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const solutionButton = element.querySelector<HTMLButtonElement>('.solution-button');
    solutionButton?.click();
    fixture.detectChanges();

    expect(element.querySelector('.solution-panel')?.textContent).toContain('Store each value');
  });

  it('opens a complete C++ solution from a problem card', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    fixture.componentInstance['selectTopic']('arrays', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.solution-button')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(element.querySelector('.solution-columns')).not.toBeNull();
    expect(element.querySelector('.solution-explanation')).not.toBeNull();
    expect(element.querySelector('.solution-code-column')).not.toBeNull();
    expect(element.querySelector('.problem-code-window')).not.toBeNull();
    expect(element.querySelector('.problem-code-window code')?.textContent).toContain(
      'unordered_map<int,int> seen',
    );
    expect(element.querySelector('.solution-panel')?.textContent).toContain(
      'QUESTION WALKTHROUGH',
    );
    expect(element.querySelector('.solution-panel')?.textContent).toContain(
      'Why does this approach work?',
    );

    element.querySelectorAll<HTMLButtonElement>('.problem-language-tabs .lang-pill')[1].click();
    fixture.detectChanges();
    expect(element.querySelector('.problem-code-window code')?.textContent).toContain(
      'public class TwoSum',
    );
    expect(element.querySelector('.problem-code-window .explanation-pane')).not.toBeNull();
    expect(element.querySelector('.problem-code-window .explanation-pane')?.textContent).toContain(
      'Start the Java program',
    );

    element.querySelectorAll<HTMLButtonElement>('.problem-language-tabs .lang-pill')[2].click();
    fixture.detectChanges();
    expect(element.querySelector('.problem-code-window code')?.textContent).toContain(
      'def two_sum(',
    );
    expect(element.querySelector('.problem-code-window .explanation-pane')).not.toBeNull();
    expect(element.querySelector('.problem-code-window .explanation-pane')?.textContent).toContain(
      'Define the function',
    );
  });

  it('shows the current topic C++ example and switches color themes', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    fixture.componentInstance['selectTopic']('arrays', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.view-code-toggle')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.code-window code')?.textContent).toContain('twoSum');

    element.querySelector<HTMLButtonElement>('.theme-toggle')?.click();
    expect(document.documentElement.dataset['theme']).toBe('light');
    element.querySelector<HTMLButtonElement>('.theme-toggle')?.click();
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('opens the current topic real-world example', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    fixture.componentInstance['selectTopic']('arrays', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.guide-example-toggle')?.click();
    fixture.detectChanges();

    expect(element.querySelector('.guide-real-world')?.textContent).toContain(
      'Best Time to Buy and Sell Stock',
    );
    expect(element.querySelector('.guide-example-toggle')?.getAttribute('aria-expanded')).toBe(
      'true',
    );
    expect(element.querySelector('.guide-example-toggle')?.getAttribute('aria-controls')).toBe(
      element.querySelector('.guide-real-world')?.id,
    );
    expect(element.querySelector('.guide-real-world')?.textContent).toContain('Day 5');
    expect(element.querySelector('.example-approach-box')?.textContent).toContain(
      'Pattern to remember',
    );
  });

  it('provides Easy, Medium, and Hard worked examples for all 12 topics', () => {
    expect(TOPICS).toHaveLength(12);
    expect(
      TOPICS.every(
        (t) =>
          t.examples.length === 3 &&
          t.examples.some((e) => e.difficulty === 'Easy') &&
          t.examples.some((e) => e.difficulty === 'Medium') &&
          t.examples.some((e) => e.difficulty === 'Hard'),
      ),
    ).toBe(true);
  });

  it('provides runnable Java examples for every topic and difficulty', () => {
    expect(
      TOPICS.every(
        (topic) =>
          topic.examples.length === 3 &&
          topic.examples.every((example) => {
            const java =
              JAVA_WORKED_EXAMPLES[topic.id as keyof typeof JAVA_WORKED_EXAMPLES]?.[
                example.difficulty
              ];
            return java?.includes('public static void main') && /System\.out\.print/.test(java);
          }),
      ),
    ).toBe(true);
  });

  it('filters problem list by difficulty', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const app = fixture.componentInstance;
    app['setDifficultyFilterValue']('Easy');
    fixture.detectChanges();

    const visible = app['visibleProblems']();
    expect(visible.length).toBeGreaterThan(0);
    expect(visible.every((item) => item.problem.difficulty === 'Easy')).toBe(true);
  });

  it('focuses search with the Ctrl+K shortcut', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const search = element.querySelector<HTMLInputElement>('.global-search input')!;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
    expect(document.activeElement).toBe(search);
  });
});
