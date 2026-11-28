export type Role = 'ADMIN' | 'CLIENT';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// Coincide con el record AuthResponse del backend
export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: Role;
}

// ---- Gestión de cuentas desde el panel de admin ----
// TODO backend: expone un UsuarioController en /api/usuarios con estas operaciones,
// protegido con @PreAuthorize("hasRole('ADMIN')") en escritura.
export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  enabled: boolean;
}

export interface UserPayload {
  name: string;
  email: string;
  role: Role;
  enabled: boolean;
  // Solo se envía al crear una cuenta nueva; en edición se deja vacío
  // y el backend no debería tocar la contraseña si llega en blanco.
  password?: string;
}
