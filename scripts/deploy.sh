#!/bin/bash
# Stop the script if a command fails
set -e

# Move to the root directory of the project
cd "$(dirname "$0")/.." || exit 1

# Download the latest information from the remote repository
git fetch origin
# Update the local project with the latest changes from main
git pull origin main

# Build the Docker image
docker build -t projet-final .

# Remove the previous container if it exists
docker rm -f site 2>/dev/null || true

# Start the new container on port 8081
docker run -d --name site -p 8081:80 projet-final
# Check if the website responds on port 8081
if curl -f http://localhost:8081; then
    echo "Déploiement réussi"
else
    echo "Échec du déploiement"
    exit 1
fi

