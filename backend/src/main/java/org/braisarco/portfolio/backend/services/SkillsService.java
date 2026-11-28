package org.braisarco.portfolio.backend.services;

import org.braisarco.portfolio.backend.entities.Skills;

import java.util.List;

public interface SkillsService {
    Skills  createSkill(Skills skill);
    void deleteSkill(Skills skill);
    List<Skills> getSkills();
    Skills getDetaildedSkill(Skills skill);
    Skills editSkill(Skills skill);
}
