package com.Mybeez.TeamB.TeamB.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Data
@Entity
@Table(name = "host_profiles")
public class HostProfile {

    @Id
    private Long id; // This will be the same as the User's ID

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId // Links this entity's ID to the User's ID
    @JoinColumn(name = "id")
    @JsonIgnore // Prevents infinite loops when serializing to JSON
    private User user;

    // --- Profile Fields ---
    private String phoneNumber;
    private String companyName;
    @Column(columnDefinition = "TEXT")
    private String bio;
    private String profilePictureUrl;

    // --- Application Tracking Fields ---
    private String applicationStatus = "PENDING"; // PENDING, APPROVED, REJECTED
    private String idVerificationUrl;
    private String idVerificationStatus = "PENDING";
    private boolean agreedToTerms = false;
}