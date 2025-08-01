package com.Mybeez.TeamB.TeamB.repository;

import com.Mybeez.TeamB.TeamB.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    /**
     * Calculates the sum of all confirmed guests for a list of availability IDs.
     * It performs the calculation in the database.
     *
     * @param availabilityIds A list of IDs for the time slots.
     * @return A list of objects where each object contains [availabilityId, totalBookedGuests].
     */
    @Query("SELECT b.availability.id, SUM(b.numberOfGuests) " +
            "FROM Booking b " +
            "WHERE b.availability.id IN :availabilityIds AND b.status = 'CONFIRMED' " +
            "GROUP BY b.availability.id")
    List<Object[]> findTotalBookedGuestsForAvailabilityIds(List<Long> availabilityIds);

    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);
}