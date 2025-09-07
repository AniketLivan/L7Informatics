#!/bin/bash

# Create data directory if it doesn't exist
mkdir -p /app/data

# Seed the database with sample data
echo "Seeding database..."
python -c "from app.seed_data import seed_database; seed_database()"

# Start the FastAPI server
echo "Starting FastAPI server..."
python run_docker.py