package com.Mybeez.TeamB.TeamB.repository;

import com.Mybeez.TeamB.TeamB.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WishlistRepository extends JpaRepository<WishlistItem, Long> {
    List<WishlistItem> findByUserId(Long userId);
    void deleteByUserIdAndExperienceId(Long userId, Long experienceId);
}