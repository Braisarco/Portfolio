import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CrudService } from './crud.service';
import {
  Skill, SkillInput, Study, StudyInput, WorkExperience, WorkExperienceInput,
} from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class StudyService extends CrudService<Study, StudyInput> {
  protected readonly path = 'studies';
}

@Injectable({ providedIn: 'root' })
export class WorkExperienceService extends CrudService<WorkExperience, WorkExperienceInput> {
  protected readonly path = 'work-experiences';
}

@Injectable({ providedIn: 'root' })
export class SkillService extends CrudService<Skill, SkillInput> {
  protected readonly path = 'skills';
}