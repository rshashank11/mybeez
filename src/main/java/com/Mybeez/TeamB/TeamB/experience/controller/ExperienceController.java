package com.Mybeez.TeamB.TeamB.experience.controller;

import com.Mybeez.TeamB.TeamB.experience.dto.ExperienceRequest;
import com.Mybeez.TeamB.TeamB.experience.service.ExperienceService;
import com.Mybeez.TeamB.TeamB.experience.model.Experience;
import com.Mybeez.TeamB.TeamB.user.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/experiences")
@PreAuthorize("hasRole('HOST')")
public class ExperienceController {

    @Autowired
    private ExperienceService experienceService;

    @Autowired
    private UserService userService;


    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@RequestBody ExperienceRequest request,
                                                      @AuthenticationPrincipal UserDetails userDetails) {
        Integer hostId = userService.getUserIdFromUsername(userDetails.getUsername());
        Experience exp = experienceService.createExperience(request, hostId);
        return ResponseEntity.ok(Map.of("id", exp.getId()));
    }



}
