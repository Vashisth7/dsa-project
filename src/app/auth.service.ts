import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly loginEndpoint = 'https://api.freeprojectapi.com/api/JWT/login';

  login(credentials: LoginRequest): Observable<unknown> {
    return this.http.post<unknown>(this.loginEndpoint, credentials);
  }
}
