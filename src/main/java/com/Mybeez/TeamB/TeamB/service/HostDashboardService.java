package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.model.Review;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.HostDashboardDTO;
import com.Mybeez.TeamB.TeamB.payload.ReviewDTO;
import com.Mybeez.TeamB.TeamB.repository.BookingRepository;
import com.Mybeez.TeamB.TeamB.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class HostDashboardService {

    @Autowired
    private BookingRepository bookingRepository; // Assuming you have these repositories
    @Autowired
    private ReviewRepository reviewRepository;

    @Transactional(readOnly = true)
    public HostDashboardDTO getDashboardData(User host) {
        HostDashboardDTO dto = new HostDashboardDTO();

        // In a real application, you would calculate these stats from  bookings table.
        // For now, we'll keep these as placeholders.
        dto.setUpcomingBookings(12L);
        dto.setUnreadMessages(3L);
        dto.setTotalEarningsMonth(new BigDecimal("1250.00"));
        dto.setOverallRating(4.9);
        dto.setMostPopularExperience("Authentic Italian Pasta Making");
        dto.setPendingRequests(2L);

        // Fetch the 3 most recent reviews for this host from the database.
        List<Review> recentReviews = reviewRepository.findFirst3ByExperience_Host_IdOrderByCreatedAtDesc(host.getId());

        // Map the Review entities to ReviewDTOs.
        List<ReviewDTO> reviewDTOs = recentReviews.stream()
                .map(review -> {
                    ReviewDTO reviewDto = new ReviewDTO();
                    reviewDto.setId(review.getId());
                    reviewDto.setReviewerName(review.getReviewerName());
                    reviewDto.setExperienceTitle(review.getExperience().getTitle());
                    reviewDto.setReviewText(review.getReviewText());
                    reviewDto.setRating(review.getRating());
                    return reviewDto;
                })
                .collect(Collectors.toList());

        dto.setRecentReviews(reviewDTOs);

        return dto;
    }
}