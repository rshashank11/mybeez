package com.Mybeez.TeamB.TeamB.payload;

import java.time.LocalTime;

public record SlotDTO(
        Integer availabilityId,
        LocalTime startTime,
        LocalTime endTime,
        Integer spotsLeft
) {}