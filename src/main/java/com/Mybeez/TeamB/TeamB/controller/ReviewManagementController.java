package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.payload.ReviewManagementDTO;
import com.Mybeez.TeamB.TeamB.model.Review;
import com.Mybeez.TeamB.TeamB.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/reviews")
public class ReviewManagementController {

    @Autowired
    private ReviewRepository reviewRepository;

    @GetMapping
    public Page<ReviewManagementDTO> getAllReviews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<Review> reviewsPage = reviewRepository.findAll(pageable);

        return reviewsPage.map(r -> new ReviewManagementDTO(
                r.getId(),
                r.getReviewerName(),
                r.getExperience() != null ? r.getExperience().getId() : null,
                r.getRating(),
                r.getReviewText(),
                r.getCreatedAt()
        ));
    }
}
