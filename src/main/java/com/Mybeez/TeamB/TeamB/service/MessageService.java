package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.exception.UnauthorizedException;
import com.Mybeez.TeamB.TeamB.model.Conversation;
import com.Mybeez.TeamB.TeamB.model.Message;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.ConversationDTO;
import com.Mybeez.TeamB.TeamB.payload.MessageRequest;
import com.Mybeez.TeamB.TeamB.repository.ConversationRepository;
import com.Mybeez.TeamB.TeamB.repository.MessageRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class MessageService {

    @Autowired
    private MessageRepository messageRepository;
    @Autowired
    private ConversationRepository conversationRepository;
    @Autowired
    private UserRepository userRepository;

    @Transactional
    public Message sendMessage(MessageRequest messageRequest, Long senderId) {
        // Find the sender and recipient users from DB
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new EntityNotFoundException("Sender not found with id: " + senderId));
        User recipient = userRepository.findById(messageRequest.getRecipientId())
                .orElseThrow(() -> new EntityNotFoundException("Recipient not found with id: " + messageRequest.getRecipientId()));

        // Look for an existing conversation between these 2 users
        Conversation conversation = conversationRepository.findConversationBetweenUsers(senderId, recipient.getId())
                .orElseGet(() -> {
                    Conversation newConversation = new Conversation();
                    newConversation.setParticipants(new HashSet<>(Set.of(sender, recipient)));
                    return conversationRepository.save(newConversation);
                });
        conversation.setUpdatedAt(LocalDateTime.now());

        Message message = Message.builder()
                .conversation(conversation)
                .sender(sender)
                .content(messageRequest.getContent())
                .build();

        return messageRepository.save(message);
    }

    @Transactional(readOnly = true)
    public List<ConversationDTO> getConversationsForUser(Long userId) {
        List<Conversation> conversations = conversationRepository.findByParticipantIdOrderByUpdatedAtDesc(userId);
        return conversations.stream()
                .map(conversation -> new ConversationDTO(conversation, userId))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ConversationDTO getConversationById(Long conversationId, Long userId) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new EntityNotFoundException("Conversation not found"));

        // Security check: Make sure the current user is actually part of this conversation
        boolean isParticipant = conversation.getParticipants().stream().anyMatch(p -> p.getId().equals(userId));
        if (!isParticipant) {
            throw new UnauthorizedException("User is not authorized to view this conversation.");
        }

        return new ConversationDTO(conversation);
    }
}
