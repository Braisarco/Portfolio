
package org.braisarco.portfolio.backend.controllers;

import lombok.RequiredArgsConstructor;
import org.braisarco.portfolio.backend.entities.Skills;
import org.braisarco.portfolio.backend.entities.Studies;
import org.braisarco.portfolio.backend.entities.WorkExperience;
import org.braisarco.portfolio.backend.services.SkillsService;
import org.braisarco.portfolio.backend.services.StudiesService;
import org.braisarco.portfolio.backend.services.WorkExperienceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final SkillsService skillsService;
    private final StudiesService studiesService;
    private final WorkExperienceService workExperienceService;

    // ==================== SKILLS ====================
    @PostMapping("/skills")
    public ResponseEntity<Skills> createSkill(@RequestBody Skills skill) {
        skill.setId(null);   // evita que un JSON con id sobrescriba un registro
        return ResponseEntity.status(HttpStatus.CREATED).body(skillsService.createSkill(skill));
    }

    @PutMapping("/skills/{id}")
    public ResponseEntity<Skills> editSkill(@PathVariable("id") Long id,
                                            @RequestBody Skills skill) {
        skill.setId(id);
        return ResponseEntity.ok(skillsService.editSkill(skill));
    }

    @DeleteMapping("/skills/{id}")
    public ResponseEntity<Void> deleteSkill(@PathVariable("id") Long id) {
        skillsService.deleteSkill(Skills.builder().id(id).build());
        return ResponseEntity.noContent().build();
    }

    // ==================== STUDIES ====================
    @PostMapping("/studies")
    public ResponseEntity<Studies> createStudy(@RequestBody Studies study) {
        study.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(studiesService.createStudy(study));
    }

    @PutMapping("/studies/{id}")
    public ResponseEntity<Studies> editStudy(@PathVariable("id") Long id,
                                             @RequestBody Studies study) {
        study.setId(id);
        return ResponseEntity.ok(studiesService.editStudy(study));
    }

    @DeleteMapping("/studies/{id}")
    public ResponseEntity<Void> deleteStudy(@PathVariable("id") Long id) {
        studiesService.deleteStudy(Studies.builder().id(id).build());
        return ResponseEntity.noContent().build();
    }

    // ==================== WORK EXPERIENCE ====================
    @PostMapping("/work-experiences")
    public ResponseEntity<WorkExperience> createWorkExperience(@RequestBody WorkExperience work) {
        work.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(workExperienceService.createWorkExperience(work));
    }

    @PutMapping("/work-experiences/{id}")
    public ResponseEntity<WorkExperience> editWorkExperience(@PathVariable("id") Long id,
                                                             @RequestBody WorkExperience work) {
        work.setId(id);
        return ResponseEntity.ok(workExperienceService.editWorkExperience(work));
    }

    @DeleteMapping("/work-experiences/{id}")
    public ResponseEntity<Void> deleteWorkExperience(@PathVariable("id") Long id) {
        workExperienceService.deleteWorkExperience(WorkExperience.builder().id(id).build());
        return ResponseEntity.noContent().build();
    }
}