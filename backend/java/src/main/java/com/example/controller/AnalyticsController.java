package com.example.controller;

import com.example.service.LinkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class AnalyticsController {

    private final LinkService linkService;

    @Autowired
    public AnalyticsController(LinkService linkService) {
        this.linkService = linkService;
    }

    @GetMapping("/analytics/{shortUrl}")
    public Map<String, Object> getAnalytics(@PathVariable String shortUrl) {
        return linkService.getLinkAnalytics(shortUrl);
    }
}