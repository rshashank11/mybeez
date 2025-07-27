package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.model.Booking;
import com.Mybeez.TeamB.TeamB.payload.BookingRequest;
import com.Mybeez.TeamB.TeamB.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping
    public ResponseEntity<Booking> createBooking(
            @Valid @RequestBody BookingRequest bookingRequest

    ) {
        // For now, we'll use a hardcoded user ID
        // LAter would get this from the security context
        Long currentUserId = 1L;

        Booking booking = bookingService.createBooking(bookingRequest, currentUserId);
        return ResponseEntity.ok(booking);
    }
}