#!/bin/bash

# Get the container name (site by default)
CONTAINER="${1:-site}"

# Display the report title
echo "=================================="
echo "       STATISTIQUES DU SITE"
echo "=================================="
echo "Conteneur : $CONTAINER"
echo "----------------------------------"

# Check if Docker is available
if ! command -v docker >/dev/null 2>&1; then
    echo "Erreur : Docker n'est pas installé ou accessible."
    exit 1
fi

# Check if the container is running
if ! docker ps --format '{{.Names}}' | grep -Fxq "$CONTAINER"; then
    echo "Erreur : le conteneur '$CONTAINER' n'est pas démarré ou n'existe pas."
    echo "Utilisation : ./scripts/stats.sh [nom_du_conteneur]"
    exit 1
fi

# Retrieve Apache access logs
LOGS=$(docker logs "$CONTAINER" 2>/dev/null | grep -E '^[0-9.]+ .*".*" [0-9]{3}')

# Check if visits are recorded
if [ -z "$LOGS" ]; then
    echo "Aucune visite enregistrée."
    exit 1
fi

# Count the total number of requests
TOTAL=$(printf '%s\n' "$LOGS" | wc -l)
echo "Nombre total de requêtes : $TOTAL"

# Count HTTP 404 errors
ERRORS=$(printf '%s\n' "$LOGS" | cut -d' ' -f9 | grep -c '^404$' || true)
echo "Nombre d'erreurs 404 : $ERRORS"

# Find the most active IP address
TOP_IP=$(printf '%s\n' "$LOGS" | cut -d' ' -f1 | sort | uniq -c | sort -rn | head -n1 | sed 's/^[[:space:]]*[0-9]*[[:space:]]*//')
echo "Adresse IP la plus active : $TOP_IP"

# Find the most visited page
TOP_PAGE=$(printf '%s\n' "$LOGS" | cut -d' ' -f7 | sort | uniq -c | sort -rn | head -n1 | sed 's/^[[:space:]]*[0-9]*[[:space:]]*//')
echo "Page la plus visitée : $TOP_PAGE"
