import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  finalize,
  of,
  Subject,
  switchMap,
  timeout,
  TimeoutError,
} from 'rxjs';
import {
  AuthService,
  LoginRequest,
  RegisterRequest,
  UsernameCheckResponse,
} from '../../../core/services/auth.service';
import { getRuntimeConfig } from '../../../core/config/runtime.config';

const USERNAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9 ._-]*[a-zA-Z0-9]$/;
const GMAIL_LOCAL_PATTERN = /^[a-z0-9.]+$/;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly toggleForm = signal(false); // false = Login, true = Sign Up
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly isSubmitting = signal(false);

  // Live username uniqueness state (Sign Up)
  readonly usernameStatus = signal<'idle' | 'checking' | 'available' | 'taken'>('idle');
  readonly usernameMessage = signal('');
  private readonly usernameInput$ = new Subject<string>();

  confirmPassword = '';

  loginObj: LoginRequest = {
    emailId: '',
    password: '',
  };

  registerObj: RegisterRequest = {
    userId: 0,
    emailId: '',
    password: '',
    createdDate: '',
    fullName: '',
    mobileNo: '',
  };

  constructor() {
    this.usernameInput$
      .pipe(
        debounceTime(350),
        distinctUntilChanged(),
        switchMap((raw) => {
          const normalized = raw.trim().replace(/\s+/g, ' ');
          const localErr = this.validateUsername(normalized);
          if (!normalized) {
            this.usernameStatus.set('idle');
            this.usernameMessage.set('');
            return of<UsernameCheckResponse | null>(null);
          }
          if (localErr) {
            this.usernameStatus.set('taken');
            this.usernameMessage.set(localErr);
            return of<UsernameCheckResponse | null>(null);
          }
          this.usernameStatus.set('checking');
          this.usernameMessage.set('Checking username availability...');
          return this.authService.checkUsername(normalized).pipe(
            timeout(8000),
            catchError(() => {
              this.usernameStatus.set('idle');
              this.usernameMessage.set('');
              return of<UsernameCheckResponse | null>(null);
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((res) => {
        if (!res) return;
        this.usernameStatus.set(res.available ? 'available' : 'taken');
        this.usernameMessage.set(res.message);
      });
  }

  onUsernameChange(value: string): void {
    this.usernameInput$.next(value);
  }

  onToggle(): void {
    this.toggleForm.update((value) => !value);
    this.errorMessage.set('');
    this.successMessage.set('');
    this.usernameStatus.set('idle');
    this.usernameMessage.set('');
  }

  onLogin(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const emailId = this.loginObj.emailId.trim().toLowerCase();
    const password = this.loginObj.password;

    if (!emailId || !password) {
      this.errorMessage.set('Please enter both email and password.');
      return;
    }

    if (this.isSubmitting()) return;
    this.isSubmitting.set(true);

    this.authService
      .login({ emailId, password })
      .pipe(
        timeout(10000),
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.successMessage.set(res?.message || 'Login successful.');
          this.loginObj.password = '';
          if (res?.accessToken) {
            this.authService.setSession(res);
          } else if (res?.user) {
            this.authService.setCurrentUser(res.user);
          }
          this.router.navigate(['/']);
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error, 'Invalid email or password.'));
        },
      });
  }

  onRegister(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const fullName = this.registerObj.fullName.trim().replace(/\s+/g, ' ');
    const emailId = this.registerObj.emailId.trim().toLowerCase();
    const password = this.registerObj.password;

    if (!fullName || !emailId || !password || !this.confirmPassword) {
      this.errorMessage.set('Please fill in all fields.');
      return;
    }

    const usernameError = this.validateUsername(fullName);
    if (usernameError) {
      this.errorMessage.set(usernameError);
      return;
    }

    if (this.usernameStatus() === 'taken') {
      this.errorMessage.set(
        this.usernameMessage() || 'That username is already taken. Please choose a different username.',
      );
      return;
    }

    const gmailError = this.validateGmail(emailId);
    if (gmailError) {
      this.errorMessage.set(gmailError);
      return;
    }

    if (password.length < 6) {
      this.errorMessage.set('Password must be at least 6 characters.');
      return;
    }

    if (password !== this.confirmPassword) {
      this.errorMessage.set('Passwords do not match.');
      return;
    }

    if (this.isSubmitting()) return;
    this.isSubmitting.set(true);

    const payload: RegisterRequest = {
      userId: 0,
      fullName,
      emailId,
      password,
      mobileNo: this.registerObj.mobileNo?.trim() ?? '',
      createdDate: new Date().toISOString(),
    };

    this.authService
      .register(payload)
      .pipe(
        timeout(10000),
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.successMessage.set(res?.message || 'User registered successfully.');
          this.registerObj = {
            userId: 0,
            emailId: '',
            password: '',
            createdDate: '',
            fullName: '',
            mobileNo: '',
          };
          this.confirmPassword = '';
          this.usernameStatus.set('idle');
          this.usernameMessage.set('');

          if (res?.accessToken) {
            this.authService.setSession(res);
            this.router.navigate(['/']);
          } else {
            this.loginObj.emailId = emailId;
            this.loginObj.password = '';
            this.toggleForm.set(false);
          }
        },
        error: (error: unknown) => {
          this.errorMessage.set(
            this.getErrorMessage(error, 'Registration failed. Please try again.'),
          );
        },
      });
  }

  private validateUsername(name: string): string | null {
    if (!name) return 'Username is required.';
    if (name.length < 3 || name.length > 30) {
      return 'Username must be between 3 and 30 characters.';
    }
    if (!USERNAME_PATTERN.test(name)) {
      return 'Use only letters, numbers, spaces, dots, hyphens, or underscores (start & end with a letter/number).';
    }
    return null;
  }

  private validateGmail(email: string): string | null {
    const parts = email.toLowerCase().split('@');
    if (parts.length !== 2) {
      return 'Please enter a valid @gmail.com address.';
    }
    const [local, domain] = parts;
    if (domain !== 'gmail.com' && domain !== 'googlemail.com') {
      return 'Only @gmail.com addresses are allowed. Please use your Gmail account.';
    }
    if (local.includes('+')) {
      return "Gmail '+' aliases are not allowed. Please enter your primary @gmail.com address.";
    }
    if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
      return 'Please enter a valid @gmail.com address.';
    }
    if (!GMAIL_LOCAL_PATTERN.test(local)) {
      return 'Gmail username can only contain letters, numbers, and dots.';
    }
    const canonicalLength = local.replace(/\./g, '').length;
    if (canonicalLength < 6 || canonicalLength > 30) {
      return 'A valid Gmail address must have 6 to 30 characters before @gmail.com.';
    }
    return null;
  }

  private getErrorMessage(error: unknown, fallback: string): string {
    const apiBase = getRuntimeConfig().apiBaseUrl;
    if (error instanceof TimeoutError) {
      return `Request timed out. Make sure the ASP.NET Core API is running at ${apiBase}.`;
    }

    if (!(error instanceof HttpErrorResponse)) {
      return fallback;
    }

    if (error.status === 0) {
      return `Could not reach the API at ${apiBase}. Start the ASP.NET Core backend server to sign in.`;
    }

    const responseMessage = this.getResponseMessage(error.error);
    if (responseMessage) return responseMessage;

    if (error.status === 429) {
      return 'Too many attempts. Please wait a minute and try again.';
    }

    if (error.status === 401) {
      return 'Invalid email or password.';
    }

    return fallback;
  }

  private getResponseMessage(response: unknown): string | null {
    if (typeof response === 'string' && response.trim()) return response;
    if (!response || typeof response !== 'object') return null;

    if ('message' in response && typeof response.message === 'string' && response.message.trim()) {
      return response.message;
    }
    if ('detail' in response && typeof response.detail === 'string' && response.detail.trim()) {
      return response.detail;
    }
    if ('title' in response && typeof response.title === 'string' && response.title.trim()) {
      return response.title;
    }

    return null;
  }
}
