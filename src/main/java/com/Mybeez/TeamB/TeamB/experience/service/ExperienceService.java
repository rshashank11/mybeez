package com.Mybeez.TeamB.TeamB.experience.service;

import com.Mybeez.TeamB.TeamB.experience.dto.ExperienceRequest;
import com.Mybeez.TeamB.TeamB.experience.model.*;
import com.Mybeez.TeamB.TeamB.experience.repository.CategoryRepository;
import com.Mybeez.TeamB.TeamB.experience.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.user.model.User;
import com.Mybeez.TeamB.TeamB.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class ExperienceService {

    private final ExperienceRepository experienceRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;

    public ExperienceService(
            ExperienceRepository experienceRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository
    ) {
        this.experienceRepository = experienceRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional
    public Experience createExperience(ExperienceRequest req, Integer hostId) {
        User host = userRepository.findById(hostId)
                .orElseThrow(() -> new RuntimeException("Host not found with id: " + hostId));

        Category category = categoryRepository.findById(req.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + req.getCategoryId()));

        Experience experience = Experience.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .sessionTypes(req.getSessionTypes())
                .groupPricePerPerson(req.getGroupPricePerPerson()) 
                .privatePrice(req.getPrivatePrice())             
                .groupMinAttendees(req.getGroupMinAttendees())
                .host(host)
                .category(category)
                .status(ExperienceStatus.PENDING)
                .address(req.getLocation().getAddress())
                .city(req.getLocation().getCity())
                .postcode(req.getLocation().getPostcode())
                .latitude(req.getLocation().getLatitude())
                .longitude(req.getLocation().getLongitude())
                .durationInMinutes(req.getDurationInMinutes())
                .tags(req.getTags())
                .build();

        // This availability logic remains correct
        req.getAvailableSlots().forEach(slotDto -> {
            Availability availability = Availability.builder()
                    .date(LocalDate.parse(slotDto.getDate()))
                    .startTime(LocalTime.parse(slotDto.getStartTime(), DateTimeFormatter.ofPattern("HH:mm")))
                    .endTime(LocalTime.parse(slotDto.getEndTime(), DateTimeFormatter.ofPattern("HH:mm")))
                    .capacity(slotDto.getCapacity())
                    .build();
            experience.addAvailability(availability);
        });

        // Updated to handle image objects (url + publicId)
        req.getImages().forEach(imageDto -> {
            Image image = Image.builder()
                    .url(imageDto.getUrl())
                    .publicId(imageDto.getPublicId())
                    .build();
            experience.addImage(image);
        });

        return experienceRepository.save(experience);
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public List<Experience> getExperiencesByHost(Integer hostId) {
        return experienceRepository.findByHostId(hostId);
    }
}