package com.Mybeez.TeamB.TeamB.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.Mybeez.TeamB.TeamB.exception.ResourceNotFoundException;
import com.Mybeez.TeamB.TeamB.model.Availability;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.ExperienceCategory;
import com.Mybeez.TeamB.TeamB.model.ExperienceStatus;
import com.Mybeez.TeamB.TeamB.model.Image;
import com.Mybeez.TeamB.TeamB.model.Location;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.ExperienceDTO;
import com.Mybeez.TeamB.TeamB.payload.ExperienceRequest;
import com.Mybeez.TeamB.TeamB.payload.LocationRequest;
import com.Mybeez.TeamB.TeamB.repository.ExperienceCategoryRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceSpecifications;
import com.Mybeez.TeamB.TeamB.repository.LocationRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;

@Service
public class ExperienceService {

    private final ExperienceRepository experienceRepository;
    private final UserRepository userRepository;
    private final ExperienceCategoryRepository experienceCategoryRepository;
    private final LocationRepository locationRepository;

    public ExperienceService(
            ExperienceRepository experienceRepository,
            UserRepository userRepository,
            ExperienceCategoryRepository experienceCategoryRepository,
            LocationRepository locationRepository) {
        this.experienceRepository = experienceRepository;
        this.userRepository = userRepository;
        this.experienceCategoryRepository = experienceCategoryRepository;
        this.locationRepository = locationRepository;
    }

    // --- Write (Command) Method ---

    @Transactional
    public Experience createExperience(ExperienceRequest req, Long hostId) {
        User host = userRepository.findById(hostId)
                .orElseThrow(() -> new ResourceNotFoundException("Host not found with id: " + hostId));

        ExperienceCategory category = experienceCategoryRepository.findById(req.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + req.getCategoryId()));

        LocationRequest locReq = req.getLocationRequest();
        Location location = locationRepository.findByAddressAndCityAndPostcode(
                locReq.getAddress(),
                locReq.getCity(),
                locReq.getPostcode()).orElseGet(() -> {
                    Location newLoc = new Location();
                    newLoc.setAddress(locReq.getAddress());
                    newLoc.setCity(locReq.getCity());
                    newLoc.setPostcode(locReq.getPostcode());
                    return locationRepository.save(newLoc);
                });

        Experience experience = Experience.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .sessionTypes(req.getSessionTypes())
                .groupPricePerPerson(req.getGroupPricePerPerson())
                .privatePrice(req.getPrivatePrice())
                .host(host)
                .category(category)
                .status(ExperienceStatus.PENDING)
                .location(location)
                .durationInMinutes(req.getDurationInMinutes())
                .tags(req.getTags())
                .build();

        req.getAvailableSlots().forEach(slotDto -> {
            Availability availability = Availability.builder()
                    .date(LocalDate.parse(slotDto.getDate()))
                    .startTime(LocalTime.parse(slotDto.getStartTime(), DateTimeFormatter.ofPattern("HH:mm")))
                    .endTime(LocalTime.parse(slotDto.getEndTime(), DateTimeFormatter.ofPattern("HH:mm")))
                    .capacity(slotDto.getCapacity())
                    .build();
            experience.addAvailability(availability);
        });

        req.getImages().forEach(imageDto -> {
            Image image = Image.builder()
                    .url(imageDto.getUrl())
                    .publicId(imageDto.getPublicId())
                    .build();
            experience.addImage(image);
        });

        return experienceRepository.save(experience);
    }

    // --- Read (Query) Methods ---

    public List<ExperienceDTO> getAllExperiences() {
        return experienceRepository.findAll().stream()
                .map(ExperienceDTO::new)
                .collect(Collectors.toList());
    }

    public ExperienceDTO getExperienceById(Long id) {
        // Remember to use JOIN FETCH in the repository for performance
        Experience experience = experienceRepository.findByIdWithHost(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id " + id));

        return new ExperienceDTO(experience);
    }

    public List<ExperienceDTO> getExperiencesByHost(Long hostId) {
        return experienceRepository.findByHostId(hostId);
    }

    public List<ExperienceCategory> getAllCategories() {
        return experienceCategoryRepository.findAll();
    }

    public List<ExperienceDTO> filterExperiences(
            String keyword,
            Long categoryId,
            String location,
            String sessionType,
            Integer minDuration,
            Integer maxDuration,
            Integer minGroupPrice,
            Integer maxGroupPrice) {
        // This is the modern replacement for the deprecated `where(null)`
        Specification<Experience> spec = (root, query, cb) -> cb.conjunction();

        // Conditionally add filters to the specification chain
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and(ExperienceSpecifications.hasKeyword(keyword));
        }
        if (categoryId != null) {
            spec = spec.and(ExperienceSpecifications.hasCategory(categoryId));
        }
        if (location != null && !location.isEmpty()) {
            spec = spec.and(ExperienceSpecifications.hasLocation(location));
        }
        if (sessionType != null && !sessionType.isEmpty()) {
            spec = spec.and(ExperienceSpecifications.hasSessionType(sessionType));
        }
        if (minDuration != null) {
            spec = spec.and(ExperienceSpecifications.hasMinDuration(minDuration));
        }
        if (maxDuration != null) {
            spec = spec.and(ExperienceSpecifications.hasMaxDuration(maxDuration));
        }
        if (minGroupPrice != null) {
            spec = spec.and(ExperienceSpecifications.hasMinGroupPrice(minGroupPrice));
        }
        if (maxGroupPrice != null) {
            spec = spec.and(ExperienceSpecifications.hasMaxGroupPrice(maxGroupPrice));
        }

        List<Experience> filteredExperiences = experienceRepository.findAll(spec);

        return filteredExperiences.stream()
                .map(ExperienceDTO::new)
                .collect(Collectors.toList());
    }

    public List<ExperienceDTO> getExperiencesByHostAndStatus(Long hostId, ExperienceStatus status) {
        return experienceRepository.findByHostIdAndStatus(hostId, status);
    }

}