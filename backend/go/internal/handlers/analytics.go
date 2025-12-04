package handlers

import (
    "net/http"
    "github.com/gorilla/mux"
    "encoding/json"
)

type AnalyticsResponse struct {
    ShortURL string `json:"short_url"`
    Clicks   int    `json:"clicks"`
    CreatedAt string `json:"created_at"`
}

func GetLinkAnalytics(w http.ResponseWriter, r *http.Request) {
    vars := mux.Vars(r)
    shortURL := vars["shortURL"]

    // Here you would typically fetch the analytics data from your data store
    // For demonstration purposes, we'll return a mock response
    response := AnalyticsResponse{
        ShortURL: shortURL,
        Clicks:   42, // Example click count
        CreatedAt: "2023-01-01T00:00:00Z", // Example creation date
    }

    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(response)
}