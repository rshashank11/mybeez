package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.entity.WishlistItem; // ✅ Import correct class
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import com.Mybeez.TeamB.TeamB.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WishlistService {

    @Autowired
    private WishlistRepository wishlistRepository;

    @Autowired
    private ExperienceRepository experienceRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Change the return type
    public List<WishlistItem> getWishlist(Long userId) {
        return wishlistRepository.findByUserId(userId);
    }

    // ... other methods remain the same
    public void addToWishlist(Long userId, Long experienceId) {
        User user = userRepository.findById(userId).orElseThrow();
        Experience exp = experienceRepository.findById(experienceId).orElseThrow();

        WishlistItem item = WishlistItem.builder()
                .user(user)
                .experience(exp)
                .build();

        wishlistRepository.save(item);
    }

    public void removeFromWishlist(Long userId, Long experienceId) {
        wishlistRepository.deleteByUserIdAndExperienceId(userId, experienceId);
    }

    public void removeFromWishlistById(Long wishlistItemId) {
        wishlistRepository.deleteById(wishlistItemId);
    }
}