import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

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

export interface AuthUser {
  userId: number;
  fullName: string;
  emailId: string;
  mobileNo?: string | null;
  createdDate?: string | null;
}

export interface AuthResponse {
  message: string;
  user: AuthUser;
}

const CURRENT_USER_STORAGE_KEY = 'currentUser';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = 'http://localhost:5100/api/User';

  readonly currentUser = signal<AuthUser | null>(this.loadStoredUser());
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/Login`, credentials);
  }

  register(payload: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/CreateNewUser`, payload);
  }

  setCurrentUser(user: AuthUser): void {
    this.currentUser.set(user);
    try {
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
  }

  logout(): void {
    this.currentUser.set(null);
    try {
      localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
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
}
