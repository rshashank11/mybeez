package com.Mybeez.TeamB.TeamB.user.repository;

import com.Mybeez.TeamB.TeamB.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {

    // Add this method
    Optional<User> findByEmail(String email);
}