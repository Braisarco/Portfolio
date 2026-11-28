package org.braisarco.portfolio.backend.repositories;

import org.braisarco.portfolio.backend.entities.Skills;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SkillsRepository extends JpaRepository<Skills, Long> {
}
