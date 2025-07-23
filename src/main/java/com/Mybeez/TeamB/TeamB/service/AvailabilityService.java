package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.payload.DailyAvailabilityDTO;
import com.Mybeez.TeamB.TeamB.payload.GroupAvailabilityResponse;
import com.Mybeez.TeamB.TeamB.payload.SlotDTO;
import com.Mybeez.TeamB.TeamB.model.Availability;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.repository.AvailabilityRepository;
import com.Mybeez.TeamB.TeamB.repository.BookingRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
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
    @Autowired
    private AvailabilityRepository availabilityRepository;

    @Transactional(readOnly = true)
    public GroupAvailabilityResponse getGroupAvailability(Long experienceId) {
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new EntityNotFoundException("Experience not found: " + experienceId));
        List<Availability> futureSlots = availabilityRepository.findByExperienceIdAndCapacityGreaterThan(experienceId, 1)
                .stream()
                .filter(slot -> !slot.getDate().isBefore(LocalDate.now()))
                .toList();
        return createAvailabilityResponse(experience.getGroupPricePerPerson(), futureSlots);
    }

    @Transactional(readOnly = true)
    public GroupAvailabilityResponse getPrivateAvailability(Long experienceId) {
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new EntityNotFoundException("Experience not found: " + experienceId));
        List<Availability> privateSlots = availabilityRepository.findByExperienceIdAndCapacity(experienceId, 1)
                .stream()
                .filter(slot -> !slot.getDate().isBefore(LocalDate.now()))
                .toList();
        return createAvailabilityResponse(experience.getPrivatePrice(), privateSlots);
    }

    private GroupAvailabilityResponse createAvailabilityResponse(BigDecimal price, List<Availability> slots) {
        if (slots.isEmpty()) {
            return new GroupAvailabilityResponse(price, List.of());
        }

        List<Integer> availabilityIds = slots.stream().map(Availability::getId).toList();
        Map<Integer, Long> bookedGuestsMap = bookingRepository.findTotalBookedGuestsForAvailabilityIds(availabilityIds)
                .stream()
                .collect(Collectors.toMap(obj -> (Integer) obj[0], obj -> (Long) obj[1]));


        List<SlotDTO> slotDTOs = slots.stream()
                .map(slot -> {
                    int bookedGuests = bookedGuestsMap.getOrDefault(slot.getId(), 0L).intValue();
                    int spotsLeft = slot.getCapacity() - bookedGuests;
                    return new SlotDTO(slot.getId(), slot.getStartTime(), slot.getEndTime(), spotsLeft);
                })
                .collect(Collectors.toList());

        Map<LocalDate, List<SlotDTO>> slotsByDate = slotDTOs.stream()
                .collect(Collectors.groupingBy(
                        slotDTO -> slots.stream()
                                .filter(av -> av.getId().equals(slotDTO.availabilityId()))
                                .findFirst()
                                .map(Availability::getDate)
                                .orElse(null)
                ));

        List<DailyAvailabilityDTO> dailyList = slotsByDate.entrySet().stream()
                .filter(entry -> entry.getKey() != null)
                .map(entry -> new DailyAvailabilityDTO(entry.getKey(), entry.getValue()))
                .sorted((d1, d2) -> d1.date().compareTo(d2.date()))
                .collect(Collectors.toList());

        return new GroupAvailabilityResponse(price, dailyList);
    }
}