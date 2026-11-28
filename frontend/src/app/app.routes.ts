import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';
import { PublicShell } from './layout/public-shell/public-shell';
import { Shell } from './layout/shell/shell';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },

  // ---- Zona pública: landing, catálogo y reservas (anónimos y clientes) ----
  {
    path: '',
    component: PublicShell,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/landing/landing').then((m) => m.Landing),
      },
      {
        path: 'canvas',
        loadComponent: () => import('./features/canvas/canvas').then((m) => m.Canvas)
      }
    ],
  },

  // ---- Zona de administración: solo ADMIN ----
  {
    path: 'admin',
    component: Shell,
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/users-list').then((m) => m.UsersList),
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
