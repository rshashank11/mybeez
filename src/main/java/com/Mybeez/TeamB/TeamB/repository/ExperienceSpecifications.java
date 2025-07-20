package com.Mybeez.TeamB.TeamB.repository;

import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.SessionType; // Import the enum
import org.springframework.data.jpa.domain.Specification;

public class ExperienceSpecifications {

    public static Specification<Experience> hasCategory(Long categoryId) {
        return (root, query, cb) -> {
            if (categoryId == null) return cb.conjunction();
            return cb.equal(root.get("category").get("id"), categoryId);
        };
    }

    public static Specification<Experience> hasLocation(String location) {
        return (root, query, cb) -> {
            if (location == null || location.isEmpty()) return cb.conjunction();
            return cb.like(cb.lower(root.get("location")), "%" + location.toLowerCase() + "%");
        };
    }

    /**
     * Creates a specification to find experiences that include the given session type
     * in their collection of available session types.
     * @param sessionType The string representation of the session type (e.g., "GROUP").
     * @return A Specification for querying.
     */
    public static Specification<Experience> hasSessionType(String sessionType) {
        return (root, query, cb) -> {
            if (sessionType == null || sessionType.isEmpty()) {
                return cb.conjunction();
            }
            try {
                SessionType sessionTypeEnum = SessionType.valueOf(sessionType.toUpperCase());
                // This generates a 'MEMBER OF' clause in JPQL or an equivalent JOIN/EXISTS in SQL.
                return cb.isMember(sessionTypeEnum, root.get("sessionTypes"));
            } catch (IllegalArgumentException e) {
                // If the string isn't a valid SessionType, don't return any results.
                return cb.disjunction();
            }
        };
    }

    public static Specification<Experience> hasMinDuration(Integer minDuration) {
        return (root, query, cb) -> {
            if (minDuration == null) return cb.conjunction();
            return cb.greaterThanOrEqualTo(root.get("durationMinutes"), minDuration);
        };
    }

    public static Specification<Experience> hasMaxDuration(Integer maxDuration) {
        return (root, query, cb) -> {
            if (maxDuration == null) return cb.conjunction();
            return cb.lessThanOrEqualTo(root.get("durationMinutes"), maxDuration);
        };
    }

    public static Specification<Experience> hasMinGroupPrice(Integer minPrice) {
        return (root, query, cb) -> {
            if (minPrice == null) return cb.conjunction();
            return cb.greaterThanOrEqualTo(root.get("groupPricePerPerson"), minPrice);
        };
    }

    public static Specification<Experience> hasMaxGroupPrice(Integer maxPrice) {
        return (root, query, cb) -> {
            if (maxPrice == null) return cb.conjunction();
            return cb.lessThanOrEqualTo(root.get("groupPricePerPerson"), maxPrice);
        };
    }

    public static Specification<Experience> hasKeyword(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.trim().isEmpty()) return cb.conjunction();
            String likePattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("title")), likePattern),
                    cb.like(cb.lower(root.get("description")), likePattern)
            );
        };
    }
}