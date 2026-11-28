import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, TranslocoPipe],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing implements OnInit {
  private authService = inject(AuthService);
  private transloco = inject(TranslocoService);
  setLang(lang: 'es' | 'en') { this.transloco.setActiveLang(lang); }

  user = this.authService.user;
  isAuthenticated = this.authService.isAuthenticated;
  isAdmin = this.authService.isAdmin;

  readonly experienceIds = ['ntt', 'uvigo'];
  readonly educationIds = ['master', 'degree'];

  readonly stackGroups = [
    { key: 'backend', items: ['Java', 'Spring', 'Python', 'SQL'] },
    { key: 'frontend', items: ['Angular', 'Thymeleaf'] },
    { key: 'hpc', items: ['C', 'C++', 'CUDA', 'Slurm'] },
    { key: 'data', items: ['ETL', 'OpenSearch', 'Elasticsearch', 'AWS', 'Git', 'Jira'] },
  ];


  ngOnInit(): void {
    // Muestra de productos: nos quedamos con los primeros para no saturar la landing
  }
}
