package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.model.User;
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
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));


        // The user's role is already HOST. We only need to activate the account.
        user.setActive(true);


        userRepository.save(user);

        return ResponseEntity.ok("Host application approved and user has been activated.");
    }
}
