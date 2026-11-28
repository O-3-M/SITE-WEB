#!/bin/bash
# Move to the root directory of the project
cd "$(dirname "$0")/.." || exit 1
# Download the latest information from the remote repository
git fetch origin
# Update the local project with the latest changes from main
git pull origin main