package com.Mybeez.TeamB.TeamB.payload;
import com.Mybeez.TeamB.TeamB.payload.HostDTO;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.ExperienceImage;
import com.Mybeez.TeamB.TeamB.model.Review;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
public class ExperienceDTO {
    private Long id;
    private String title;
    private String category;
    private Integer groupPricePerPerson;
    private Integer privatePrice;
    private String location;
    private Integer durationMinutes;
    private double rating;
    private String description;
    private List<String> imageGallery;
    private List<ReviewDTO> reviews;
    private HostDTO host;
    private String sessionType;



    public ExperienceDTO(Experience e) {
        this.id = e.getId();
        this.title = e.getTitle();
        this.host = new HostDTO(e.getHost());
        this.category = e.getCategory() != null ? e.getCategory().getName() : "Uncategorized";
        this.groupPricePerPerson = e.getGroupPricePerPerson();
        this.privatePrice = e.getPrivatePrice();
        this.location = e.getLocation();
        this.durationMinutes = e.getDurationMinutes();
        this.description = e.getDescription();
        this.sessionType = e.getSessionType() != null ? e.getSessionType().name() : "Group";


        // rating calculation
        if (e.getReviews() != null && !e.getReviews().isEmpty()) {
            this.rating = e.getReviews().stream()
                    .mapToInt(Review::getRating)
                    .average()
                    .orElse(0.0);
        } else {
            this.rating = 0.0;
        }


        this.imageGallery = (e.getImageGallery() != null)
                ? e.getImageGallery().stream()
                .map(ExperienceImage::getImageUrl)
                .limit(5) // Keep the limit for performance
                .collect(Collectors.toList())
                : new ArrayList<>();


        this.reviews = (e.getReviews() != null)
                ? e.getReviews().stream()
                .sorted(Comparator.comparing(Review::getCreatedAt).reversed())
                .map(r -> new ReviewDTO(r.getReviewerName(), r.getReviewText(), r.getRating()))
                .collect(Collectors.toList())
                : new ArrayList<>();


    }
}