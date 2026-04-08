package com.fakenews.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Data
@Document(collection = "news")
public class News {
    @Id
    private String id;
    private String content;
    private String prediction;
    private double confidenceScore;
    private Date createdAt;
}
