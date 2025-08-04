package com.Mybeez.TeamB.TeamB.repository;

import com.Mybeez.TeamB.TeamB.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    /**
     * Counts all unread messages for a given user
     * A message is considered unread for a user if they are the recipient, not the sender,
     * and the isRead flag is false.
     *
     * @param userId The ID of the user (recipient)
     * @return The total count of unread messages
     */
    @Query("SELECT count(m) FROM Message m " +
            "JOIN m.conversation c " +
            "JOIN c.participants p " +
            "WHERE p.id = :userId AND m.sender.id <> :userId AND m.isRead = false")
    long countUnreadMessagesForUser(@Param("userId") Long userId);
}