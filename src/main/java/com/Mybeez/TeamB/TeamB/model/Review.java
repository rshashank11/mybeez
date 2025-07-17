package com.Mybeez.TeamB.TeamB.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "reviews")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "experience_id", nullable = false)
    @JsonBackReference("experience-reviews")
    private Experience experience;

    private String reviewerName;

    @Column(columnDefinition = "TEXT")
    private String reviewText;

    @Column(nullable = false)
    private int rating;

    private LocalDateTime createdAt = LocalDateTime.now();

    @PrePersist // ✅ Add this annotation
    protected void onCreate() {
        this.createdAt = LocalDateTime.now(); // Set time just before saving
    }
}
