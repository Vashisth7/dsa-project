import { HttpClient, HttpParams } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, shareReplay, tap } from 'rxjs';
import { cleanupLegacySimulationStorage, getRuntimeConfig } from '../config/runtime.config';

export interface LoginRequest {
  emailId: string;
  password: string;
}

export interface RegisterRequest {
  userId: number;
  fullName: string;
  emailId: string;
  password: string;
  mobileNo: string;
  createdDate: string;
}

export interface UsernameCheckResponse {
  username: string;
  available: boolean;
  message: string;
}

export interface AuthUser {
  userId: number;
  fullName: string;
  emailId: string;
  mobileNo?: string | null;
  createdDate?: string | null;
  authProvider?: string;
  avatarUrl?: string | null;
}

export interface AuthResponse {
  message: string;
  user: AuthUser;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string;
}

export interface OtpActionResponse {
  message: string;
  emailSent: boolean;
  devCode?: string | null;
}

export interface ResetPasswordRequest {
  emailId: string;
  code: string;
  newPassword: string;
}

interface StoredSession {
  accessToken: string;
  refreshToken: string;
  expiresAt?: string;
}

const CURRENT_USER_STORAGE_KEY = 'currentUser';
const SESSION_STORAGE_KEY = 'placementprep_auth_session_v2';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private refreshInFlight$: Observable<AuthResponse | null> | null = null;

  private get userApiUrl(): string {
    return `${getRuntimeConfig().apiBaseUrl}/User`;
  }

  readonly currentUser = signal<AuthUser | null>(this.loadStoredUser());
  readonly accessToken = signal<string | null>(this.loadStoredSession()?.accessToken ?? null);
  readonly isLoggedIn = computed(() => this.currentUser() !== null && !!this.accessToken());

  constructor() {
    cleanupLegacySimulationStorage();
  }

  checkUsername(username: string, excludeUserId?: number): Observable<UsernameCheckResponse> {
    let params = new HttpParams().set('username', username);
    if (excludeUserId !== undefined) {
      params = params.set('excludeUserId', excludeUserId.toString());
    }
    return this.http.get<UsernameCheckResponse>(`${this.userApiUrl}/check-username`, { params });
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.userApiUrl}/Login`, credentials);
  }

  register(payload: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.userApiUrl}/CreateNewUser`, payload);
  }

  sendVerificationOtp(emailId: string): Observable<OtpActionResponse> {
    return this.http.post<OtpActionResponse>(`${this.userApiUrl}/send-verification-otp`, { emailId });
  }

  verifyEmailOtp(emailId: string, code: string): Observable<{ message: string; emailVerified: boolean }> {
    return this.http.post<{ message: string; emailVerified: boolean }>(`${this.userApiUrl}/verify-email-otp`, {
      emailId,
      code,
    });
  }

  forgotPassword(emailId: string): Observable<OtpActionResponse> {
    return this.http.post<OtpActionResponse>(`${this.userApiUrl}/forgot-password`, { emailId });
  }

  resetPassword(payload: ResetPasswordRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.userApiUrl}/reset-password`, payload);
  }

  setSession(response: AuthResponse): void {
    if (response.user) {
      this.setCurrentUser(response.user);
    }
    if (response.accessToken) {
      const session: StoredSession = {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken ?? '',
        expiresAt: response.expiresAt,
      };
      this.accessToken.set(session.accessToken);
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      } catch {
        // Ignore storage errors
      }
    }
  }

  setCurrentUser(user: AuthUser): void {
    this.currentUser.set(user);
    try {
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
  }

  getAccessToken(): string | null {
    return this.accessToken();
  }

  getRefreshToken(): string | null {
    return this.loadStoredSession()?.refreshToken ?? null;
  }

  refreshSession(): Observable<AuthResponse | null> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) return of(null);

    if (this.refreshInFlight$) return this.refreshInFlight$;

    this.refreshInFlight$ = this.http
      .post<AuthResponse>(`${this.userApiUrl}/Refresh`, { refreshToken })
      .pipe(
        tap((res) => {
          if (res?.accessToken) {
            this.setSession(res);
          }
          this.refreshInFlight$ = null;
        }),
        catchError(() => {
          this.refreshInFlight$ = null;
          this.clearSession();
          return of(null);
        }),
        shareReplay(1),
      );

    return this.refreshInFlight$;
  }

  logout(): void {
    const refreshToken = this.getRefreshToken();
    const token = this.getAccessToken();
    if (token && refreshToken) {
      this.http
        .post(`${this.userApiUrl}/Logout`, { refreshToken })
        .pipe(catchError(() => of(null)))
        .subscribe();
    }
    this.clearSession();
  }

  clearSession(): void {
    this.currentUser.set(null);
    this.accessToken.set(null);
    try {
      localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  private loadStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === 'object' &&
        'emailId' in parsed &&
        typeof parsed.emailId === 'string'
      ) {
        return parsed as AuthUser;
      }
      return null;
    } catch {
      return null;
    }
  }

  private loadStoredSession(): StoredSession | null {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === 'object' &&
        'accessToken' in parsed &&
        typeof parsed.accessToken === 'string'
      ) {
        return parsed as StoredSession;
      }
      return null;
    } catch {
      return null;
    }
  }
}
