package com.mybeez.teamb.model;

import jakarta.persistence.*;
import java.sql.Timestamp;

@Entity
@Table(name = "experiences")
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int host_id;
    private int category_id;
    private String title;
    private String description;
    private String location;
    private int duration_minutes;

    @Enumerated(EnumType.STRING)
    private SessionType session_type;

    private int groupPricePerPerson;
    private int privatePrice;
    private int groupMinAttendees;
    private int groupMaxAttendees;
    private double rating;
    private int reviews_count;

    private Timestamp created_at;
    private Timestamp updated_at;

    public enum SessionType {
        Individual,
        Group
    }

    // --- Getters & Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public int getHost_id() { return host_id; }
    public void setHost_id(int host_id) { this.host_id = host_id; }

    public int getCategory_id() { return category_id; }
    public void setCategory_id(int category_id) { this.category_id = category_id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public int getDuration_minutes() { return duration_minutes; }
    public void setDuration_minutes(int duration_minutes) { this.duration_minutes = duration_minutes; }

    public SessionType getSession_type() { return session_type; }
    public void setSession_type(SessionType session_type) { this.session_type = session_type; }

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

    public int getReviews_count() { return reviews_count; }
    public void setReviews_count(int reviews_count) { this.reviews_count = reviews_count; }

    public Timestamp getCreated_at() { return created_at; }
    public void setCreated_at(Timestamp created_at) { this.created_at = created_at; }

    public Timestamp getUpdated_at() { return updated_at; }
    public void setUpdated_at(Timestamp updated_at) { this.updated_at = updated_at; }
}
