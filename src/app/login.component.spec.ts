import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { LoginComponent } from './login.component';

const LOGIN_ENDPOINT = 'https://api.freeprojectapi.com/api/JWT/login';

describe('LoginComponent', () => {
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('shows required, email-format, and minimum-password validation', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    fixture.componentInstance['submitLogin']();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('#login-email-error')?.textContent).toContain(
      'Enter your email address',
    );
    expect(element.querySelector('#login-password-error')?.textContent).toContain(
      'Enter your password',
    );
    httpTestingController.expectNone(LOGIN_ENDPOINT);

    fixture.componentInstance.loginForm.setValue({
      email: 'not-an-email',
      password: 'short',
    });
    fixture.componentInstance['submitLogin']();
    fixture.detectChanges();

    expect(element.querySelector('#login-email-error')?.textContent).toContain(
      'Enter a valid email address',
    );
    expect(element.querySelector('#login-password-error')?.textContent).toContain(
      'at least 8 characters',
    );
    httpTestingController.expectNone(LOGIN_ENDPOINT);
  });

  it('toggles password visibility and displays the matching accessible label', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const toggle = element.querySelector<HTMLButtonElement>('.password-visibility-button')!;
    expect(element.querySelector<HTMLInputElement>('#login-password')?.type).toBe('password');
    expect(toggle.getAttribute('aria-label')).toBe('Show password');

    toggle.click();
    fixture.detectChanges();

    expect(element.querySelector<HTMLInputElement>('#login-password')?.type).toBe('text');
    expect(toggle.getAttribute('aria-label')).toBe('Hide password');
  });

  it('posts valid credentials to the configured API and reports success', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    fixture.componentInstance.loginForm.setValue({
      email: 'learner@example.com',
      password: 'vashu1234',
    });

    fixture.componentInstance['submitLogin']();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.button-spinner')).not.toBeNull();
    const request = httpTestingController.expectOne(LOGIN_ENDPOINT);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      email: 'learner@example.com',
      password: 'vashu1234',
    });

    request.flush({ message: 'Authenticated' });
    fixture.detectChanges();

    expect(element.querySelector('.form-success')?.textContent).toContain('Login successful');
    expect(fixture.componentInstance.loginForm.controls.password.value).toBe('');
  });

  it('shows API errors and leaves credentials available for correction', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    fixture.componentInstance.loginForm.setValue({
      email: 'learner@example.com',
      password: 'vashu1234',
    });
    fixture.componentInstance['submitLogin']();

    httpTestingController
      .expectOne(LOGIN_ENDPOINT)
      .flush({ title: 'Invalid credentials' }, { status: 401, statusText: 'Unauthorized' });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.form-error')?.textContent).toContain('Invalid credentials');
    expect(fixture.componentInstance.loginForm.controls.password.value).toBe('vashu1234');
  });

  it('shows a useful message when the API returns a generic unauthorized response', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    fixture.componentInstance.loginForm.setValue({
      email: 'learner@example.com',
      password: 'vashu1234',
    });
    fixture.componentInstance['submitLogin']();

    httpTestingController
      .expectOne(LOGIN_ENDPOINT)
      .flush({ title: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.form-error')?.textContent).toContain(
      'Email or password is incorrect.',
    );
  });
});
