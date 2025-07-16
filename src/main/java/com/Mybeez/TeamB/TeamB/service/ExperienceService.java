package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.exception.ResourceNotFoundException;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.payload.ExperienceDTO;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceSpecifications;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExperienceService {

    @Autowired
    private ExperienceRepository experienceRepository;



    public List<ExperienceDTO> getAllExperiences() {
        return experienceRepository.findAll().stream()
                .map(ExperienceDTO::new)
                .collect(Collectors.toList());
    }

//    public ExperienceDTO getExperienceById(Long id) {
//        Experience experience = experienceRepository.findById(id)
//                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id " + id));
//
//        return new ExperienceDTO(experience);
//    }

    public ExperienceDTO getExperienceById(Long id) {
        // ✅ CHANGE THIS LINE to use the new method
        Experience experience = experienceRepository.findByIdWithHost(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id " + id));

        return new ExperienceDTO(experience);
    }

    public List<ExperienceDTO> filterExperiences(
            String keyword,
            Long categoryId,
            String location,
            String sessionType,
            Integer minDuration,
            Integer maxDuration,
            Integer minGroupPrice,
            Integer maxGroupPrice
    ) {
        // ✅ Start with a base specification that does nothing.
        // This is the modern replacement for the deprecated `where(null)`
        Specification<Experience> spec = Specification.where((root, query, criteriaBuilder) -> criteriaBuilder.conjunction());

        // Conditionally add filters to the specification chain
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and(ExperienceSpecifications.hasKeyword(keyword));
        }
        if (categoryId != null) {
            spec = spec.and(ExperienceSpecifications.hasCategory(categoryId));
        }
        if (location != null && !location.isEmpty()) {
            spec = spec.and(ExperienceSpecifications.hasLocation(location));
        }
        if (sessionType != null && !sessionType.isEmpty()) {
            spec = spec.and(ExperienceSpecifications.hasSessionType(sessionType));
        }
        if (minDuration != null) {
            spec = spec.and(ExperienceSpecifications.hasMinDuration(minDuration));
        }
        if (maxDuration != null) {
            spec = spec.and(ExperienceSpecifications.hasMaxDuration(maxDuration));
        }
        if (minGroupPrice != null) {
            spec = spec.and(ExperienceSpecifications.hasMinGroupPrice(minGroupPrice));
        }
        if (maxGroupPrice != null) {
            spec = spec.and(ExperienceSpecifications.hasMaxGroupPrice(maxGroupPrice));
        }

        List<Experience> filteredExperiences = experienceRepository.findAll(spec);

        return filteredExperiences.stream()
                .map(ExperienceDTO::new)
                .collect(Collectors.toList());
    }
}