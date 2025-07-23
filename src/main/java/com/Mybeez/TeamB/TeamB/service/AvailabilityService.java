package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.payload.DailyAvailabilityDTO;
import com.Mybeez.TeamB.TeamB.payload.GroupAvailabilityResponse;
import com.Mybeez.TeamB.TeamB.payload.SlotDTO;
import com.Mybeez.TeamB.TeamB.model.Availability;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.repository.BookingRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AvailabilityService {

    @Autowired
    private ExperienceRepository experienceRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Transactional(readOnly = true)
    public GroupAvailabilityResponse getGroupAvailability(Long experienceId) {
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new EntityNotFoundException("Experience not found with id: " + experienceId));

        List<Availability> futureSlots = experience.getAvailability().stream()
                .filter(slot -> !slot.getDate().isBefore(LocalDate.now()))
                .toList();

        // If there are no future slots, return an empty response early
        if (futureSlots.isEmpty()) {
            return new GroupAvailabilityResponse(experience.getGroupPricePerPerson(), List.of());
        }

        // Get a list of IDs to query for booked guests
        List<Integer> availabilityIds = futureSlots.stream().map(Availability::getId).toList();

        // Fetch the total booked guests for all relevant slots in a single query
        Map<Integer, Long> bookedGuestsMap = bookingRepository.findTotalBookedGuestsForAvailabilityIds(availabilityIds)
                .stream()
                .collect(Collectors.toMap(
                        obj -> (Integer) obj[0], // availability.id
                        obj -> (Long) obj[1]      // SUM(numberOfGuests)
                ));

        // Map Availability to SlotDTO, calculating the real spotsLeft
        List<SlotDTO> slotDTOs = futureSlots.stream()
                .map(slot -> {
                    int capacity = slot.getCapacity();
                    // Get booked guests for this slot, defaulting to 0 if no bookings exist
                    int bookedGuests = bookedGuestsMap.getOrDefault(slot.getId(), 0L).intValue();
                    int spotsLeft = capacity - bookedGuests;

                    // Only return a DTO if there are spots left
                    return spotsLeft > 0 ? new SlotDTO(slot.getId(), slot.getStartTime(), slot.getEndTime(), spotsLeft) : null;
                })
                .filter(java.util.Objects::nonNull) // Filter out the nulls
                .toList();

        // Group the valid slots by date
        Map<LocalDate, List<SlotDTO>> slotsByDate = slotDTOs.stream()
                .collect(Collectors.groupingBy(
                        slot -> futureSlots.stream()
                                .filter(av -> av.getId().equals(slot.availabilityId()))
                                .findFirst().get().getDate()
                ));

        // Convert the map to the final sorted list
        List<DailyAvailabilityDTO> dailyAvailabilityList = slotsByDate.entrySet().stream()
                .map(entry -> new DailyAvailabilityDTO(entry.getKey(), entry.getValue()))
                .sorted((d1, d2) -> d1.date().compareTo(d2.date()))
                .collect(Collectors.toList());

        return new GroupAvailabilityResponse(experience.getGroupPricePerPerson(), dailyAvailabilityList);
    }
}