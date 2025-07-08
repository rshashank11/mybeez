package com.Mybeez.TeamB.TeamB.experience.dto;

import java.util.List;
import java.util.Set;

import com.Mybeez.TeamB.TeamB.experience.model.SessionType;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ExperienceRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Location is required")
    private String location;

    @NotEmpty(message = "At least one session type must be selected")
    private Set<SessionType> sessionTypes;
    
    @Min(value = 0, message = "Group price must be 0 or more")
    private Integer groupPricePerPerson;
    
    @Min(value = 0, message = "Private price must be 0 or more")
    private Integer privatePrice;

    @Min(value = 1, message = "Minimum group attendees must be at least 1")
    private Integer groupMinAttendees;

//    @Min(value = 1, message = "Maximum group attendees must be at least 1")
//    private Integer groupMaxAttendees;

    @NotNull(message = "Category is required")
    private Integer categoryId;

    @NotEmpty(message = "At least one image URL is required")
    private List<String> imageUrls;
    
    @Valid 
    @NotEmpty(message = "At least one available slot is required")
    private List<AvailabilityDTO> availableSlots;
}