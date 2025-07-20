package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.model.UserProfile;
import com.Mybeez.TeamB.TeamB.repository.UserProfileRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserProfileService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserProfileRepository userProfileRepository;

    @Transactional
    public UserProfile updateUserProfile(String userEmail, UserProfile profileUpdateRequest) {
        // Find the parent User object.
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + userEmail));

        // Get the associated UserProfile. If it doesn't exist (for older users), create it.
        UserProfile userProfile = user.getUserProfile();
        if (userProfile == null) {
            userProfile = new UserProfile();
            userProfile.setUser(user);
            user.setUserProfile(userProfile);
        }

        // Update all fields on the managed userProfile object from the incoming request.
        userProfile.setAboutMe(profileUpdateRequest.getAboutMe());
        userProfile.setLocation(profileUpdateRequest.getLocation());
        userProfile.setMobileNumber(profileUpdateRequest.getMobileNumber());
        userProfile.setAddress(profileUpdateRequest.getAddress());
        userProfile.setDateOfBirth(profileUpdateRequest.getDateOfBirth());
        userProfile.setLinkedinProfileUrl(profileUpdateRequest.getLinkedinProfileUrl());
        userProfile.setInstagramProfileUrl(profileUpdateRequest.getInstagramProfileUrl());


        return userProfileRepository.save(userProfile);
    }
}