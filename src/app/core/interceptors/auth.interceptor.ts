import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { getRuntimeConfig } from '../config/runtime.config';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const { apiBaseUrl } = getRuntimeConfig();

  const isApiRequest = req.url.startsWith(apiBaseUrl);
  const isAuthEndpoint =
    req.url.includes('/User/Login') ||
    req.url.includes('/User/CreateNewUser') ||
    req.url.includes('/User/check-username') ||
    req.url.includes('/User/Refresh');

  const token = auth.getAccessToken();
  const authedReq =
    isApiRequest && token && !isAuthEndpoint
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

  return next(authedReq).pipe(
    catchError((error: unknown) => {
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        isApiRequest &&
        !isAuthEndpoint
      ) {
        return auth.refreshSession().pipe(
          switchMap((refreshed) => {
            if (!refreshed?.accessToken) {
              auth.clearSession();
              router.navigate(['/login']);
              return throwError(() => error);
            }
            const retried = req.clone({
              setHeaders: { Authorization: `Bearer ${refreshed.accessToken}` },
            });
            return next(retried);
          }),
          catchError(() => {
            auth.clearSession();
            router.navigate(['/login']);
            return throwError(() => error);
          }),
        );
      }
      return throwError(() => error);
    }),
  );
};
