package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.entity.WishlistItem;
import com.Mybeez.TeamB.TeamB.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    private final Long DUMMY_USER_ID = 1L;

    @GetMapping
    public List<WishlistItem> getWishlist() {
        return wishlistService.getWishlist(DUMMY_USER_ID);
    }

    @PostMapping("/{experienceId}")
    public void add(@PathVariable Long experienceId) {
        wishlistService.addToWishlist(DUMMY_USER_ID, experienceId);
    }

    @DeleteMapping("/{wishlistItemId}")
    public void remove(@PathVariable Long wishlistItemId) {
        wishlistService.removeFromWishlistById(wishlistItemId);
    }
}