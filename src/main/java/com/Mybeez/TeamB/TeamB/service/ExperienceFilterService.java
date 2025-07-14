package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.repository.ExperienceFilterRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperienceFilterService {

    private final ExperienceRepository experienceRepository;

    public ExperienceFilterService(ExperienceRepository experienceRepository) {
        this.experienceRepository = experienceRepository;
    }

    public List<Experience> filterExperiences(
            Long categoryId,
            String location,
            String sessionType,
            Integer maxDuration,
            Integer minGroupPrice
    ) {
        Specification<Experience> spec = Specification.where(null);

        spec = spec.and(ExperienceFilterRepository.hasCategory(categoryId));
        spec = spec.and(ExperienceFilterRepository.hasLocation(location));
        spec = spec.and(ExperienceFilterRepository.hasSessionType(sessionType));
        spec = spec.and(ExperienceFilterRepository.hasMaxDuration(maxDuration));
        spec = spec.and(ExperienceFilterRepository.hasMinGroupPrice(minGroupPrice));

        return experienceRepository.findAll(spec);
    }
}
