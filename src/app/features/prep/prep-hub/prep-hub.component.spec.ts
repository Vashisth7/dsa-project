import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { PrepHubComponent } from './prep-hub.component';
import { COMPANIES } from '../../../data/company-prep-data';
import { ENTRY_CODING_PROBLEMS } from '../../../data/entry-coding-data';
import { SQL_QUESTIONS } from '../../../data/sql-data';
import { CS_CONCEPTS, QUIZ_QUESTIONS } from '../../../data/cs-fundamentals-data';
import { TOPICS } from '../../../data/dsa-data';

describe('PrepHubComponent', () => {
  beforeEach(async () => {
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
    });
    await TestBed.configureTestingModule({
      imports: [PrepHubComponent],
    }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('has valid cross-references for every company profile', () => {
    const entryIds = new Set(ENTRY_CODING_PROBLEMS.map((p) => p.id));
    const sqlIds = new Set(SQL_QUESTIONS.map((q) => q.id));
    const csIds = new Set(CS_CONCEPTS.map((c) => c.id));
    const dsaById = new Map<string, string>();
    for (const topic of TOPICS) {
      for (const problem of topic.problems) {
        dsaById.set(problem.id, problem.title);
      }
    }

    expect(COMPANIES.length).toBeGreaterThanOrEqual(15);
    expect(COMPANIES.some((c) => c.id === 'epam')).toBe(true);
    expect(CS_CONCEPTS.filter((c) => c.subject === 'os').length).toBeGreaterThanOrEqual(12);
    expect(CS_CONCEPTS.filter((c) => c.subject === 'dbms').length).toBeGreaterThanOrEqual(12);
    expect(CS_CONCEPTS.filter((c) => c.subject === 'networks').length).toBeGreaterThanOrEqual(12);
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(40);
    for (const company of COMPANIES) {
      for (const id of company.entryIds) {
        expect(entryIds.has(id), `Missing entryId ${id} in ${company.id}`).toBe(true);
      }
      for (const id of company.sqlIds) {
        expect(sqlIds.has(id), `Missing sqlId ${id} in ${company.id}`).toBe(true);
      }
      for (const id of company.csIds) {
        expect(csIds.has(id), `Missing csId ${id} in ${company.id}`).toBe(true);
      }
      for (const ref of company.dsaRefs) {
        expect(dsaById.get(ref.problemId), `Mismatch for ${ref.problemId} in ${company.id}`).toBe(
          ref.title,
        );
      }
    }
  });

  it('renders company slider and switches between service-based companies', () => {
    const fixture = TestBed.createComponent(PrepHubComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const pills = element.querySelectorAll<HTMLButtonElement>('.company-pill');
    expect(pills.length).toBe(COMPANIES.length);
    expect(element.querySelector('.company-hero-card h3')?.textContent).toContain('TCS');

    pills[1].click();
    fixture.detectChanges();
    expect(element.querySelector('.company-hero-card h3')?.textContent).toContain('EPAM');
  });

  it('shows entry-level coding solutions in C++, Java, and Python', () => {
    const fixture = TestBed.createComponent(PrepHubComponent);
    fixture.componentRef.setInput('initialTab', 'entry');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Reverse a String');
    expect(element.textContent).toContain('Check String Palindrome');
    expect(element.textContent).toContain('Factorial of a Number');
    expect(element.textContent).toContain('Fibonacci Sequence');
    expect(element.textContent).toContain('Prime Number Check');

    element.querySelector<HTMLButtonElement>('.prep-detail-card .solution-button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.prep-code-window code')?.textContent).toContain('#include <iostream>');

    const langBtns = element.querySelectorAll<HTMLButtonElement>('.prep-code-bar .lang-pill');
    langBtns[1].click();
    fixture.detectChanges();
    expect(element.querySelector('.prep-code-window code')?.textContent).toContain('public class');

    langBtns[2].click();
    fixture.detectChanges();
    expect(element.querySelector('.prep-code-window code')?.textContent).toContain('def ');
  });

  it('renders SQL mastery questions including Nth salary, JOINs, NULLs, procedures, and triggers', () => {
    const fixture = TestBed.createComponent(PrepHubComponent);
    fixture.componentRef.setInput('initialTab', 'sql');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Second, Third & N-th Highest Salary');
    expect(element.textContent).toContain('All SQL JOIN Types Explained');
    expect(element.textContent).toContain('NULL Value Handling in SQL');
    expect(element.textContent).toContain('Stored Procedures');
    expect(element.textContent).toContain('Triggers');

    element.querySelector<HTMLButtonElement>('.prep-detail-card .solution-button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.prep-code-window code')?.textContent).toContain('DENSE_RANK()');
    expect(element.querySelectorAll('.sql-table-box table').length).toBeGreaterThanOrEqual(1);
  });

  it('switches across CS fundamentals subjects (OS, DBMS, Networks, OOP)', () => {
    const fixture = TestBed.createComponent(PrepHubComponent);
    fixture.componentRef.setInput('initialTab', 'cs');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const tabs = element.querySelectorAll<HTMLButtonElement>('.cs-subject-tab');
    expect(tabs).toHaveLength(4);
    expect(element.textContent).toContain('Process vs Thread');

    tabs[1].click();
    fixture.detectChanges();
    expect(element.textContent).toContain('ACID Properties');

    tabs[2].click();
    fixture.detectChanges();
    expect(element.textContent).toContain('OSI Model');

    tabs[3].click();
    fixture.detectChanges();
    expect(element.textContent).toContain('The 4 Pillars of OOP');
  });

  it('runs the interactive Quick Quiz and scores answers', () => {
    const fixture = TestBed.createComponent(PrepHubComponent);
    fixture.componentRef.setInput('initialTab', 'quiz');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain(`Question 1 of ${QUIZ_QUESTIONS.length}`);

    const options = element.querySelectorAll<HTMLButtonElement>('.quiz-option');
    options[QUIZ_QUESTIONS[0].answerIndex].click();
    fixture.detectChanges();
    expect(element.querySelector('.quiz-explanation')?.textContent).toContain('Correct!');
    expect(element.querySelector('.quiz-progress-head strong')?.textContent).toContain('Score: 1');
  });
});
