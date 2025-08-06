package com.Mybeez.TeamB.TeamB.payload;

import com.Mybeez.TeamB.TeamB.model.Message;
import lombok.Data;
import java.time.LocalDateTime;

// Represents a single message within a conversation thread
@Data
public class MessageDTO {
    private Long id;
    private Long senderId;
    private String content;
    private LocalDateTime timestamp;

    public MessageDTO(Message message) {
        this.id = message.getId();
        this.senderId = message.getSender().getId();
        this.content = message.getContent();
        this.timestamp = message.getTimestamp();
    }
}