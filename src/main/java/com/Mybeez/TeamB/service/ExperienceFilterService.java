package com.mybeez.teamb.service;

import com.mybeez.teamb.model.Experience;
import com.mybeez.teamb.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperienceFilterService {

    @Autowired
    private ExperienceRepository experienceRepository;

    public List<Experience> filterExperiences(Integer categoryId, Integer minPrice, Integer maxPrice, Integer maxDuration) {
        return experienceRepository.findAll().stream()
                .filter(exp -> categoryId == null || exp.getCategoryId() == categoryId)
                .filter(exp -> minPrice == null || exp.getGroupPricePerPerson() >= minPrice)
                .filter(exp -> maxPrice == null || exp.getGroupPricePerPerson() <= maxPrice)
                .filter(exp -> maxDuration == null || exp.getDurationMinutes() <= maxDuration)
                .toList();
    }
}
