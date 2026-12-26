import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AuthService } from './auth.service';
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

  it('logs in via the ASP.NET Core API, updates auth state, and navigates home', () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    expect(authService.isLoggedIn()).toBe(false);

    component.loginObj.emailId = 'user@example.com';
    component.loginObj.password = 'secret123';
    component.onLogin();

    const req = httpMock.expectOne('http://localhost:5100/api/User/Login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      emailId: 'user@example.com',
      password: 'secret123',
    });

    req.flush({
      message: 'Login successful.',
      user: { userId: 1, fullName: 'Test User', emailId: 'user@example.com' },
    });

    expect(component.successMessage()).toBe('Login successful.');
    expect(component.errorMessage()).toBe('');
    expect(component.isSubmitting()).toBe(false);
    expect(authService.isLoggedIn()).toBe(true);
    expect(authService.currentUser()?.emailId).toBe('user@example.com');
    expect(navigateSpy).toHaveBeenCalledWith(['/']);

    authService.logout();
    expect(authService.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('currentUser')).toBeNull();
  });

  it('shows error when passwords do not match on sign up', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    component.toggleForm.set(true);
    component.registerObj.fullName = 'Test User';
    component.registerObj.emailId = 'user@example.com';
    component.registerObj.password = 'secret123';
    component.confirmPassword = 'different';
    component.onRegister();

    expect(component.errorMessage()).toBe('Passwords do not match.');
  });

  it('registers a new user via the ASP.NET Core API and switches to login', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    component.toggleForm.set(true);
    component.registerObj.fullName = 'Test User';
    component.registerObj.emailId = 'user@example.com';
    component.registerObj.password = 'secret123';
    component.confirmPassword = 'secret123';
    component.onRegister();

    const req = httpMock.expectOne('http://localhost:5100/api/User/CreateNewUser');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.fullName).toBe('Test User');
    expect(req.request.body.emailId).toBe('user@example.com');
    expect(req.request.body.password).toBe('secret123');
    expect(req.request.body.createdDate).toBeTruthy();

    req.flush({
      message: 'User registered successfully.',
      user: { userId: 1, fullName: 'Test User', emailId: 'user@example.com' },
    });

    expect(component.toggleForm()).toBe(false);
    expect(component.isSubmitting()).toBe(false);
    expect(component.loginObj.emailId).toBe('user@example.com');
    expect(component.successMessage()).toBe('User registered successfully.');
  });
});
