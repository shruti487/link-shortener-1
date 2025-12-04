package handlers

import (
    "encoding/json"
    "net/http"
    "github.com/google/uuid"
    "your_project/internal/store"
)

type ShortenRequest struct {
    OriginalURL string `json:"original_url"`
    CustomAlias  string `json:"custom_alias,omitempty"`
}

type ShortenResponse struct {
    ShortenedURL string `json:"shortened_url"`
}

func ShortenURL(w http.ResponseWriter, r *http.Request) {
    var req ShortenRequest
    if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
        http.Error(w, "Invalid request", http.StatusBadRequest)
        return
    }

    // Generate a unique ID for the shortened URL
    id := uuid.New().String()
    if req.CustomAlias != "" {
        id = req.CustomAlias
    }

    // Store the original URL and the shortened ID
    err := store.SaveLink(id, req.OriginalURL)
    if err != nil {
        http.Error(w, "Could not save link", http.StatusInternalServerError)
        return
    }

    // Respond with the shortened URL
    shortenedURL := "http://yourdomain.com/" + id
    response := ShortenResponse{ShortenedURL: shortenedURL}
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(response)
}