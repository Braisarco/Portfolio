import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SlidePanel } from '../../shared/ui/slide-panel/slide-panel';
import { User } from '../../core/models/user.model';
import { UserService } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [ReactiveFormsModule, SlidePanel],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  users = signal<User[]>([]);
  loading = signal(false);
  openPanel = signal(false);
  editingId = signal<number | null>(null);
  search = signal('');

  // El admin no puede quitarse a sí mismo el rol/habilitación por error
  selfEmail = this.authService.user()?.email;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    role: ['CLIENT' as 'ADMIN' | 'CLIENT', Validators.required],
    enabled: [true],
    password: [''], // solo obligatoria al crear, se valida a mano en guardar()
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    const name = this.search().trim();
    this.userService.list(name || undefined).subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  onSearch(valor: string): void {
    this.search.set(valor);
    this.load();
  }

  openNew(): void {
    this.editingId.set(null);
    this.form.reset({ name: '', email: '', role: 'CLIENT', enabled: true, password: '' });
    this.openPanel.set(true);
  }

  openEdit(user: User): void {
    this.editingId.set(user.id);
    this.form.reset({
      name: user.name,
      email: user.email,
      role: user.role,
      enabled: user.enabled,
      password: '',
    });
    this.openPanel.set(true);
  }

  closePanel(): void {
    this.openPanel.set(false);
  }

  save(): void {
    const isNew = this.editingId() === null;

    if (this.form.invalid || (isNew && !this.form.controls.password.value)) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload = { ...raw, password: raw.password || undefined };
    const id = this.editingId();

    const request = id ? this.userService.update(id, payload) : this.userService.create(payload);

    request.subscribe(() => {
      this.openPanel.set(false);
      this.load();
    });
  }

  delete(user: User): void {
    if (user.email === this.selfEmail) {
      alert('No puedes eliminar tu propia cuenta desde aquí.');
      return;
    }
    const confirmado = confirm(`¿Eliminar la cuenta de "${user.name}"?`);
    if (!confirmado) return;

    this.userService.delete(user.id).subscribe(() => this.load());
  }
}
