package com.Mybeez.TeamB.TeamB.experience.controller;

import com.Mybeez.TeamB.TeamB.experience.dto.ExperienceRequest;
import com.Mybeez.TeamB.TeamB.experience.model.Category;
import com.Mybeez.TeamB.TeamB.experience.model.Experience;
import com.Mybeez.TeamB.TeamB.experience.service.ExperienceService;
import com.Mybeez.TeamB.TeamB.user.model.User;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/experiences")
public class ExperienceController {

    private final ExperienceService experienceService;

    public ExperienceController(ExperienceService experienceService) {
        this.experienceService = experienceService;
    }

    @PostMapping
    public ResponseEntity<Experience> createExperience(
            @Valid @RequestBody ExperienceRequest request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        User host = (User) userDetails;
        Experience createdExperience = experienceService.createExperience(request, host.getId());
        return new ResponseEntity<>(createdExperience, HttpStatus.CREATED);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getAllCategories() {
        List<Category> categories = experienceService.getAllCategories();
        return ResponseEntity.ok(categories);
    }

    @GetMapping("/host-experiences")
    public ResponseEntity<List<Experience>> getHostExperiences(@AuthenticationPrincipal UserDetails userDetails) {
        User host = (User) userDetails;
        List<Experience> experiences = experienceService.getExperiencesByHost(host.getId());
        return ResponseEntity.ok(experiences);
    }
}