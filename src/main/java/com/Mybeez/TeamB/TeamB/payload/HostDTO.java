package com.Mybeez.TeamB.TeamB.payload;

import com.Mybeez.TeamB.TeamB.model.User; // ✅ Added import
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class HostDTO {
    private String firstName;
    private String summary;
    private String profilePictureUrl;
    private String lastName;

    public HostDTO(User host) {
        if (host != null) {
            this.firstName = host.getFirstName();
            this.lastName = host.getLastName();
            this.summary = host.getSummary();
            this.profilePictureUrl = host.getProfilePictureUrl();
        }
    }
}