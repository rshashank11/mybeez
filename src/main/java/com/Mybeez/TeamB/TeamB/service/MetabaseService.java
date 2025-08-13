package com.Mybeez.TeamB.TeamB.service;

import com.Mybeez.TeamB.TeamB.model.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

@Service
public class MetabaseService {

    @Value("${metabase.site.url}")
    private String metabaseSiteUrl;

    @Value("${metabase.secret.key}")
    private String metabaseSecretKey;

    public String getDashboardUrl(long dashboardId, User user) {
        // The secret key must be converted into a format the JWT library can use
        SecretKey key = Keys.hmacShaKeyFor(metabaseSecretKey.getBytes(StandardCharsets.UTF_8));

        // Create the payload for the JWT
        Map<String, Object> payload = new HashMap<>();

        // Define the resource (the dashboard)
        Map<String, Long> resource = new HashMap<>();
        resource.put("dashboard", dashboardId);
        payload.put("resource", resource);

        // Define any parameters you want to pass to the dashboard
        // This is how you would filter the dashboard for the specific host
        Map<String, Object> params = new HashMap<>();
        // params.put("host_id", user.getId()); // Example of a parameter
        payload.put("params", params);

        // Set the token to expire in 10 minutes
        long expirationTime = System.currentTimeMillis() + (10 * 60 * 1000);
        payload.put("exp", expirationTime / 1000);

        // Build the JWT
        String token = Jwts.builder()
                .setClaims(payload)
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();


        return metabaseSiteUrl + "/embed/dashboard/" + token + "#bordered=false&titled=false";
    }
}
