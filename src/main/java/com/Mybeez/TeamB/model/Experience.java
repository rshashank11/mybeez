package com.mybeez.teamb.model;

import jakarta.persistence.*;
import java.sql.Timestamp;

@Entity
@Table(name = "experiences")
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "host_id")
    private int hostId;

    @Column(name = "category_id")
    private int categoryId;

    private String title;
    private String description;
    private String location;

    @Column(name = "duration_minutes")
    private int durationMinutes;

    @Enumerated(EnumType.STRING)
    @Column(name = "session_type")
    private SessionType sessionType;

    // FIXED: these now map to your snake_case DB columns
    @Column(name = "group_price_per_person")
    private int groupPricePerPerson;

    @Column(name = "private_price")
    private int privatePrice;

    @Column(name = "group_min_attendees")
    private int groupMinAttendees;

    @Column(name = "group_max_attendees")
    private int groupMaxAttendees;

    private double rating;

    @Column(name = "reviews_count")
    private int reviewsCount;

    @Column(name = "created_at")
    private Timestamp createdAt;

    @Column(name = "updated_at")
    private Timestamp updatedAt;

    public enum SessionType {
        Individual,
        Group
    }

    // --- Getters & Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public int getHostId() { return hostId; }
    public void setHostId(int hostId) { this.hostId = hostId; }

    public int getCategoryId() { return categoryId; }
    public void setCategoryId(int categoryId) { this.categoryId = categoryId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public int getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(int durationMinutes) { this.durationMinutes = durationMinutes; }

    public SessionType getSessionType() { return sessionType; }
    public void setSessionType(SessionType sessionType) { this.sessionType = sessionType; }

    public int getGroupPricePerPerson() { return groupPricePerPerson; }
    public void setGroupPricePerPerson(int groupPricePerPerson) { this.groupPricePerPerson = groupPricePerPerson; }

    public int getPrivatePrice() { return privatePrice; }
    public void setPrivatePrice(int privatePrice) { this.privatePrice = privatePrice; }

    public int getGroupMinAttendees() { return groupMinAttendees; }
    public void setGroupMinAttendees(int groupMinAttendees) { this.groupMinAttendees = groupMinAttendees; }

    public int getGroupMaxAttendees() { return groupMaxAttendees; }
    public void setGroupMaxAttendees(int groupMaxAttendees) { this.groupMaxAttendees = groupMaxAttendees; }

    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }

    public int getReviewsCount() { return reviewsCount; }
    public void setReviewsCount(int reviewsCount) { this.reviewsCount = reviewsCount; }

    public Timestamp getCreatedAt() { return createdAt; }
    public void setCreatedAt(Timestamp createdAt) { this.createdAt = createdAt; }

    public Timestamp getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Timestamp updatedAt) { this.updatedAt = updatedAt; }
}
