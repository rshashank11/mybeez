package com.mybeez.teamb.controller;

import com.mybeez.teamb.model.Experience;
import com.mybeez.teamb.service.ExperienceFilterService;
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
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) Integer minPrice,
            @RequestParam(required = false) Integer maxPrice,
            @RequestParam(required = false) Integer maxDuration
    ) {
        return experienceFilterService.filterExperiences(categoryId, minPrice, maxPrice, maxDuration);
    }
}
