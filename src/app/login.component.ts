import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize, timeout, TimeoutError } from 'rxjs';
import { AuthService, LoginRequest, RegisterRequest } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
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

  onToggle(): void {
    this.toggleForm.update((value) => !value);
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  onLogin(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const emailId = this.loginObj.emailId.trim();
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
          if (res?.user) {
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

    const fullName = this.registerObj.fullName.trim();
    const emailId = this.registerObj.emailId.trim();
    const password = this.registerObj.password;

    if (!fullName || !emailId || !password || !this.confirmPassword) {
      this.errorMessage.set('Please fill in all fields.');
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
          this.successMessage.set(res?.message || 'User registered successfully. Please log in.');
          this.loginObj.emailId = emailId;
          this.loginObj.password = '';
          this.registerObj = {
            userId: 0,
            emailId: '',
            password: '',
            createdDate: '',
            fullName: '',
            mobileNo: '',
          };
          this.confirmPassword = '';
          this.toggleForm.set(false);
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error, 'Registration failed. Please try again.'));
        },
      });
  }

  private getErrorMessage(error: unknown, fallback: string): string {
    if (error instanceof TimeoutError) {
      return 'Request timed out. Make sure the ASP.NET Core API is running (and not paused at a debugger breakpoint) at http://localhost:5100.';
    }

    if (!(error instanceof HttpErrorResponse)) {
      return fallback;
    }

    if (error.status === 0) {
      return 'Could not reach the API at http://localhost:5100. Make sure the ASP.NET Core server is running.';
    }

    const responseMessage = this.getResponseMessage(error.error);
    if (responseMessage) return responseMessage;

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
