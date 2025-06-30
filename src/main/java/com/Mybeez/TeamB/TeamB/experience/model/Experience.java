package com.Mybeez.TeamB.TeamB.experience.model;

import java.time.LocalDateTime;
import java.util.Set;

import com.Mybeez.TeamB.TeamB.user.model.User;

import jakarta.persistence.*;
import lombok.*;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
@Table(name = "experiences")
public class Experience {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String location;

    private Integer durationMinutes;


    @ElementCollection(targetClass = SessionType.class)
    @Enumerated(EnumType.STRING)
    @CollectionTable(name = "session_types", joinColumns = @JoinColumn(name = "experience_id"))
    @Column(name = "session_type")
    private Set<SessionType> sessionTypes;


    private Integer groupPricePerPerson;

    private Integer privatePrice;

    private Integer groupMinAttendees;

    private Integer groupMaxAttendees;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;


    @ManyToOne
    @JoinColumn(name = "host_id", nullable = false)
    private User host;

    @ManyToOne
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Enumerated(EnumType.STRING)
    private ExperienceStatus status;

    //Saves time when entity first saved
    @PrePersist
    public void prePersist() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    //Saves when there is an update
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

}
