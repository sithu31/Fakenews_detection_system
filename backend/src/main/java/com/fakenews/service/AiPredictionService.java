package com.fakenews.service;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Service
public class AiPredictionService {

    private final WebClient webClient;

    public AiPredictionService(WebClient.Builder webClientBuilder, @Value("${ai-module.url}") String aiUrl) {
        this.webClient = webClientBuilder.baseUrl(aiUrl).build();
    }

    public PredictionResult predict(String text) {
        NewsSubmission submission = new NewsSubmission();
        submission.setText(text);

        return this.webClient.post()
                .uri("/predict")
                .body(Mono.just(submission), NewsSubmission.class)
                .retrieve()
                .bodyToMono(PredictionResult.class)
                .block();
    }

    @Data
    public static class NewsSubmission {
        private String text;
    }

    @Data
    public static class PredictionResult {
        private String prediction;
        private double confidence_score;
    }
}
