package com.Mybeez.TeamB.TeamB.Integration;

import com.Mybeez.TeamB.TeamB.model.Experience;
import com.Mybeez.TeamB.TeamB.model.User;
import com.Mybeez.TeamB.TeamB.model.ExperienceCategory;
import com.Mybeez.TeamB.TeamB.repository.ExperienceRepository;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import com.Mybeez.TeamB.TeamB.repository.ExperienceCategoryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Import(TestSecurityConfig.class)
public class ExperienceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ExperienceRepository experienceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ExperienceCategoryRepository categoryRepository;

    private Long experienceId;

    @BeforeEach
    public void setup() {
        experienceRepository.deleteAll();
        userRepository.deleteAll();
        categoryRepository.deleteAll();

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

        Experience experience = new Experience();
        experience.setHost(host);
        experience.setCategory(category);
        experience.setTitle("Sunrise Yoga");
        experience.setDescription("Yoga by the sea");
        experience.setLocation("Cardiff");
        experience.setSessionType(Experience.SessionType.Group);
        experience.setGroupPricePerPerson(30);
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
                .andExpect(jsonPath("$.host.lastName").value("Nefaa"))
                .andExpect(jsonPath("$.description").value("Yoga by the sea"))
                .andExpect(jsonPath("$.location").value("Cardiff"))
                .andExpect(jsonPath("$.sessionType").value("Group"));
    }

    @Test
    public void getExperienceById_whenNotFound_shouldReturn404() throws Exception {
        mockMvc.perform(get("/api/experiences/" + 999L))
                .andExpect(status().isNotFound());
    }
}