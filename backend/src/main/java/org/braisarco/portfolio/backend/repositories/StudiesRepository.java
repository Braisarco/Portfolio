package org.braisarco.portfolio.backend.repositories;

import org.braisarco.portfolio.backend.entities.Studies;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudiesRepository extends JpaRepository<Studies, Long> {
}
