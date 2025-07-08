package com.Mybeez.TeamB.TeamB.experience.repository;

import com.Mybeez.TeamB.TeamB.experience.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

public interface ExperienceRepository extends JpaRepository<Experience, Integer> {
    List<Experience> findByHostId(Integer hostId);
}
