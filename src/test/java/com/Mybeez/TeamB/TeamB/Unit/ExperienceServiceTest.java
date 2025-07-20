package com.Mybeez.TeamB.TeamB.Unit;

import com.Mybeez.TeamB.TeamB.exception.ResourceNotFoundException;
import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.ExperienceCategory;
import com.Mybeez.TeamB.TeamB.model.Location;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.payload.ExperienceDTO;
import com.Mybeez.TeamB.TeamB.repository.ExperienceCategoryRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.repository.LocationRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import com.Mybeez.TeamB.TeamB.service.ExperienceService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ExperienceServiceTest {

    @Mock
    private ExperienceRepository experienceRepository;

    // FIX: Add mocks for all dependencies required by the ExperienceService constructor
    @Mock
    private UserRepository userRepository;
    @Mock
    private ExperienceCategoryRepository experienceCategoryRepository;
    @Mock
    private LocationRepository locationRepository;

    @InjectMocks
    private ExperienceService experienceService;

    @Test
    void whenExperienceExists_getExperienceById_returnsExperienceDTO() {
        // 1. Arrange
        Long experienceId = 1L;
        User host = new User();
        host.setFirstName("Test Host");

        // Add mock objects for related entities to prevent NullPointerExceptions in the DTO constructor
        ExperienceCategory category = new ExperienceCategory();
        category.setName("Testing");
        Location location = new Location();
        location.setCity("Testville");

        Experience mockExperience = new Experience();
        mockExperience.setId(experienceId);
        mockExperience.setTitle("Test Title");
        mockExperience.setHost(host);
        mockExperience.setCategory(category);
        mockExperience.setLocation(location);

        // FIX: Mock the correct repository method: findByIdWithHost()
        when(experienceRepository.findByIdWithHost(experienceId)).thenReturn(Optional.of(mockExperience));

        // 2. Act
        ExperienceDTO result = experienceService.getExperienceById(experienceId);

        // 3. Assert
        assertNotNull(result);
        assertEquals("Test Title", result.getTitle());
        assertEquals("Test Host", result.getHost().getFirstName());

        // FIX: Verify the correct repository method was called
        verify(experienceRepository, times(1)).findByIdWithHost(experienceId);
    }

    @Test
    void whenExperienceDoesNotExist_getExperienceById_throwsResourceNotFoundException() {
        // 1. Arrange
        Long experienceId = 99L;
        // FIX: Mock the correct repository method: findByIdWithHost()
        when(experienceRepository.findByIdWithHost(experienceId)).thenReturn(Optional.empty());

        // 2. Act & 3. Assert
        assertThrows(ResourceNotFoundException.class, () -> {
            experienceService.getExperienceById(experienceId);
        });

        // FIX: Verify the correct repository method was called
        verify(experienceRepository, times(1)).findByIdWithHost(experienceId);
    }
}