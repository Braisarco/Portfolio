import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

type Modo = 'login' | 'registro';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  modo = signal<Modo>('login');
  cargando = signal(false);
  error = signal<string | null>(null);

  formLogin = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  formRegistro = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  cambiarModo(nuevo: Modo): void {
    this.modo.set(nuevo);
    this.error.set(null);
  }

  enviarLogin(): void {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set(null);

    this.authService.login(this.formLogin.getRawValue()).subscribe({
      next: () => this.redirigirTrasLogin(),
      error: () => {
        this.cargando.set(false);
        this.error.set('Correo o contraseña incorrectos.');
      },
    });
  }

  enviarRegistro(): void {
    if (this.formRegistro.invalid) {
      this.formRegistro.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set(null);

    this.authService.register(this.formRegistro.getRawValue()).subscribe({
      next: () => this.redirigirTrasLogin(),
      error: (err) => {
        this.cargando.set(false);
        this.error.set(
          err?.status === 409 ? 'Ese correo ya está registrado.' : 'No se pudo completar el registro.'
        );
      },
    });
  }

  private redirigirTrasLogin(): void {
    if (this.authService.isAdmin()) {
      this.router.navigateByUrl('/admin');
      return;
    }
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/';
    this.router.navigateByUrl(returnUrl);
  }
}
