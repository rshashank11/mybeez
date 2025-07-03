package com.mybeez.teamb.repository;

import com.mybeez.teamb.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExperienceRepository extends JpaRepository<Experience, Long> {

    @Query("SELECT e FROM Experience e " +
            "WHERE LOWER(e.title) LIKE %:keyword% " +
            "OR LOWER(e.description) LIKE %:keyword% " +
            "OR LOWER(e.location) LIKE %:keyword% " +
            "OR LOWER(e.sessionType) LIKE %:keyword%")
    List<Experience> searchByKeyword(@Param("keyword") String keyword);
}
