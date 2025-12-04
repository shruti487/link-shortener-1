package store

import (
    "errors"
    "sync"
)

// Link represents a shortened URL and its metadata.
type Link struct {
    ID       string
    Original string
    Short    string
    Clicks   int
}

// Store defines the interface for link storage.
type Store interface {
    Create(link Link) error
    Get(short string) (Link, error)
    IncrementClicks(short string) error
    GetAnalytics(short string) (Link, error)
}

// InMemoryStore is an in-memory implementation of the Store interface.
type InMemoryStore struct {
    mu    sync.RWMutex
    links map[string]Link
}

// NewInMemoryStore creates a new InMemoryStore.
func NewInMemoryStore() *InMemoryStore {
    return &InMemoryStore{
        links: make(map[string]Link),
    }
}

// Create adds a new link to the store.
func (s *InMemoryStore) Create(link Link) error {
    s.mu.Lock()
    defer s.mu.Unlock()

    if _, exists := s.links[link.Short]; exists {
        return errors.New("short URL already exists")
    }
    s.links[link.Short] = link
    return nil
}

// Get retrieves a link by its short URL.
func (s *InMemoryStore) Get(short string) (Link, error) {
    s.mu.RLock()
    defer s.mu.RUnlock()

    link, exists := s.links[short]
    if !exists {
        return Link{}, errors.New("link not found")
    }
    return link, nil
}

// IncrementClicks increments the click count for a short URL.
func (s *InMemoryStore) IncrementClicks(short string) error {
    s.mu.Lock()
    defer s.mu.Unlock()

    link, exists := s.links[short]
    if !exists {
        return errors.New("link not found")
    }
    link.Clicks++
    s.links[short] = link
    return nil
}

// GetAnalytics retrieves the analytics data for a short URL.
func (s *InMemoryStore) GetAnalytics(short string) (Link, error) {
    s.mu.RLock()
    defer s.mu.RUnlock()

    link, exists := s.links[short]
    if !exists {
        return Link{}, errors.New("link not found")
    }
    return link, nil
}