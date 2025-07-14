package com.Mybeez.TeamB.TeamB.service;

import com.mybeez.teamb.model.Experience;
import com.mybeez.teamb.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperienceFilterService {

    @Autowired
    private ExperienceRepository experienceRepository;

    public List<Experience> filterExperiences(
            String keyword,
            Integer categoryId,
            Experience.SessionType sessionType,
            Integer minDuration,
            Integer maxDuration,
            Integer minPrice,
            Integer maxPrice) {

        return experienceRepository.filterExperiences(
                keyword,
                categoryId,
                sessionType,
                minDuration,
                maxDuration,
                minPrice,
                maxPrice);
    }
}
