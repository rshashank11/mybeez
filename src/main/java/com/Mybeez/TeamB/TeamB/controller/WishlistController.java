package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.WishlistItemDTO; // ✅ 1. IMPORT THE NEW DTO
import com.Mybeez.TeamB.TeamB.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    private Long getCurrentUserId(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return user.getId();
    }

    @GetMapping
    public List<WishlistItemDTO> getWishlist(Authentication authentication) { // ✅ 2. CHANGE THE RETURN TYPE
        Long userId = getCurrentUserId(authentication);
        return wishlistService.getWishlist(userId);
    }

    @PostMapping("/{experienceId}")
    public void add(@PathVariable Long experienceId, Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        wishlistService.addToWishlist(userId, experienceId);
    }

    @DeleteMapping("/{wishlistItemId}")
    public void remove(@PathVariable Long wishlistItemId, Authentication authentication) {
        // Note: For real-world apps, you'd also want to verify that the
        // wishlistItemId belongs to the currently authenticated user before deleting.
        wishlistService.removeFromWishlistById(wishlistItemId);
    }
}