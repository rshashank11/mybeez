package com.Mybeez.TeamB.TeamB.experience.service;

import com.Mybeez.TeamB.TeamB.experience.dto.ExperienceRequest;
import com.Mybeez.TeamB.TeamB.experience.model.Experience;
import com.Mybeez.TeamB.TeamB.experience.model.Category;
import com.Mybeez.TeamB.TeamB.experience.model.ExperienceStatus;
import com.Mybeez.TeamB.TeamB.experience.model.SessionType;
import com.Mybeez.TeamB.TeamB.experience.repository.CategoryRepository;
import com.Mybeez.TeamB.TeamB.experience.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.user.model.User;
import com.Mybeez.TeamB.TeamB.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ExperienceService {

    @Autowired
    private ExperienceRepository experienceRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private CategoryRepository categoryRepository;



    public Experience createExperience(ExperienceRequest req, Integer hostId) {
        User host = userRepository.findById(hostId)
                .orElseThrow(() -> new RuntimeException("Host not found"));

        Category category = categoryRepository.findById(req.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Experience experience = Experience.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .location(req.getLocation())
                .durationMinutes(req.getDurationMinutes())
                .sessionTypes(req.getSessionTypes())
                .groupPricePerPerson(req.getGroupPricePerPerson())
                .privatePrice(req.getPrivatePrice())
                .groupMinAttendees(req.getGroupMinAttendees())
                .groupMaxAttendees(req.getGroupMaxAttendees())
                .host(host)
                .category(category)
                .status(ExperienceStatus.PENDING) // PENDING is default
                .build();

        return experienceRepository.save(experience);
    }
}
