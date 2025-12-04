package main

import (
    "log"
    "net/http"
    "github.com/gorilla/mux"
    "link-shortener/backend/go/internal/handlers"
)

func main() {
    r := mux.NewRouter()

    r.HandleFunc("/shorten", handlers.ShortenURL).Methods("POST")
    r.HandleFunc("/{shortened}", handlers.RedirectURL).Methods("GET")
    r.HandleFunc("/analytics/{shortened}", handlers.GetAnalytics).Methods("GET")

    http.Handle("/", r)

    log.Println("Starting server on :8080")
    if err := http.ListenAndServe(":8080", nil); err != nil {
        log.Fatal(err)
    }
}