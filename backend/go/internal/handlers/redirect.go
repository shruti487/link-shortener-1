package handlers

import (
    "net/http"
    "github.com/gorilla/mux"
    "your_project/internal/store"
)

// Redirect handles the redirection from a shortened URL to the original URL.
func Redirect(store store.LinkStore) http.HandlerFunc {
    return func(w http.ResponseWriter, r *http.Request) {
        vars := mux.Vars(r)
        shortURL := vars["shortURL"]

        originalURL, err := store.GetOriginalURL(shortURL)
        if err != nil {
            http.Error(w, "URL not found", http.StatusNotFound)
            return
        }

        http.Redirect(w, r, originalURL, http.StatusFound)
    }
}