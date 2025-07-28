package com.Mybeez.TeamB.TeamB.payload;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ReviewManagementDTO {
    private Long id;
    private String reviewerName;
    private Long experienceId;
    private int rating;
    private String reviewText;
    private LocalDateTime createdAt;

    public ReviewManagementDTO(Long id, String reviewerName, Long experienceId, int rating, String reviewText, LocalDateTime createdAt) {
        this.id = id;
        this.reviewerName = reviewerName;
        this.experienceId = experienceId;
        this.rating = rating;
        this.reviewText = reviewText;
        this.createdAt = createdAt;
    }
}
