package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.payload.ExperienceDTO;
import com.Mybeez.TeamB.TeamB.service.ExperienceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experiences")
//@CrossOrigin(origins = "*")
public class ExperienceController {

    @Autowired
    private ExperienceService experienceService;

    @GetMapping
    public ResponseEntity<List<ExperienceDTO>> getAllExperiences() {
        // We need a new method in ExperienceService for this
        return ResponseEntity.ok(experienceService.getAllExperiences());
    }

    @GetMapping(value = "/{id}", produces = "application/json")
    public ResponseEntity<ExperienceDTO> getExperience(@PathVariable Long id) {
        return ResponseEntity.ok(experienceService.getExperienceById(id));
    }

    @GetMapping("/filter-experiences")
    public ResponseEntity<List<ExperienceDTO>> filterExperiences(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String sessionType,
            @RequestParam(required = false) Integer minDuration,
            @RequestParam(required = false) Integer maxDuration,
            @RequestParam(required = false) Integer minGroupPrice,
            @RequestParam(required = false) Integer maxGroupPrice) {

        List<ExperienceDTO> dtos = experienceService.filterExperiences(
               keyword, categoryId, location, sessionType, minDuration, maxDuration, minGroupPrice, maxGroupPrice);

        return ResponseEntity.ok(dtos);
    }

}
