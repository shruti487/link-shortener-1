package com.example.service;

import com.example.model.Link;
import com.example.repository.LinkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LinkService {

    @Autowired
    private LinkRepository linkRepository;

    public Link shortenUrl(String originalUrl, String customAlias) {
        Link link = new Link(originalUrl, customAlias);
        return linkRepository.save(link);
    }

    public Optional<Link> getLinkById(Long id) {
        return linkRepository.findById(id);
    }

    public List<Link> getAllLinks() {
        return linkRepository.findAll();
    }

    public void deleteLink(Long id) {
        linkRepository.deleteById(id);
    }

    public void incrementClickCount(Long id) {
        linkRepository.incrementClickCount(id);
    }

    public List<Link> getAnalytics(Long id) {
        return linkRepository.findAnalyticsById(id);
    }
}