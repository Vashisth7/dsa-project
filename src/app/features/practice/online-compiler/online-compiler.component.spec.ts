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
});
