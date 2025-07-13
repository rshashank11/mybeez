package com.Mybeez.TeamB.TeamB.Unit;

import com.Mybeez.TeamB.TeamB.exception.ResourceNotFoundException;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.payload.ExperienceDTO;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.service.ExperienceService;
import com.Mybeez.TeamB.TeamB.model.User;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ExperienceServiceTest {

    @Mock
    private ExperienceRepository experienceRepository;

    @InjectMocks
    private ExperienceService experienceService;

    @Test
    void whenExperienceExists_getExperienceById_returnsExperienceDTO() {
        // 1. Arrange
        Long experienceId = 1L;
        User host = new User();
        host.setFirstName("Test Host");

        Experience mockExperience = new Experience();
        mockExperience.setId(experienceId);
        mockExperience.setTitle("Test Title");
        mockExperience.setHost(host);

        when(experienceRepository.findById(experienceId)).thenReturn(Optional.of(mockExperience));

        // 2. Act
        ExperienceDTO result = experienceService.getExperienceById(experienceId);

        // 3. Assert
        assertNotNull(result);
        assertEquals("Test Title", result.getTitle());
        assertEquals("Test Host", result.getHost().getFirstName());

        verify(experienceRepository, times(1)).findById(experienceId);
    }

    @Test
    void whenExperienceDoesNotExist_getExperienceById_throwsResourceNotFoundException() {
        // 1. Arrange
        Long experienceId = 99L;
        when(experienceRepository.findById(experienceId)).thenReturn(Optional.empty());

        // 2. Act & 3. Assert
        assertThrows(ResourceNotFoundException.class, () -> {
            experienceService.getExperienceById(experienceId);
        });

        verify(experienceRepository, times(1)).findById(experienceId);
    }
}