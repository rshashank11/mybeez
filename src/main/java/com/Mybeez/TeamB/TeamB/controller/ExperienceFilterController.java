package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceFilterRepository;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class ExperienceFilterController {

    private final ExperienceRepository experienceRepository;

    public ExperienceFilterController(ExperienceRepository experienceRepository) {
        this.experienceRepository = experienceRepository;
    }

    @GetMapping("/api/experiences/filter")
    public List<Experience> filterExperiences(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String sessionType,
            @RequestParam(required = false) Integer minDuration,
            @RequestParam(required = false) Integer maxDuration,
            @RequestParam(required = false) Integer minGroupPrice,
            @RequestParam(required = false) Integer maxGroupPrice
    ) {
        Specification<Experience> spec = Specification.where(null);

        spec = spec.and(ExperienceFilterRepository.hasKeyword(keyword));
        spec = spec.and(ExperienceFilterRepository.hasCategory(categoryId));
        spec = spec.and(ExperienceFilterRepository.hasLocation(location));
        spec = spec.and(ExperienceFilterRepository.hasSessionType(sessionType));
        spec = spec.and(ExperienceFilterRepository.hasMinDuration(minDuration));
        spec = spec.and(ExperienceFilterRepository.hasMaxDuration(maxDuration));
        spec = spec.and(ExperienceFilterRepository.hasMinGroupPrice(minGroupPrice));
        spec = spec.and(ExperienceFilterRepository.hasMaxGroupPrice(maxGroupPrice));

        return experienceRepository.findAll(spec);
    }
}