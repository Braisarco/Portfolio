import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

export abstract class CrudService<T extends { id: number }, I> {
  protected readonly http = inject(HttpClient);
  protected abstract readonly url: string;

  list() { return this.http.get<T[]>(this.url); }
  create(body: I) { return this.http.post<T>(this.url, body); }
  update(id: number, body: I) { return this.http.put<T>(`${this.url}/${id}`, body); }
  remove(id: number) { return this.http.delete<void>(`${this.url}/${id}`); }
}