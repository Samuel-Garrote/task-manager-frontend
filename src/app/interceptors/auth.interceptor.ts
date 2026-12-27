import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { AuthService } from '../service/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  if (token) {
    const clonedRequest = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
    return next(clonedRequest).pipe(
      tap({
        error: (error) => {
          // The token is not valid anymore
          if (error.status === 401) {
            authService.logout();
            router.navigate(['/login']);
          }
        },
      }),
    );
  }

  return next(req);
};
