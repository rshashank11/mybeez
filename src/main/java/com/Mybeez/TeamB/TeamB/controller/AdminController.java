package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.exception.UserNotFoundException; // <-- 1. IMPORT
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.model.UserRole;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/approve-host/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> approveHostApplication(@PathVariable Long userId) {
        // --- THIS IS THE FIX ---
        // Use the new, specific exception when the user is not found.
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));
        // --- END OF FIX ---

        user.setRole(UserRole.HOST);
        user.setActive(true);

        userRepository.save(user);

        return ResponseEntity.ok("Host application approved and user enabled.");
    }
}
