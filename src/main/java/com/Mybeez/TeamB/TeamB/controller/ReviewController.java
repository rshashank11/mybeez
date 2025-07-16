package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.model.Review;
import com.Mybeez.TeamB.TeamB.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
//@CrossOrigin
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepo;

    @PostMapping
    public ResponseEntity<?> addReview(@RequestBody Review review) {
        Review saved = reviewRepo.save(review);
        return ResponseEntity.ok(saved);
    }
}
