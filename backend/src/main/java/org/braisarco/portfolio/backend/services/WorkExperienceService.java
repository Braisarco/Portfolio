package org.braisarco.portfolio.backend.services;


import org.braisarco.portfolio.backend.entities.WorkExperience;

import java.util.List;

public interface WorkExperienceService {
    WorkExperience createWorkExperience(WorkExperience study);
    void deleteWorkExperience(WorkExperience study);
    List<WorkExperience> getWorkExperience();
    WorkExperience getDetaildedWorkExperience(WorkExperience study);
    WorkExperience editWorkExperience(WorkExperience study);
}
