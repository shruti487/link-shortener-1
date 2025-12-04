#!/bin/bash

# This script handles database migrations for the link shortener application.

set -e

# Define the database connection parameters
DB_HOST="localhost"
DB_PORT="5432"
DB_USER="your_username"
DB_PASSWORD="your_password"
DB_NAME="link_shortener"

# Run the migration command
echo "Running database migrations..."
migrate -path ./migrations -database "postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?sslmode=disable" up

echo "Database migrations completed successfully."