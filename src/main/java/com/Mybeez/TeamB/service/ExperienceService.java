package com.mybeez.teamb.service;

import com.mybeez.teamb.model.Experience;
import com.mybeez.teamb.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperienceService {

    @Autowired
    private ExperienceRepository experienceRepository;

    public List<Experience> getAllExperiences() {
        return experienceRepository.findAll();
    }

    public List<Experience> filterExperiences(
            String keyword,
            Integer categoryId,
            Experience.SessionType sessionType,
            Integer minDuration,
            Integer maxDuration,
            Integer minPrice,
            Integer maxPrice
    ) {
        return experienceRepository.filterExperiences(
                keyword != null ? keyword.toLowerCase() : null,
                categoryId,
                sessionType,
                minDuration,
                maxDuration,
                minPrice,
                maxPrice
        );
    }
}
