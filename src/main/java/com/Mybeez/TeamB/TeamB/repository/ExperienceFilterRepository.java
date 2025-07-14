package com.Mybeez.TeamB.TeamB.repository;

import com.Mybeez.TeamB.TeamB.model.Experience;
import org.springframework.data.jpa.domain.Specification;

public class ExperienceFilterRepository {

    public static Specification<Experience> hasKeyword(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isEmpty()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("title")), pattern),
                    cb.like(cb.lower(root.get("description")), pattern)
            );
        };
    }

    public static Specification<Experience> hasCategory(Long categoryId) {
        return (root, query, cb) -> categoryId == null ? null : cb.equal(root.get("category").get("id"), categoryId);
    }

    public static Specification<Experience> hasLocation(String location) {
        return (root, query, cb) -> location == null ? null : cb.like(cb.lower(root.get("location")), "%" + location.toLowerCase() + "%");
    }

    public static Specification<Experience> hasSessionType(String sessionType) {
        return (root, query, cb) -> sessionType == null ? null : cb.equal(root.get("sessionType"), sessionType);
    }

    public static Specification<Experience> hasMinDuration(Integer minDuration) {
        return (root, query, cb) -> minDuration == null ? null : cb.ge(root.get("durationMinutes"), minDuration);
    }

    public static Specification<Experience> hasMaxDuration(Integer maxDuration) {
        return (root, query, cb) -> maxDuration == null ? null : cb.le(root.get("durationMinutes"), maxDuration);
    }

    public static Specification<Experience> hasMinGroupPrice(Integer minPrice) {
        return (root, query, cb) -> minPrice == null ? null : cb.ge(root.get("groupPricePerPerson"), minPrice);
    }

    public static Specification<Experience> hasMaxGroupPrice(Integer maxPrice) {
        return (root, query, cb) -> maxPrice == null ? null : cb.le(root.get("groupPricePerPerson"), maxPrice);
    }
}
