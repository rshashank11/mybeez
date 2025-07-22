package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.Mybeez.TeamB.TeamB.payload.UserStatsDTO;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public Long getUserIdFromUsername(String username) {
        return userRepository.findByEmail(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + username))
                .getId();
    }
    public UserStatsDTO getUserStats() {
        long activeCount = userRepository.countByActive(true);
        long inactiveCount = userRepository.countByActive(false);
        return new UserStatsDTO(activeCount, inactiveCount);
        long totalUsers = userRepository.count();
        long activeUsers = userRepository.countByActive(true);
        long inactiveUsers = totalUsers - activeUsers;
        return new UserStatsDTO(totalUsers, activeUsers, inactiveUsers);
    }

    public long countActiveUsers() {
        return userRepository.countByActive(true);
    }
}