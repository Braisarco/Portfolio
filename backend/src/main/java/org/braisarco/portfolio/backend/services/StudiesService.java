package org.braisarco.portfolio.backend.services;


import org.braisarco.portfolio.backend.entities.Studies;

import java.util.List;

public interface StudiesService {
    Studies createStudy(Studies study);
    void deleteStudy(Studies study);
    List<Studies> getStudies();
    Studies getDetaildedStudy(Studies study);
    Studies editStudy(Studies study);
}
