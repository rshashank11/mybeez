package com.Mybeez.TeamB.TeamB.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;


@RestController
@RequestMapping("/api/checkout")
public class CheckoutController {

    @PostMapping
    public ResponseEntity<?> checkout(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("User not authenticated");
        }

        String token = authHeader.substring(7);
        // (Optional) Validate JWT token here

        // Redirect or respond with Stripe URL
        return ResponseEntity.ok("https://your-stripe-checkout-url.com/session_id=abc123");
    }
}
