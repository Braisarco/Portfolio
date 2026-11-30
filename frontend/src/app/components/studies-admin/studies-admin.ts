import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { STUDY_TYPES, Study, StudyInput, StudyType } from '../../core/models/portfolio.model';
import { StudyService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-studies-admin',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './studies-admin.html',
  styleUrl: '../../features/admin/admin.scss',
})
export class StudiesAdmin implements OnInit {
  private readonly api = inject(StudyService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly types = STUDY_TYPES;
  readonly items = signal<Study[]>([]);
  readonly showForm = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    institution: ['', [Validators.required, Validators.maxLength(100)]],
    type: ['BACHELORS_DEGREE' as StudyType, Validators.required],
    startDate: ['', Validators.required],
    endDate: [''],
    stillActive: [false],
    description: [''],
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.list().subscribe({
      next: (data) => this.items.set(data),
      error: () => this.error.set('No se pudieron cargar los estudios.'),
    });
  }

  create(): void {
    this.form.reset();
    this.editingId.set(null);
    this.showForm.set(true);
  }

  edit(s: Study): void {
    this.form.setValue({
      name: s.name,
      institution: s.institution,
      type: s.type,
      startDate: s.startDate.slice(0, 10),
      endDate: s.endDate?.slice(0, 10) ?? '',
      stillActive: s.stillActive,
      description: s.description ?? '',
    });
    this.editingId.set(s.id);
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
    const body: StudyInput = {
      name: v.name,
      institution: v.institution,
      type: v.type,
      startDate: v.startDate,
      stillActive: v.stillActive,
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

  remove(s: Study): void {
    if (!confirm(`¿Eliminar "${s.institution}"?`)) return;
    this.api.remove(s.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('No se pudo eliminar.'),
    });
  }
}