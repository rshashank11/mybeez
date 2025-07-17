package com.Mybeez.TeamB.TeamB.payload;

import com.Mybeez.TeamB.TeamB.entity.WishlistItem;
import lombok.Getter;
import lombok.Setter;

// This DTO will hold the information needed for the wishlist page cards.
@Getter
@Setter
public class WishlistItemDTO {

    private Long wishlistItemId; // The ID of the wishlist item itself, for easy removal
    private Long experienceId;
    private String title;
    private String location;
    private String imageUrl;

    public WishlistItemDTO(WishlistItem item) {
        this.wishlistItemId = item.getId();
        this.experienceId = item.getExperience().getId();
        this.title = item.getExperience().getTitle();
        this.location = item.getExperience().getLocation();
        this.imageUrl = item.getExperience().getImageUrl();
    }
}