#!/bin/bash

# Récupérer le nom du conteneur (site par défaut)
CONTAINER="${1:-site}"

# Vérifier si le conteneur est démarré
if ! docker ps --format '{{.Names}}' | grep -qx "$CONTAINER"; then
    echo "Erreur : le conteneur '$CONTAINER' n'est pas démarré."
    exit 1
fi
# Récupérer les logs d'accès Apache du conteneur
LOGS=$(docker logs "$CONTAINER" 2>/dev/null | grep -E '^[0-9.]+ .*".*" [0-9]{3} ')

