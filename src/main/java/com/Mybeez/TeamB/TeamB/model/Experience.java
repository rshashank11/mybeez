package com.Mybeez.TeamB.TeamB.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "experiences")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Experience {

    @Id
    private Long id;

    private String title;
    private String description;
    private String location;

    @Column(name = "duration_minutes") // ✅ Map to the correct column
    private Integer durationMinutes;

    @Column(name = "group_price_per_person")
    private Integer price;
}