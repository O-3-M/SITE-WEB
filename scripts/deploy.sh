#!/bin/bash

# Stop the script if a command fails
set -e

# Move to the root directory of the project
cd "$(dirname "$0")/.." || exit 1

# Download and apply the latest changes from main
git pull --ff-only origin main

# Build the Docker image
docker build -t projet-final .

# Remove the previous container if it exists
docker rm -f site 2>/dev/null || true

# Start the new container on port 8081
docker run -d --name site -p 8081:80 projet-final
# Wait for Apache to start
sleep 3

# Check if the website responds on port 8081
if curl -fsS --retry 5 --retry-connrefused --retry-delay 1 http://localhost:8081 >/dev/null; then
    echo "Déploiement réussi"
else
    echo "Échec du déploiement"
    exit 1
fi
