
package org.braisarco.portfolio.backend.services.impl;

import org.braisarco.portfolio.backend.entities.WorkExperience;
import org.braisarco.portfolio.backend.repositories.WorkExperienceRepository;
import org.braisarco.portfolio.backend.services.WorkExperienceService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class DefaultWorkExperienceService implements WorkExperienceService {

    private final WorkExperienceRepository workExperienceRepository;

    public DefaultWorkExperienceService(
            WorkExperienceRepository workExperienceRepository) {
        this.workExperienceRepository = workExperienceRepository;
    }

    @Override
    public WorkExperience createWorkExperience(WorkExperience study) {
        return workExperienceRepository.save(study);
    }

    @Override
    public void deleteWorkExperience(WorkExperience study) {
        workExperienceRepository.delete(study);
    }

    @Override
    @Transactional(readOnly = true)
    public List<WorkExperience> getWorkExperience() {
        return workExperienceRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public WorkExperience getDetaildedWorkExperience(WorkExperience study) {
        return workExperienceRepository.findById(study.getId())
                .orElseThrow(() -> new RuntimeException(
                        "Work experience not found with id: " + study.getId()
                ));
    }

    @Override
    public WorkExperience editWorkExperience(WorkExperience study) {
        if (study.getId() == null ||
                !workExperienceRepository.existsById(study.getId())) {
            throw new RuntimeException(
                    "Cannot update work experience: it does not exist"
            );
        }

        return workExperienceRepository.save(study);
    }
}
