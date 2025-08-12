package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.payload.ValidationConfigDTO;
import com.Mybeez.TeamB.TeamB.service.ContentValidationService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/config")
public class ConfigController {

    private final List<String> bannedWords;

    // Inject the banned words list from application.yml
    public ConfigController(@Value("${profanity.banned-words}") List<String> bannedWords) {
        this.bannedWords = bannedWords;
    }

    @GetMapping("/validation")
    public ResponseEntity<ValidationConfigDTO> getValidationConfig() {
        ValidationConfigDTO config = new ValidationConfigDTO(
                bannedWords,
                ContentValidationService.EMAIL_REGEX_STRING,
                ContentValidationService.PHONE_REGEX_STRING
        );
        return ResponseEntity.ok(config);
    }
}