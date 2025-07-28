package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.model.Review;
import com.Mybeez.TeamB.TeamB.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:3000") // Allow requests from React frontend
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepo;

    @PostMapping
    public ResponseEntity<Review> addReview(@RequestBody Review review) {
        Review saved = reviewRepo.save(review);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<Page<Review>> getAllReviews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Review> reviewsPage = reviewRepo.findAll(pageable);
        return ResponseEntity.ok(reviewsPage);
    }
}
