import { Component } from '@angular/core';
import { WorkAdmin } from '../../components/work-admin/work-admin';
import { StudiesAdmin } from '../../components/studies-admin/studies-admin';
import { SkillsAdmin } from '../../components/skills-admin/skills-admin';


@Component({
  selector: 'app-admin',
  imports: [WorkAdmin, StudiesAdmin, SkillsAdmin],
  templateUrl: './admin.html',
})
export class Admin {}