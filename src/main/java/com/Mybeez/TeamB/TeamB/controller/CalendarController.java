package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.model.Availability;
import com.Mybeez.TeamB.TeamB.model.PersonalScheduleEntry;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.CalendarEventResponse;
import com.Mybeez.TeamB.TeamB.payload.PersonalScheduleRequest;
import com.Mybeez.TeamB.TeamB.service.AvailabilityService;
import com.Mybeez.TeamB.TeamB.service.PersonalScheduleService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/calendar")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
@RequiredArgsConstructor
@Slf4j
public class CalendarController {

    private final PersonalScheduleService personalScheduleService;
    private final AvailabilityService availabilityService;

    /**
     * Get unified calendar events for the authenticated host
     * Shows both experience availability slots and personal schedule entries
     */
    @GetMapping("/events")
    @PreAuthorize("hasRole('HOST')")
    public ResponseEntity<List<CalendarEventResponse>> getCalendarEvents(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @AuthenticationPrincipal User currentUser) {

        log.info("Calendar request from user: {} (ID: {})", currentUser.getEmail(), currentUser.getId());
        log.info("Date range: {} to {}", startDate, endDate);

        try {
            List<CalendarEventResponse> calendarEvents = new ArrayList<>();

            // Convert LocalDateTime to LocalDate for availability queries
            LocalDate startLocalDate = startDate.toLocalDate();
            LocalDate endLocalDate = endDate.toLocalDate();

            // Get availability slots (experience events) for this host
            List<Availability> availabilities = availabilityService.getAvailabilitiesByHostAndDateRange(
                    currentUser.getId(), startLocalDate, endLocalDate);

            log.info("Found {} availability slots", availabilities.size());

            // Convert availabilities to CalendarEventResponse
            availabilities.forEach(availability -> {
                // Combine date + time to create LocalDateTime
                LocalDateTime eventStart = LocalDateTime.of(availability.getDate(), availability.getStartTime());
                LocalDateTime eventEnd = LocalDateTime.of(availability.getDate(), availability.getEndTime());

                CalendarEventResponse eventDTO = CalendarEventResponse.builder()
                        .id(availability.getId())
                        .title(availability.getExperience().getTitle())
                        .startTime(eventStart)
                        .endTime(eventEnd)
                        .type("experience")
                        .description(String.format("Available slots: %d | Duration: %d min",
                                availability.getCapacity(),
                                availability.getExperience().getDurationInMinutes()))
                        .experienceId(availability.getExperience().getId())
                        .build();
                calendarEvents.add(eventDTO);
            });

            // Get personal schedule entries for this host
            List<PersonalScheduleEntry> personalEntries = personalScheduleService
                    .getPersonalEntriesByHostAndDateRange(currentUser.getId(), startDate, endDate);

            log.info("Found {} personal entries", personalEntries.size());

            // Convert personal entries to CalendarEventResponse
            personalEntries.forEach(entry -> {
                CalendarEventResponse eventDTO = CalendarEventResponse.builder()
                        .id(entry.getId())
                        .title(entry.getTitle())
                        .startTime(entry.getStartTime())
                        .endTime(entry.getEndTime())
                        .type("personal")
                        .description(entry.getDescription())
                        .build();
                calendarEvents.add(eventDTO);
            });

            log.info("Returning {} total events", calendarEvents.size());
            return ResponseEntity.ok(calendarEvents);

        } catch (Exception e) {
            log.error("Error fetching calendar events for user {}: {}", currentUser.getId(), e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Create a new personal schedule entry for the authenticated host
     */
    @PostMapping("/personal-schedule")
    @PreAuthorize("hasRole('HOST')")
    public ResponseEntity<?> createPersonalScheduleEntry(
            @Valid @RequestBody PersonalScheduleRequest request,
            @AuthenticationPrincipal User currentUser) {

        log.info("Creating personal schedule entry for user: {} - {}",
                currentUser.getEmail(), request.getTitle());

        try {
            PersonalScheduleEntry created = personalScheduleService.createPersonalEntry(
                    currentUser.getId(), request);

            log.info("Successfully created personal schedule entry with ID: {}", created.getId());
            return ResponseEntity.status(HttpStatus.CREATED).body(created);

        } catch (IllegalArgumentException e) {
            log.warn("Invalid request for personal schedule entry: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());
        } catch (Exception e) {
            log.error("Error creating personal schedule entry for user {}: {}",
                    currentUser.getId(), e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Internal server error occurred");
        }
    }

    /**
     * Get personal schedule entries only (for management)
     */
    @GetMapping("/personal-schedule")
    @PreAuthorize("hasRole('HOST')")
    public ResponseEntity<List<PersonalScheduleEntry>> getPersonalSchedule(
            @AuthenticationPrincipal User currentUser) {

        log.info("Fetching personal schedule for user: {}", currentUser.getEmail());

        try {
            List<PersonalScheduleEntry> entries = personalScheduleService
                    .getAllPersonalEntriesByHost(currentUser.getId());

            log.debug("Found {} personal schedule entries for user {}", entries.size(), currentUser.getId());
            return ResponseEntity.ok(entries);

        } catch (Exception e) {
            log.error("Error fetching personal schedule for user {}: {}",
                    currentUser.getId(), e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Delete a personal schedule entry
     */
    @DeleteMapping("/personal-schedule/{entryId}")
    @PreAuthorize("hasRole('HOST')")
    public ResponseEntity<?> deletePersonalScheduleEntry(
            @PathVariable Long entryId,
            @AuthenticationPrincipal User currentUser) {

        log.info("Deleting personal schedule entry {} for user: {}", entryId, currentUser.getEmail());

        try {
            personalScheduleService.deletePersonalEntry(entryId, currentUser.getId());
            log.info("Successfully deleted personal schedule entry {}", entryId);
            return ResponseEntity.noContent().build();

        } catch (IllegalArgumentException e) {
            log.warn("Personal schedule entry {} not found for user {}", entryId, currentUser.getId());
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Personal schedule entry not found");
        } catch (SecurityException e) {
            log.warn("User {} attempted to delete personal schedule entry {} they don't own",
                    currentUser.getId(), entryId);
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You can only delete your own personal schedule entries");
        } catch (Exception e) {
            log.error("Error deleting personal schedule entry {} for user {}: {}",
                    entryId, currentUser.getId(), e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Internal server error occurred");
        }
    }

    /**
     * Check if a time slot is available (no conflicts with personal schedule)
     */
    @GetMapping("/availability-check")
    @PreAuthorize("hasRole('HOST')")
    public ResponseEntity<Boolean> checkTimeSlotAvailability(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startTime,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endTime,
            @AuthenticationPrincipal User currentUser) {

        log.debug("Checking time slot availability for user {} from {} to {}",
                currentUser.getId(), startTime, endTime);

        try {
            boolean isAvailable = personalScheduleService.isTimeSlotAvailable(
                    currentUser.getId(), startTime, endTime);

            log.debug("Time slot availability check result: {}", isAvailable);
            return ResponseEntity.ok(isAvailable);

        } catch (Exception e) {
            log.error("Error checking time slot availability for user {}: {}",
                    currentUser.getId(), e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}