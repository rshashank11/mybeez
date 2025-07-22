package com.Mybeez.TeamB.TeamB.controller;

import com.Mybeez.TeamB.TeamB.payload.CheckoutItemDTO;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/checkout")
public class CheckoutController {

    @PostMapping
    public ResponseEntity<?> createCheckoutSession(@RequestBody CheckoutItemDTO checkoutItemDTO) {
        // These URLs are where Stripe will redirect the user after payment
        String successUrl = "http://localhost:3000/payment/success";
        String cancelUrl = "http://localhost:3000/payment/cancel";

        try {
            SessionCreateParams params = SessionCreateParams.builder()
                    .setMode(SessionCreateParams.Mode.PAYMENT)
                    .setSuccessUrl(successUrl)
                    .setCancelUrl(cancelUrl)
                    .addAllLineItem(
                            Collections.singletonList(
                                    SessionCreateParams.LineItem.builder()
                                            .setQuantity(1L)
                                            .setPriceData(
                                                    SessionCreateParams.LineItem.PriceData.builder()
                                                            .setCurrency("gbp") // Use 'gbp' for British Pounds
                                                            .setUnitAmount(checkoutItemDTO.getPrice().longValue() * 100) // Amount in pence
                                                            .setProductData(
                                                                    SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                                                            .setName(checkoutItemDTO.getName())
                                                                            .build()
                                                            ).build()
                                            ).build()
                            )
                    ).build();

            Session session = Session.create(params);

            // Return the session URL to the frontend
            Map<String, String> response = new HashMap<>();
            response.put("url", session.getUrl());

            return ResponseEntity.ok(response);

        } catch (StripeException e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error creating Stripe checkout session.");
        }
    }
}