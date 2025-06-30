package com.Mybeez.TeamB.TeamB.experience.dto;

import com.Mybeez.TeamB.TeamB.experience.model.SessionType;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

@Getter
@Setter
public class ExperienceRequest {
    private String title;
    private String description;
    private String location;
    private Integer durationMinutes;
    private Set<SessionType> sessionTypes;
    private Integer groupPricePerPerson;
    private Integer privatePrice;
    private Integer groupMinAttendees;
    private Integer groupMaxAttendees;
    private Integer categoryId;
}
