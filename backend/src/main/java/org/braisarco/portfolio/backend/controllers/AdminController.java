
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
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final SkillsService skillsService;
    private final StudiesService studiesService;
    private final WorkExperienceService workExperienceService;

    // ==================== SKILLS ====================
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/skills")
    public ResponseEntity<Skills> createSkill(@RequestBody Skills skill) {
        Skills createdSkill = skillsService.createSkill(skill);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdSkill);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/skills/{id}")
    public ResponseEntity<Skills> editSkill(
            @PathVariable Long id,
            @RequestBody Skills skill) {

        skill.setId(id);
        return ResponseEntity.ok(skillsService.editSkill(skill));
    }
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/skills/{id}")
    public ResponseEntity<Void> deleteSkill(@PathVariable Long id) {
        skillsService.deleteSkill(
                Skills.builder().id(id).build()
        );

        return ResponseEntity.noContent().build();
    }


    // ==================== STUDIES ====================
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/studies")
    public ResponseEntity<Studies> createStudy(@RequestBody Studies study) {
        Studies createdStudy = studiesService.createStudy(study);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdStudy);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/studies/{id}")
    public ResponseEntity<Studies> editStudy(
            @PathVariable Long id,
            @RequestBody Studies study) {

        study.setId(id);
        return ResponseEntity.ok(studiesService.editStudy(study));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/studies/{id}")
    public ResponseEntity<Void> deleteStudy(@PathVariable Long id) {
        studiesService.deleteStudy(
                Studies.builder().id(id).build()
        );

        return ResponseEntity.noContent().build();
    }


    // ==================== WORK EXPERIENCE ====================
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/work_experience")
    public ResponseEntity<WorkExperience> createWorkExperience(
            @RequestBody WorkExperience workExperience) {

        WorkExperience createdWorkExperience =
                workExperienceService.createWorkExperience(workExperience);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdWorkExperience);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/work_experience/{id}")
    public ResponseEntity<WorkExperience> editWorkExperience(
            @PathVariable Long id,
            @RequestBody WorkExperience workExperience) {

        workExperience.setId(id);

        return ResponseEntity.ok(
                workExperienceService.editWorkExperience(workExperience)
        );
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/work_experience/{id}")
    public ResponseEntity<Void> deleteWorkExperience(@PathVariable Long id) {
        workExperienceService.deleteWorkExperience(
                WorkExperience.builder().id(id).build()
        );

        return ResponseEntity.noContent().build();
    }
}
