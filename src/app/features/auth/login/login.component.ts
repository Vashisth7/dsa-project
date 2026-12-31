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
  readonly forgotMode = signal(false);
  readonly forgotStep = signal<'email' | 'reset'>('email');
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly isSubmitting = signal(false);

  // Live username uniqueness state (Sign Up)
  readonly usernameStatus = signal<'idle' | 'checking' | 'available' | 'taken'>('idle');
  readonly usernameMessage = signal('');
  readonly usernameSuggestion = signal('');
  private readonly usernameInput$ = new Subject<string>();

  // Gmail verification OTP state (Sign Up)
  readonly verifyEmailSent = signal(false);
  readonly emailVerified = signal(false);
  readonly devOtpHint = signal('');
  readonly resendCooldown = signal(0);
  private cooldownTimer: ReturnType<typeof setInterval> | null = null;

  confirmPassword = '';
  verifyOtpCode = '';

  // Forgot Password state
  forgotEmail = '';
  resetOtpCode = '';
  newPassword = '';
  confirmNewPassword = '';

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
            if (normalized.includes('@')) {
              const suggested = normalized.split('@')[0].replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 30);
              this.usernameSuggestion.set(suggested.length >= 3 ? suggested : '');
            } else {
              this.usernameSuggestion.set('');
            }
            return of<UsernameCheckResponse | null>(null);
          }
          this.usernameSuggestion.set('');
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

    this.destroyRef.onDestroy(() => this.clearCooldownTimer());
  }

  onUsernameChange(value: string): void {
    this.usernameInput$.next(value);
  }

  applyUsernameSuggestion(): void {
    const suggested = this.usernameSuggestion();
    if (!suggested) return;
    this.registerObj.fullName = suggested;
    this.usernameSuggestion.set('');
    this.usernameInput$.next(suggested);
  }

  onRegisterEmailChange(): void {
    if (this.verifyEmailSent() || this.emailVerified()) {
      this.verifyEmailSent.set(false);
      this.emailVerified.set(false);
      this.verifyOtpCode = '';
      this.devOtpHint.set('');
    }
  }

  onToggle(): void {
    this.forgotMode.set(false);
    this.toggleForm.update((value) => !value);
    this.resetMessages();
    this.usernameStatus.set('idle');
    this.usernameMessage.set('');
  }

  openForgotPassword(): void {
    this.resetMessages();
    this.forgotEmail = this.loginObj.emailId.trim().toLowerCase();
    this.resetOtpCode = '';
    this.newPassword = '';
    this.confirmNewPassword = '';
    this.devOtpHint.set('');
    this.forgotStep.set('email');
    this.forgotMode.set(true);
  }

  closeForgotPassword(): void {
    this.resetMessages();
    this.forgotMode.set(false);
    this.forgotStep.set('email');
    this.devOtpHint.set('');
  }

  onLogin(): void {
    this.resetMessages();

    const emailId = this.loginObj.emailId.trim().toLowerCase();
    const password = this.loginObj.password;

    if (!emailId || !password) {
      this.errorMessage.set('Please enter both email and password.');
      return;
    }

    const gmailErr = this.validateGmail(emailId);
    if (gmailErr) {
      this.errorMessage.set(gmailErr);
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

  sendSignupVerificationOtp(): void {
    this.resetMessages();
    const emailId = this.registerObj.emailId.trim().toLowerCase();
    const gmailError = this.validateGmail(emailId);
    if (gmailError) {
      this.errorMessage.set(gmailError);
      return;
    }
    if (this.isSubmitting() || this.resendCooldown() > 0) return;
    this.isSubmitting.set(true);

    this.authService
      .sendVerificationOtp(emailId)
      .pipe(
        timeout(10000),
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.verifyEmailSent.set(true);
          this.devOtpHint.set(res.devCode ?? '');
          this.successMessage.set(res.message);
          this.startCooldown(60);
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error, 'Could not send verification code.'));
        },
      });
  }

  confirmSignupVerificationOtp(): void {
    this.resetMessages();
    const emailId = this.registerObj.emailId.trim().toLowerCase();
    const code = this.verifyOtpCode.trim();
    if (!/^\d{6}$/.test(code)) {
      this.errorMessage.set('Please enter the 6-digit verification code sent to your Gmail.');
      return;
    }
    if (this.isSubmitting()) return;
    this.isSubmitting.set(true);

    this.authService
      .verifyEmailOtp(emailId, code)
      .pipe(
        timeout(10000),
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.emailVerified.set(true);
          this.devOtpHint.set('');
          this.successMessage.set(res.message || 'Gmail verified successfully!');
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error, 'Invalid or expired code.'));
        },
      });
  }

  onRegister(): void {
    this.resetMessages();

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
          this.verifyOtpCode = '';
          this.verifyEmailSent.set(false);
          this.emailVerified.set(false);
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

  onRequestPasswordReset(): void {
    this.resetMessages();
    const emailId = this.forgotEmail.trim().toLowerCase();
    const gmailError = this.validateGmail(emailId);
    if (gmailError) {
      this.errorMessage.set(gmailError);
      return;
    }
    if (this.isSubmitting() || this.resendCooldown() > 0) return;
    this.isSubmitting.set(true);

    this.authService
      .forgotPassword(emailId)
      .pipe(
        timeout(10000),
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.forgotStep.set('reset');
          this.devOtpHint.set(res.devCode ?? '');
          this.successMessage.set(res.message);
          this.startCooldown(60);
        },
        error: (error: unknown) => {
          this.errorMessage.set(
            this.getErrorMessage(error, 'Could not send reset code. Please check your Gmail address.'),
          );
        },
      });
  }

  onConfirmPasswordReset(): void {
    this.resetMessages();
    const emailId = this.forgotEmail.trim().toLowerCase();
    const code = this.resetOtpCode.trim();

    if (!/^\d{6}$/.test(code)) {
      this.errorMessage.set('Please enter the 6-digit reset code.');
      return;
    }
    if (this.newPassword.length < 6) {
      this.errorMessage.set('New password must be at least 6 characters.');
      return;
    }
    if (this.newPassword !== this.confirmNewPassword) {
      this.errorMessage.set('New passwords do not match.');
      return;
    }

    if (this.isSubmitting()) return;
    this.isSubmitting.set(true);

    this.authService
      .resetPassword({ emailId, code, newPassword: this.newPassword })
      .pipe(
        timeout(10000),
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.loginObj.emailId = emailId;
          this.loginObj.password = '';
          this.resetOtpCode = '';
          this.newPassword = '';
          this.confirmNewPassword = '';
          this.devOtpHint.set('');
          this.forgotMode.set(false);
          this.forgotStep.set('email');
          this.toggleForm.set(false);
          this.successMessage.set(res.message || 'Password reset successful. Please log in.');
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error, 'Could not reset password.'));
        },
      });
  }

  private resetMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  private startCooldown(seconds: number): void {
    this.clearCooldownTimer();
    this.resendCooldown.set(seconds);
    this.cooldownTimer = setInterval(() => {
      const next = this.resendCooldown() - 1;
      if (next <= 0) {
        this.resendCooldown.set(0);
        this.clearCooldownTimer();
      } else {
        this.resendCooldown.set(next);
      }
    }, 1000);
  }

  private clearCooldownTimer(): void {
    if (this.cooldownTimer !== null) {
      clearInterval(this.cooldownTimer);
      this.cooldownTimer = null;
    }
  }

  private validateUsername(name: string): string | null {
    if (!name) return 'Username is required.';
    if (name.includes('@')) {
      return 'That looks like an email address — enter a username without @ (or tap the suggestion below).';
    }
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
      return 'Only valid @gmail.com addresses are allowed. Please use your Gmail account.';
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

    if (error.status === 404) {
      return 'Endpoint not found (404). Restart your backend server (dotnet run in C:\\dsa\\backend) to load the latest Gmail OTP & reset endpoints.';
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
