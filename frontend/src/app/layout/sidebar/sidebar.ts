import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  private authService = inject(AuthService);
  private router = inject(Router);

  user = this.authService.user;

  // Todo lo que cuelga de /admin ya está protegido por adminGuard,
  // así que aquí no hace falta volver a filtrar por rol.
  readonly items: NavItem[] = [
    { label: 'Resumen', path: '/admin' },
    { label: 'Productos', path: '/admin/products' },
    { label: 'Ofertas', path: '/admin/sales' },
    { label: 'Reservas', path: '/admin/bookings' },
    { label: 'Clientes', path: '/admin/clients' },
    { label: 'Usuarios', path: '/admin/users' },
  ];

  closeSession(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }

  goToPublicPlace(): void {
    this.router.navigateByUrl('/');
  }
}
