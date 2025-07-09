package com.mybeez.teamb.controller;

import com.mybeez.teamb.model.Experience;
import com.mybeez.teamb.service.ExperienceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experiences")
@CrossOrigin(origins = "http://localhost:3000") // allow React dev server
public class ExperienceController {

    @Autowired
    private ExperienceService experienceService;

    @GetMapping
    public List<Experience> getAllExperiences() {
        return experienceService.getAllExperiences();
    }

    @GetMapping("/filter")
    public List<Experience> filterExperiences(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) Experience.SessionType sessionType,
            @RequestParam(required = false) Integer minDuration,
            @RequestParam(required = false) Integer maxDuration,
            @RequestParam(required = false) Integer minPrice,
            @RequestParam(required = false) Integer maxPrice
    ) {
        return experienceService.filterExperiences(
                keyword,
                categoryId,
                sessionType,
                minDuration,
                maxDuration,
                minPrice,
                maxPrice
        );
    }
}
