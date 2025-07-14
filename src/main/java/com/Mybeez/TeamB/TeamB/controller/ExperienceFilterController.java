package com.Mybeez.TeamB.TeamB.controller;

import com.mybeez.teamb.model.Experience;
import com.Mybeez.TeamB.TeamB.service.ExperienceFilterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experiences/filter")
@CrossOrigin(origins = "http://localhost:3000")
public class ExperienceFilterController {

    @Autowired
    private ExperienceFilterService experienceFilterService;

    @GetMapping
    public List<Experience> filterExperiences(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) Experience.SessionType sessionType,
            @RequestParam(required = false) Integer minDuration,
            @RequestParam(required = false) Integer maxDuration,
            @RequestParam(required = false) Integer minPrice,
            @RequestParam(required = false) Integer maxPrice
    ) {
        return experienceFilterService.filterExperiences(keyword, categoryId, sessionType, minDuration, maxDuration, minPrice, maxPrice);
    }
}
