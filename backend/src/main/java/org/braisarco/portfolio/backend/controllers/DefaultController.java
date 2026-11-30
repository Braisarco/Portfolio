
package org.braisarco.portfolio.backend.controllers;

import lombok.RequiredArgsConstructor;
import org.braisarco.portfolio.backend.entities.Skills;
import org.braisarco.portfolio.backend.entities.Studies;
import org.braisarco.portfolio.backend.entities.WorkExperience;
import org.braisarco.portfolio.backend.services.SkillsService;
import org.braisarco.portfolio.backend.services.StudiesService;
import org.braisarco.portfolio.backend.services.WorkExperienceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin
public class DefaultController {

    private final SkillsService skillsService;
    private final WorkExperienceService workExperienceService;
    private final StudiesService studiesService;

    // SKILLS

    @GetMapping("/skills")
    public List<Skills> getSkills() {
        return skillsService.getSkills();
    }

    @GetMapping("/skills/{id}")
    public Skills getSkillDetails(@PathVariable Long id) {
        return skillsService.getDetaildedSkill(
                Skills.builder().id(id).build()
        );
    }

    // STUDIES

    @GetMapping("/studies")
    public List<Studies> getStudies() {
        return studiesService.getStudies();
    }

    @GetMapping("/studies/{id}")
    public Studies getStudyDetails(@PathVariable Long id) {
        return studiesService.getDetaildedStudy(
                Studies.builder().id(id).build()
        );
    }

    // WORK EXPERIENCE

    @GetMapping("/work-experience")
    public List<WorkExperience> getWorkExperience() {
        return workExperienceService.getWorkExperience();
    }

    @GetMapping("/work-experience/{id}")
    public WorkExperience getWorkExperienceDetails(@PathVariable Long id) {
        return workExperienceService.getDetaildedWorkExperience(
                WorkExperience.builder().id(id).build()
        );
    }
}
