package com.Mybeez.TeamB.TeamB.Integration;

import com.Mybeez.TeamB.TeamB.controller.MessageController;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.MessageRequest;
import com.Mybeez.TeamB.TeamB.security.JwtTokenProvider;
import com.Mybeez.TeamB.TeamB.service.MessageService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = MessageController.class,
        excludeAutoConfiguration = {UserDetailsServiceAutoConfiguration.class})
class MessageControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private MessageService messageService;

    // Needed by the security filter, so we mock them to avoid errors
    @MockBean private JwtTokenProvider jwtTokenProvider;
    @MockBean private com.Mybeez.TeamB.TeamB.security.UserDetailsServiceImpl userDetailsService;

    @Test
    void sendMessage_whenAuthenticatedAndValid_shouldSucceed() throws Exception {
        // Arrange
        User mockUser = new User();
        mockUser.setId(1L);
        mockUser.setEmail("testuser@example.com");

        MessageRequest request = new MessageRequest();
        request.setRecipientId(2L);
        request.setContent("This is a valid test message.");

        // Act & Assert
        mockMvc.perform(post("/api/messages/send")
                        .with(user(mockUser))
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());

        // Verify that the controller called the service correctly
        verify(messageService).sendMessage(any(MessageRequest.class), any(Long.class));
    }

    @Test
    void sendMessage_whenNotAuthenticated_shouldReturnUnauthorized() throws Exception {
        // Arrange
        MessageRequest request = new MessageRequest();
        request.setRecipientId(2L);
        request.setContent("This message should not be sent.");

        // Act & Assert
        mockMvc.perform(post("/api/messages/send")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }
}

