package com.Mybeez.TeamB.TeamB.payload;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ReviewDTO {
    private String reviewerName;
    private String reviewText;
    private int rating;
}
