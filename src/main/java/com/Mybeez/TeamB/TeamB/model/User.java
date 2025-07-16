package com.Mybeez.TeamB.TeamB.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    private Long id;

    @Column(name = "first_name") // ✅ Map to the correct column
    private String firstName;

    @Column(name = "last_name") // ✅ Map to the correct column
    private String lastName;

    private String email;

}