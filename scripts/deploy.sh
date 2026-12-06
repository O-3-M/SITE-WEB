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


# Wait until the website responds on port 8081
for i in {1..15}; do
    if curl -fsS http://localhost:8081 >/dev/null; then
        echo "Déploiement réussi"
        exit 0
    fi
    sleep 1
done

# Display an error if the website does not respond
echo "Échec du déploiement"
exit 1
