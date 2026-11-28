
package org.braisarco.portfolio.backend.services.impl;

import org.braisarco.portfolio.backend.entities.Studies;
import org.braisarco.portfolio.backend.repositories.StudiesRepository;
import org.braisarco.portfolio.backend.services.StudiesService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class DefaultStudiesService implements StudiesService {

    private final StudiesRepository studiesRepository;

    public DefaultStudiesService(StudiesRepository studiesRepository) {
        this.studiesRepository = studiesRepository;
    }

    @Override
    public Studies createStudy(Studies study) {
        return studiesRepository.save(study);
    }

    @Override
    public void deleteStudy(Studies study) {
        studiesRepository.delete(study);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Studies> getStudies() {
        return studiesRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Studies getDetaildedStudy(Studies study) {
        return studiesRepository.findById(study.getId())
                .orElseThrow(() -> new RuntimeException(
                        "Study not found with id: " + study.getId()
                ));
    }

    @Override
    public Studies editStudy(Studies study) {
        if (study.getId() == null ||
                !studiesRepository.existsById(study.getId())) {
            throw new RuntimeException(
                    "Cannot update study: study does not exist"
            );
        }

        return studiesRepository.save(study);
    }
}
