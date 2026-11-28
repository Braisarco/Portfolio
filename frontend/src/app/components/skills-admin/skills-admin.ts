import { Component, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Skill, SkillInput, Study, WorkExperience } from '../../core/models/portfolio.model';
import {
  SkillService, StudyService, WorkExperienceService,
} from '../../core/services/portfolio.service';

@Component({
  selector: 'app-skills-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './skills-admin.html',
  styleUrl: '../../features/admin/admin.scss',
})
export class SkillsAdmin implements OnInit {
  private readonly api = inject(SkillService);
  private readonly studyApi = inject(StudyService);
  private readonly workApi = inject(WorkExperienceService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly items = signal<Skill[]>([]);
  readonly studies = signal<Study[]>([]);
  readonly works = signal<WorkExperience[]>([]);
  readonly showForm = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(50)]],
    important: [false],
    workExperienceId: [null as number | null],
    studiesId: [null as number | null],
  });

  ngOnInit(): void {
    this.load();
    this.studyApi.list().subscribe((d) => this.studies.set(d));
    this.workApi.list().subscribe((d) => this.works.set(d));
  }

  load(): void {
    this.api.list().subscribe({
      next: (data) => this.items.set(data),
      error: () => this.error.set('No se pudieron cargar las skills.'),
    });
  }

  create(): void {
    this.form.reset();
    this.editingId.set(null);
    this.showForm.set(true);
  }

  edit(s: Skill): void {
    this.form.setValue({
      name: s.name,
      important: s.important,
      workExperienceId: s.workExperience?.id ?? null,
      studiesId: s.studies?.id ?? null,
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
    const body: SkillInput = {
      name: v.name,
      important: v.important,
      workExperience: v.workExperienceId ? { id: v.workExperienceId } : null,
      studies: v.studiesId ? { id: v.studiesId } : null,
    };
    const id = this.editingId();
    const req = id === null ? this.api.create(body) : this.api.update(id, body);
    req.subscribe({
      next: () => { this.cancel(); this.load(); },
      error: () => this.error.set('No se pudo guardar.'),
    });
  }

  remove(s: Skill): void {
    if (!confirm(`¿Eliminar "${s.name}"?`)) return;
    this.api.remove(s.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('No se pudo eliminar.'),
    });
  }
}