package com.Mybeez.TeamB.TeamB.Unit;

import com.Mybeez.TeamB.TeamB.model.Conversation;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.MessageRequest;
import com.Mybeez.TeamB.TeamB.repository.ConversationRepository;
import com.Mybeez.TeamB.TeamB.repository.MessageRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import com.Mybeez.TeamB.TeamB.service.MessageService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MessageServiceTest {

    @Mock
    private MessageRepository messageRepository;
    @Mock
    private ConversationRepository conversationRepository;
    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private MessageService messageService;

    @Test
    void sendMessage_shouldCreateNewConversation_ifOneDoesNotExist() {
        // Arrange
        Long senderId = 1L;
        Long recipientId = 2L;
        User sender = User.builder().id(senderId).build();
        User recipient = User.builder().id(recipientId).build();
        MessageRequest request = new MessageRequest();
        request.setRecipientId(recipientId);
        request.setContent("This is a test message");

        when(userRepository.findById(senderId)).thenReturn(Optional.of(sender));
        when(userRepository.findById(recipientId)).thenReturn(Optional.of(recipient));
        // Simulate that no conversation exists between them
        when(conversationRepository.findConversationBetweenUsers(senderId, recipientId)).thenReturn(Optional.empty());
        // When a new conversation is saved, return it
        when(conversationRepository.save(any(Conversation.class))).thenAnswer(inv -> inv.getArgument(0));

        // Act
        messageService.sendMessage(request, senderId);

        // Assert
        // Verify that we tried to save a NEW conversation
        verify(conversationRepository).save(any(Conversation.class));
    }

    @Test
    void sendMessage_shouldUpdateTimestamp_onExistingConversation() {
        // Arrange
        Long senderId = 1L;
        Long recipientId = 2L;
        User sender = User.builder().id(senderId).build();
        User recipient = User.builder().id(recipientId).build();
        MessageRequest request = new MessageRequest();
        request.setRecipientId(recipientId);
        request.setContent("Another test message");

        Conversation existingConversation = Conversation.builder()
                .id(100L)
                .updatedAt(LocalDateTime.now().minusDays(1)) // Old timestamp
                .build();

        when(userRepository.findById(senderId)).thenReturn(Optional.of(sender));
        when(userRepository.findById(recipientId)).thenReturn(Optional.of(recipient));
        // Simulate that a conversation ALREADY exists
        when(conversationRepository.findConversationBetweenUsers(senderId, recipientId)).thenReturn(Optional.of(existingConversation));

        // Act
        messageService.sendMessage(request, senderId);

        // Assert
        ArgumentCaptor<Conversation> conversationCaptor = ArgumentCaptor.forClass(Conversation.class);
        // Now check that the timestamp was actually updated
        assertEquals(true, existingConversation.getUpdatedAt().isAfter(LocalDateTime.now().minusMinutes(1)));
    }
}
