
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
    public WorkExperience createWorkExperience(WorkExperience work) {
        return workExperienceRepository.save(work);
    }

    @Override
    public void deleteWorkExperience(WorkExperience work) {
        workExperienceRepository.delete(work);
    }

    @Override
    @Transactional(readOnly = true)
    public List<WorkExperience> getWorkExperience() {
        return workExperienceRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public WorkExperience getDetaildedWorkExperience(WorkExperience work) {
        return workExperienceRepository.findById(work.getId())
                .orElseThrow(() -> new RuntimeException(
                        "Work experience not found with id: " + work.getId()
                ));
    }

    @Override
    public WorkExperience editWorkExperience(WorkExperience work) {
        if (work.getId() == null ||
                !workExperienceRepository.existsById(work.getId())) {
            throw new RuntimeException(
                    "Cannot update work experience: it does not exist"
            );
        }

        return workExperienceRepository.save(work);
    }
}
