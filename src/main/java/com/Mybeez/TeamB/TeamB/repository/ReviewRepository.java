package com.Mybeez.TeamB.TeamB.repository;

import com.Mybeez.TeamB.TeamB.model.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.Mybeez.TeamB.TeamB.model.ReviewStatus;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByExperienceId(Long experienceId);

    List<Review> findFirst3ByExperience_Host_IdOrderByCreatedAtDesc(Long hostId);



    Page<Review> findByStatus(ReviewStatus status, Pageable pageable);

}
