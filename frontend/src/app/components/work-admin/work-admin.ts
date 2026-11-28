import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WorkExperience, WorkExperienceInput } from '../../core/models/portfolio.model';
import { WorkExperienceService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-work-admin',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './work-admin.html',
  styleUrl: '../../features/admin/admin.scss',
})
export class WorkAdmin implements OnInit {
  private readonly api = inject(WorkExperienceService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly items = signal<WorkExperience[]>([]);
  readonly showForm = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.group({
    company: ['', [Validators.required, Validators.maxLength(100)]],
    role: ['', [Validators.required, Validators.maxLength(100)]],
    startDate: ['', Validators.required],
    endDate: [''],
    stillActive: [false],
    important: [false],
    description: [''],
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.list().subscribe({
      next: (data) => this.items.set(data),
      error: () => this.error.set('No se pudo cargar la experiencia.'),
    });
  }

  create(): void {
    this.form.reset();
    this.editingId.set(null);
    this.showForm.set(true);
  }

  edit(w: WorkExperience): void {
    this.form.setValue({
      company: w.company,
      role: w.role,
      startDate: w.startDate.slice(0, 10),
      endDate: w.endDate?.slice(0, 10) ?? '',
      stillActive: w.stillActive,
      important: w.important,
      description: w.description ?? '',
    });
    this.editingId.set(w.id);
    this.showForm.set(true);
  }

  cancel(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.error.set(null);
  }

  save(): void {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const body: WorkExperienceInput = {
      company: v.company,
      role: v.role,
      startDate: v.startDate,
      stillActive: v.stillActive,
      important: v.important,
      endDate: v.stillActive || !v.endDate ? null : v.endDate,
      description: v.description || null,
    };
    const id = this.editingId();
    const req = id === null ? this.api.create(body) : this.api.update(id, body);
    req.subscribe({
      next: () => { this.cancel(); this.load(); },
      error: () => this.error.set('No se pudo guardar.'),
    });
  }

  remove(w: WorkExperience): void {
    if (!confirm(`¿Eliminar "${w.role} en ${w.company}"?`)) return;
    this.api.remove(w.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('No se pudo eliminar. ¿Tiene skills asociadas?'),
    });
  }
}