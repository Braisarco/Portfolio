import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Exige sesión iniciada Y rol ADMIN. Si un cliente autenticado intenta
// entrar, lo mandamos al panel general en vez de al login (ya está identificado,
// simplemente no tiene permiso para esa sección).
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated() && authService.isAdmin()) {
    return true;
  }

  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  return router.createUrlTree(['/']);
};
