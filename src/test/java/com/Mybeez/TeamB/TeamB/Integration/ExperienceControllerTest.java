package com.Mybeez.TeamB.TeamB.Integration;

import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.ExperienceCategory;
import com.Mybeez.TeamB.TeamB.model.Location;
import com.Mybeez.TeamB.TeamB.model.SessionType;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.repository.ExperienceCategoryRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.repository.LocationRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Set;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc(addFilters = false)
@ActiveProfiles("test")
public class ExperienceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ExperienceRepository experienceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ExperienceCategoryRepository categoryRepository;

    @Autowired
    private LocationRepository locationRepository;

    private Long experienceId;

    @BeforeEach
    public void setup() {
        // Clear all repositories to ensure a clean state for each test
        experienceRepository.deleteAll();
        userRepository.deleteAll();
        categoryRepository.deleteAll();
        locationRepository.deleteAll();

        User host = new User();
        host.setFirstName("Hajar");
        host.setLastName("Nefaa");
        host.setEmail("hajar@example.com");
        host.setPasswordHash("123456");
        host.setSummary("Yoga expert");
        userRepository.save(host);

        ExperienceCategory category = new ExperienceCategory();
        category.setName("Wellness");
        category.setDescription("Yoga and meditation");
        categoryRepository.save(category);

        Location location = new Location();
        location.setCity("Cardiff");
        location.setAddress("Cardiff Bay");
        location.setPostcode("CF10 4GA");
        locationRepository.save(location);

        Experience experience = new Experience();
        experience.setHost(host);
        experience.setCategory(category);
        experience.setTitle("Sunrise Yoga");
        experience.setDescription("Yoga by the sea");
        experience.setLocation(location);
        experience.setSessionTypes(Set.of(SessionType.GROUP));
        experience.setGroupPricePerPerson(new BigDecimal("30"));
        experienceRepository.save(experience);

        experienceId = experience.getId();
    }

    @Test
    public void getExperienceById_shouldReturn200AndJson() throws Exception {
        mockMvc.perform(get("/api/experiences/" + experienceId))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.title").value("Sunrise Yoga"))
                .andExpect(jsonPath("$.host.firstName").value("Hajar"))
                .andExpect(jsonPath("$.description").value("Yoga by the sea"))
                .andExpect(jsonPath("$.location.city").value("Cardiff"))
                .andExpect(jsonPath("$.sessionTypes[0]").value("GROUP"));
    }

    @Test
    public void getExperienceById_whenNotFound_shouldReturn404() throws Exception {
        mockMvc.perform(get("/api/experiences/" + 999L))
                .andExpect(status().isNotFound());
    }
}