import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { filter, switchMap, map, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Tunggu sampai checkToken() selesai (isReady = true) DULU
  // baru cek status autentikasi
  return authService.isReady$.pipe(
    filter(ready => ready === true), // tunggu sampai ready
    take(1),
    switchMap(() => authService.isAuthenticated().pipe(
      take(1),
      map(isAuthenticated => {
        if (isAuthenticated) {
          return true;
        } else {
          router.navigate(['/login']);
          return false;
        }
      })
    ))
  );
};
