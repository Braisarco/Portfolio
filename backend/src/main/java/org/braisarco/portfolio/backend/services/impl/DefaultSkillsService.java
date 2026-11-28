package org.braisarco.portfolio.backend.services.impl;

import org.braisarco.portfolio.backend.entities.Skills;
import org.braisarco.portfolio.backend.repositories.SkillsRepository;
import org.braisarco.portfolio.backend.services.SkillsService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class DefaultSkillsService implements SkillsService {

    private final SkillsRepository skillsRepository;

    public DefaultSkillsService(SkillsRepository skillsRepository) {
        this.skillsRepository = skillsRepository;
    }

    @Override
    public Skills createSkill(Skills skill) {
        return skillsRepository.save(skill);
    }

    @Override
    public void deleteSkill(Skills skill) {
        skillsRepository.delete(skill);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Skills> getSkills() {
        return skillsRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Skills getDetaildedSkill(Skills skill) {
        return skillsRepository.findById(skill.getId())
                .orElseThrow(() -> new RuntimeException(
                        "Skill not found with id: " + skill.getId()
                ));
    }

    @Override
    public Skills editSkill(Skills skill) {
        if (skill.getId() == null ||
                !skillsRepository.existsById(skill.getId())) {
            throw new RuntimeException(
                    "Cannot update skill: skill does not exist"
            );
        }

        return skillsRepository.save(skill);
    }
}