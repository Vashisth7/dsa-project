import { TestBed } from '@angular/core/testing';
import { OnlineCompilerComponent } from './online-compiler.component';

describe('OnlineCompilerComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnlineCompilerComponent],
    }).compileComponents();
  });

  it('renders an embedded OneCompiler iframe for the selected language', async () => {
    const fixture = TestBed.createComponent(OnlineCompilerComponent);
    fixture.componentRef.setInput('defaultLanguage', 'cpp');
    fixture.componentRef.setInput('theme', 'dark');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.ide-title-group strong')?.textContent?.trim()).toBe('Compiler');
    const iframe = el.querySelector<HTMLIFrameElement>('iframe.ide-iframe');
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute('src')).toContain('https://onecompiler.com/embed/cpp');
    expect(iframe?.getAttribute('src')).toContain('theme=dark');

    const tabs = el.querySelectorAll<HTMLButtonElement>('.ide-lang-btn');
    tabs[1].click();
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();
    const javaIframe = el.querySelector<HTMLIFrameElement>('iframe.ide-iframe');
    expect(javaIframe?.getAttribute('src')).toContain('https://onecompiler.com/embed/java');

    tabs[2].click();
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();
    const pyIframe = el.querySelector<HTMLIFrameElement>('iframe.ide-iframe');
    expect(pyIframe?.getAttribute('src')).toContain('https://onecompiler.com/embed/python');
  });

  it('renders SQL compiler dialects when mode is sql', async () => {
    const fixture = TestBed.createComponent(OnlineCompilerComponent);
    fixture.componentRef.setInput('mode', 'sql');
    fixture.componentRef.setInput('defaultLanguage', 'mysql');
    fixture.componentRef.setInput('theme', 'dark');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.ide-title-group strong')?.textContent?.trim()).toBe('SQL Query Runner');
    const iframe = el.querySelector<HTMLIFrameElement>('iframe.ide-iframe');
    expect(iframe?.getAttribute('src')).toContain('https://onecompiler.com/embed/mysql');
    expect(iframe?.getAttribute('src')).toContain('hideStdin=true');
    expect(iframe?.getAttribute('src')).toContain('hideLanguageSelection=true');
    expect(iframe?.getAttribute('src')).toContain('fontSize=13');

    const tabs = el.querySelectorAll<HTMLButtonElement>('.ide-lang-btn');
    expect(tabs.length).toBe(4);
    tabs[1].click();
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();
    expect(el.querySelector<HTMLIFrameElement>('iframe.ide-iframe')?.getAttribute('src')).toContain(
      'https://onecompiler.com/embed/sqlserver',
    );

    tabs[2].click();
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();
    expect(el.querySelector<HTMLIFrameElement>('iframe.ide-iframe')?.getAttribute('src')).toContain(
      'https://onecompiler.com/embed/postgresql',
    );

    tabs[3].click();
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();
    expect(el.querySelector<HTMLIFrameElement>('iframe.ide-iframe')?.getAttribute('src')).toContain(
      'https://onecompiler.com/embed/sqlite',
    );
  });

  it('emits full-split layout selection when showFullSplit is enabled', () => {
    const fixture = TestBed.createComponent(OnlineCompilerComponent);
    fixture.componentRef.setInput('mode', 'sql');
    fixture.componentRef.setInput('defaultLanguage', 'mysql');
    fixture.componentRef.setInput('showFullSplit', true);
    const emitted: string[] = [];
    fixture.componentInstance.layoutSelected.subscribe((mode) => emitted.push(mode));
    fixture.detectChanges();

    const layoutBtns = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.ide-lay-btn');
    expect(layoutBtns.length).toBe(3);
    layoutBtns[1].click();
    layoutBtns[2].click();
    expect(emitted).toEqual(['full-split', 'stacked']);
  });
});
