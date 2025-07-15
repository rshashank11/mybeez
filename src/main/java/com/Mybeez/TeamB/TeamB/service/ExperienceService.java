package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.exception.ResourceNotFoundException;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.Review;
import com.Mybeez.TeamB.TeamB.payload.ExperienceDTO;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.Mybeez.TeamB.TeamB.repository.ExperienceSpecifications;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExperienceService {

    @Autowired
    private ExperienceRepository experienceRepository;

    public ExperienceDTO getExperienceById(Long id) {
        Experience experience = experienceRepository.findById(id)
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
        Specification<Experience> spec = Specification.where(null);

        spec = spec.and(ExperienceSpecifications.hasKeyword(keyword));
        spec = spec.and(ExperienceSpecifications.hasCategory(categoryId));
        spec = spec.and(ExperienceSpecifications.hasLocation(location));
        spec = spec.and(ExperienceSpecifications.hasSessionType(sessionType));
        spec = spec.and(ExperienceSpecifications.hasMinDuration(minDuration));
        spec = spec.and(ExperienceSpecifications.hasMaxDuration(maxDuration));
        spec = spec.and(ExperienceSpecifications.hasMinGroupPrice(minGroupPrice));
        spec = spec.and(ExperienceSpecifications.hasMaxGroupPrice(maxGroupPrice));

        List<Experience> filteredExperiences = experienceRepository.findAll(spec);

        return filteredExperiences.stream()
                .map(ExperienceDTO::new)
                .collect(Collectors.toList());
    }
}

