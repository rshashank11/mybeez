package com.Mybeez.TeamB.TeamB.payload;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ReviewDTO {
    private Long id;
    private String reviewerName;
    private Long experienceId;
    private int rating;
    private String reviewText;
    private LocalDateTime createdAt;

    public ReviewDTO(Long id, String reviewerName, Long experienceId, int rating, String reviewText, LocalDateTime createdAt) {
        this.id = id;
        this.reviewerName = reviewerName;
        this.experienceId = experienceId;
        this.rating = rating;
        this.reviewText = reviewText;
        this.createdAt = createdAt;
    }

    public ReviewDTO(String reviewerName, String reviewText, int rating) {
        this.reviewerName = reviewerName;
        this.reviewText = reviewText;
        this.rating = rating;
    }
}
