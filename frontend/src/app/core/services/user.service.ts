import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, UserPayload } from '../models/user.model';

// TODO backend: implementar UsuarioController en /api/usuarios
// GET    /api/usuarios?nombre=          -> listar / buscar por nombre
// GET    /api/usuarios/{id}
// POST   /api/usuarios                  -> crear (admin crea con rol y password inicial)
// PUT    /api/usuarios/{id}             -> modificar (nombre, email, rol, habilitado)
// DELETE /api/usuarios/{id}
// Todo protegido con @PreAuthorize("hasRole('ADMIN')")
@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/users`;

  list(name?: string): Observable<User[]> {
    const params: Record<string, string> = {};
    if (name) {
      params['name'] = name;
    }
    return this.http.get<User[]>(this.baseUrl, { params });
  }

  get(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}`);
  }

  create(payload: UserPayload): Observable<User> {
    return this.http.post<User>(this.baseUrl, payload);
  }

  update(id: number, payload: UserPayload): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
