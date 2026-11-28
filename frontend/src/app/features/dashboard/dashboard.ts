import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private authService = inject(AuthService);
  user = this.authService.user;

  readonly secciones = [
    { label: 'Gestión productos', desc: 'Crear, modificar, eliminar y buscar productos.', path: '/admin/products' },
    { label: 'Gestión reservas', desc: 'Ver, buscar, modificar y cancelar reservas.', path: '/admin/bookings' },
    { label: 'Gestión usuarios', desc: 'Cuentas de acceso y roles.', path: '/admin/users' },
    { label: 'Gestión ofertas', desc: 'Promociones activas por producto.', path: '/admin/sales' },
  ];
}
