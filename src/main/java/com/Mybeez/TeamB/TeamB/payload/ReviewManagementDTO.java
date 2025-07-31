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
    private boolean approved;

    public ReviewManagementDTO(Long id, String reviewerName, Long experienceId, int rating, String reviewText, LocalDateTime createdAt, boolean approved) {
        this.id = id;
        this.reviewerName = reviewerName;
        this.experienceId = experienceId;
        this.rating = rating;
        this.reviewText = reviewText;
        this.createdAt = createdAt;
        this.approved = approved;
    }
}
