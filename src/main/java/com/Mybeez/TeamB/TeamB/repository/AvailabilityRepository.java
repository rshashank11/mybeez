package com.Mybeez.TeamB.TeamB.repository;

import com.Mybeez.TeamB.TeamB.model.Availability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List; // <-- Make sure to import List

@Repository
public interface AvailabilityRepository extends JpaRepository<Availability, Integer> {

    // Finds all availability for an experience with a specific capacity
    List<Availability> findByExperienceIdAndCapacity(Long experienceId, Integer capacity);

    // Finds all availability for an experience with capacity greater than a value
    List<Availability> findByExperienceIdAndCapacityGreaterThan(Long experienceId, Integer capacity);

}