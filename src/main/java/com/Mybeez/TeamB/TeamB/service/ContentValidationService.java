package com.Mybeez.TeamB.TeamB.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.regex.Pattern;

@Service
public class ContentValidationService {

    private final List<String> bannedWords;

    // Make these public so I can access them from other classes
    public static final String EMAIL_REGEX_STRING = "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b";
    public static final String PHONE_REGEX_STRING = "(\\b\\d{3}[-.]?\\d{3}[-.]?\\d{4}\\b)|(\\(\\d{3}\\)\\s*\\d{3}[-.]?\\d{4})";

    private static final Pattern EMAIL_PATTERN = Pattern.compile(EMAIL_REGEX_STRING);
    private static final Pattern PHONE_PATTERN = Pattern.compile(PHONE_REGEX_STRING);


    public ContentValidationService(@Value("${profanity.banned-words}") List<String> bannedWords) {
        this.bannedWords = bannedWords;
    }

    /**
     * Checks if the message content contains any invalid patterns
     * @param content The message text to validate
     * @return true if the content is INVALID, false otherwise
     */
    public boolean isContentInvalid(String content) {
        if (content == null || content.isBlank()) {
            return false;
        }

        String lowerCaseContent = content.toLowerCase();

        // Check for banned words
        for (String bannedWord : bannedWords) {
            if (lowerCaseContent.contains(bannedWord.toLowerCase())) {
                return true;
            }
        }

        // Check for email patterns
        if (EMAIL_PATTERN.matcher(content).find()) {
            return true;
        }

        // Check for phone number patterns
        if (PHONE_PATTERN.matcher(content).find()) {
            return true;
        }

        return false;
    }
}