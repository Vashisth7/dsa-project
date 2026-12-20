import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService, LoginRequest } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly formBuilder = inject(FormBuilder).nonNullable;
  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly loginForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });
  protected readonly isPasswordVisible = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly submitted = signal(false);
  protected readonly successMessage = signal('');
  protected readonly errorMessage = signal('');

  protected get emailControl() {
    return this.loginForm.controls.email;
  }

  protected get passwordControl() {
    return this.loginForm.controls.password;
  }

  protected showEmailError(): boolean {
    return this.emailControl.invalid && (this.emailControl.touched || this.submitted());
  }

  protected showPasswordError(): boolean {
    return this.passwordControl.invalid && (this.passwordControl.touched || this.submitted());
  }

  protected togglePasswordVisibility(): void {
    this.isPasswordVisible.update((visible) => !visible);
  }

  protected showFutureFeature(event: MouseEvent, feature: 'Password reset' | 'Sign up'): void {
    event.preventDefault();
    this.successMessage.set('');
    this.errorMessage.set(`${feature} will be available when the authentication API is connected.`);
  }

  protected submitLogin(): void {
    this.submitted.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    if (this.isSubmitting()) return;

    const credentials: LoginRequest = this.loginForm.getRawValue();
    this.isSubmitting.set(true);

    this.authService
      .login(credentials)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.successMessage.set('Login successful.');
          this.submitted.set(false);
          this.loginForm.controls.password.reset('');
        },
        error: (error: unknown) => {
          this.isSubmitting.set(false);
          this.errorMessage.set(this.getLoginErrorMessage(error));
        },
      });
  }

  private getLoginErrorMessage(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return 'We could not complete sign-in. Please try again.';
    }

    if (error.status === 0) {
      return 'Could not reach the authentication API. Check the API URL and try again.';
    }

    if (error.status === 401) {
      const responseMessage = this.getResponseMessage(error.error);
      if (responseMessage && responseMessage.toLowerCase() !== 'unauthorized') {
        return responseMessage;
      }
      return 'Email or password is incorrect.';
    }

    const responseMessage = this.getResponseMessage(error.error);
    if (responseMessage) return responseMessage;

    return 'Sign-in failed. Please try again.';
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
