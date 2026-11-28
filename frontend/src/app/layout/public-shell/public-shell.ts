import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { LangSwitcher } from '../../components/lang-switcher/lang-switcher'; 

@Component({
  selector: 'app-public-shell',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, TranslocoPipe, LangSwitcher],
  templateUrl: './public-shell.html',
  styleUrl: './public-shell.scss',
})
export class PublicShell {
  private authService = inject(AuthService);
  private router = inject(Router);

  user = this.authService.user;
  isAuthenticated = this.authService.isAuthenticated;
  isAdmin = this.authService.isAdmin;

  closeSession(): void {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }
}
