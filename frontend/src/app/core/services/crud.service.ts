import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';

export abstract class CrudService<T extends { id: number }, I> {
  protected readonly http = inject(HttpClient);

  /** Segmento de la ruta, p. ej. 'studies'. */
  protected abstract readonly path: string;

  // Getters: se evalúan al usarlos, cuando la subclase ya definió `path`
  private get publicUrl() { return `${environment.apiUrl}/${this.path}`; }
  private get adminUrl() { return `${environment.adminUrl}/${this.path}`; }

  // Públicos: no requieren login
  list() { return this.http.get<T[]>(this.publicUrl); }
  get(id: number) { return this.http.get<T>(`${this.publicUrl}/${id}`); }

  // Solo admin
  create(body: I) { return this.http.post<T>(this.adminUrl, body); }
  update(id: number, body: I) { return this.http.put<T>(`${this.adminUrl}/${id}`, body); }
  remove(id: number) { return this.http.delete<void>(`${this.adminUrl}/${id}`); }
}