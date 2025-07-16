package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.entity.WishlistItem;
import com.Mybeez.TeamB.TeamB.model.User; // ✅ Import User
import com.Mybeez.TeamB.TeamB.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication; // ✅ Import Authentication
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    // ✅ Helper method to get the current user's ID
    private Long getCurrentUserId(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return user.getId();
    }

    @GetMapping
    public List<WishlistItem> getWishlist(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return wishlistService.getWishlist(userId);
    }

    @PostMapping("/{experienceId}")
    public void add(@PathVariable Long experienceId, Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        wishlistService.addToWishlist(userId, experienceId);
    }

    @DeleteMapping("/{wishlistItemId}")
    public void remove(@PathVariable Long wishlistItemId) {
        wishlistService.removeFromWishlistById(wishlistItemId);
    }
}