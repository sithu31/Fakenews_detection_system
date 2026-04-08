package com.fakenews.controller;

import com.fakenews.model.News;
import com.fakenews.repository.NewsRepository;
import com.fakenews.service.AiPredictionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/api/news")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // For react frontend
public class NewsController {

    private final NewsRepository newsRepository;
    private final AiPredictionService aiPredictionService;

    @PostMapping("/check")
    public News checkNews(@RequestBody NewsRequest request) {
        AiPredictionService.PredictionResult result = aiPredictionService.predict(request.getContent());

        News news = new News();
        news.setContent(request.getContent());
        news.setPrediction(result.getPrediction());
        news.setConfidenceScore(result.getConfidence_score());
        news.setCreatedAt(new Date());

        return newsRepository.save(news);
    }

    @GetMapping
    public List<News> getAllCheckedNews() {
        return newsRepository.findAll();
    }

    public static class NewsRequest {
        private String content;

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }
    }
}
