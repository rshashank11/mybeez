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

    public ReviewDTO(String reviewerName, String reviewText, int rating) {
        this.reviewerName = reviewerName;
        this.reviewText = reviewText;
        this.rating = rating;
    }
}
