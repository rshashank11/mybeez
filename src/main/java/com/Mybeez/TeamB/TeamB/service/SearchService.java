package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SearchService {

    private final ExperienceRepository experienceRepository;

    public SearchService(ExperienceRepository experienceRepository) {
        this.experienceRepository = experienceRepository;
    }

    public List<Experience> searchExperiences(String keyword) {
        return experienceRepository.searchByKeyword(keyword.toLowerCase());
    }
}
