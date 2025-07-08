package com.Mybeez.TeamB.TeamB.experience.model;

import com.Mybeez.TeamB.TeamB.user.model.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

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

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String location;

    @OneToMany(mappedBy = "experience", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Availability> availability;

    @OneToMany(mappedBy = "experience", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Image> images;

    @ElementCollection(targetClass = SessionType.class)
    @Enumerated(EnumType.STRING)
    @CollectionTable(name = "experience_session_types", joinColumns = @JoinColumn(name = "experience_id"))
    @Column(name = "session_type")
    private Set<SessionType> sessionTypes;

    @Column(name = "group_price_per_person")
    private Integer groupPricePerPerson;

    @Column(name = "private_price_per_session")
    private Integer privatePrice;

    @Column(name = "group_min_attendees")
    private Integer groupMinAttendees;

//    @Column(name = "group_max_attendees")
//    private Integer groupMaxAttendees;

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

    public void addAvailability(Availability availability) {
        if (this.availability == null) {
            this.availability = new ArrayList<>();
        }
        this.availability.add(availability);
        availability.setExperience(this);
    }

    public void addImage(Image image) {
        if (this.images == null) {
            this.images = new ArrayList<>();
        }
        this.images.add(image);
        image.setExperience(this);
    }

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = this.createdAt;
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}