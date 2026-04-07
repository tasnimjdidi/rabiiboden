// src/app/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const requiredRole = route.data?.['role'];

  if (!auth.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  if (requiredRole && !auth.hasRole(requiredRole)) {
    auth.redirectToDashboard();
    return false;
  }

  return true;
};
