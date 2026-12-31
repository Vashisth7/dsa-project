import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AuthService } from '../../../core/services/auth.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let httpMock: HttpTestingController;
  let router: Router;
  let authService: AuthService;

  let storage: Map<string, string>;

  beforeEach(async () => {
    storage = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        storage.delete(key);
      },
    });
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    authService = TestBed.inject(AuthService);
  });

  afterEach(() => {
    httpMock.verify();
    vi.unstubAllGlobals();
  });

  it('logs in directly via the ASP.NET Core API, updates auth state, and navigates home', () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    expect(authService.isLoggedIn()).toBe(false);

    component.loginObj.emailId = 'realuser@gmail.com';
    component.loginObj.password = 'secret123';
    component.onLogin();

    const req = httpMock.expectOne('http://localhost:5100/api/User/Login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      emailId: 'realuser@gmail.com',
      password: 'secret123',
    });

    req.flush({
      message: 'Login successful.',
      user: { userId: 1, fullName: 'real_user', emailId: 'realuser@gmail.com' },
      accessToken: 'jwt-test-token',
      refreshToken: 'refresh-test-token',
    });

    expect(component.successMessage()).toBe('Login successful.');
    expect(component.errorMessage()).toBe('');
    expect(component.isSubmitting()).toBe(false);
    expect(authService.isLoggedIn()).toBe(true);
    expect(authService.currentUser()?.emailId).toBe('realuser@gmail.com');
    expect(navigateSpy).toHaveBeenCalledWith(['/']);

    authService.logout();
    httpMock.expectOne('http://localhost:5100/api/User/Logout').flush({ message: 'Logged out.' });
    expect(authService.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('currentUser')).toBeNull();
  });

  it('rejects non-Gmail addresses on sign up', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    component.toggleForm.set(true);
    component.registerObj.fullName = 'unique_user';
    component.registerObj.emailId = 'fake@notgmail.com';
    component.registerObj.password = 'secret123';
    component.confirmPassword = 'secret123';
    component.onRegister();

    expect(component.errorMessage()).toContain('@gmail.com');
  });

  it('shows error when passwords do not match on sign up', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    component.toggleForm.set(true);
    component.registerObj.fullName = 'Test User';
    component.registerObj.emailId = 'testuser1@gmail.com';
    component.registerObj.password = 'secret123';
    component.confirmPassword = 'different';
    component.onRegister();

    expect(component.errorMessage()).toBe('Passwords do not match.');
  });

  it('blocks sign up when username is already taken', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    component.toggleForm.set(true);
    component.registerObj.fullName = 'taken_user';
    component.registerObj.emailId = 'testuser1@gmail.com';
    component.registerObj.password = 'secret123';
    component.confirmPassword = 'secret123';
    component.usernameStatus.set('taken');
    component.usernameMessage.set('That username is already taken.');
    component.onRegister();

    expect(component.errorMessage()).toContain('already taken');
  });

  it('registers a new unique user via the ASP.NET Core API and logs them in', () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    component.toggleForm.set(true);
    component.registerObj.fullName = 'unique_dev';
    component.registerObj.emailId = 'uniquedev@gmail.com';
    component.registerObj.password = 'secret123';
    component.confirmPassword = 'secret123';
    component.onRegister();

    const req = httpMock.expectOne('http://localhost:5100/api/User/CreateNewUser');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.fullName).toBe('unique_dev');
    expect(req.request.body.emailId).toBe('uniquedev@gmail.com');

    req.flush({
      message: 'User registered successfully.',
      user: { userId: 2, fullName: 'unique_dev', emailId: 'uniquedev@gmail.com' },
      accessToken: 'jwt-new-token',
      refreshToken: 'ref-new-token',
    });

    expect(authService.isLoggedIn()).toBe(true);
    expect(authService.currentUser()?.fullName).toBe('unique_dev');
    expect(navigateSpy).toHaveBeenCalledWith(['/']);
  });

  it('rejects invalid Gmail on login and supports the forgot password OTP reset flow', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    component.loginObj.emailId = 'bad@yahoo.com';
    component.loginObj.password = 'secret123';
    component.onLogin();
    expect(component.errorMessage()).toContain('@gmail.com');

    component.loginObj.emailId = 'student12@gmail.com';
    component.openForgotPassword();
    expect(component.forgotMode()).toBe(true);

    component.onRequestPasswordReset();
    const forgotReq = httpMock.expectOne('http://localhost:5100/api/User/forgot-password');
    expect(forgotReq.request.body).toEqual({ emailId: 'student12@gmail.com' });
    forgotReq.flush({ message: 'Reset code sent.', emailSent: true });
    expect(component.forgotStep()).toBe('reset');

    component.resetOtpCode = '123456';
    component.newPassword = 'newpassword1';
    component.confirmNewPassword = 'newpassword1';
    component.onConfirmPasswordReset();

    const resetReq = httpMock.expectOne('http://localhost:5100/api/User/reset-password');
    expect(resetReq.request.body).toEqual({
      emailId: 'student12@gmail.com',
      code: '123456',
      newPassword: 'newpassword1',
    });
    resetReq.flush({ message: 'Password reset successful.' });

    expect(component.forgotMode()).toBe(false);
    expect(component.successMessage()).toContain('Password reset successful');
  });
});
