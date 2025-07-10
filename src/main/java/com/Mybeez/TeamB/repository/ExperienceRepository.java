package com.mybeez.teamb.repository;

import com.mybeez.teamb.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExperienceRepository extends JpaRepository<Experience, Long> {

    // Simple keyword search across multiple fields including sessionType as string
    @Query("""
        SELECT e FROM Experience e
        WHERE LOWER(e.title) LIKE CONCAT('%', LOWER(:keyword), '%')
           OR LOWER(e.description) LIKE CONCAT('%', LOWER(:keyword), '%')
           OR LOWER(e.location) LIKE CONCAT('%', LOWER(:keyword), '%')
           OR LOWER(CAST(e.sessionType AS string)) LIKE CONCAT('%', LOWER(:keyword), '%')
    """)
    List<Experience> searchByKeyword(@Param("keyword") String keyword);

    // Flexible multi-criteria filtering with optional parameters
    @Query("""
        SELECT e FROM Experience e
        WHERE 
            (:keyword IS NULL OR 
             LOWER(e.title) LIKE CONCAT('%', LOWER(:keyword), '%') OR 
             LOWER(e.description) LIKE CONCAT('%', LOWER(:keyword), '%') OR 
             LOWER(e.location) LIKE CONCAT('%', LOWER(:keyword), '%') OR 
             LOWER(CAST(e.sessionType AS string)) LIKE CONCAT('%', LOWER(:keyword), '%'))
        AND (:categoryId IS NULL OR e.categoryId = :categoryId)
        AND (:sessionType IS NULL OR e.sessionType = :sessionType)
        AND (:minDuration IS NULL OR e.durationMinutes >= :minDuration)
        AND (:maxDuration IS NULL OR e.durationMinutes <= :maxDuration)
        AND (:minPrice IS NULL OR e.groupPricePerPerson >= :minPrice)
        AND (:maxPrice IS NULL OR e.groupPricePerPerson <= :maxPrice)
    """)
    List<Experience> filterExperiences(
            @Param("keyword") String keyword,
            @Param("categoryId") Integer categoryId,
            @Param("sessionType") Experience.SessionType sessionType,
            @Param("minDuration") Integer minDuration,
            @Param("maxDuration") Integer maxDuration,
            @Param("minPrice") Integer minPrice,
            @Param("maxPrice") Integer maxPrice
    );
}
