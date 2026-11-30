#!/bin/bash

# Récupérer le nom du conteneur (site par défaut)
CONTAINER="${1:-site}"

# Vérifier si le conteneur est démarré
if ! docker ps --format '{{.Names}}' | grep -qx "$CONTAINER"; then
    echo "Erreur : le conteneur '$CONTAINER' n'est pas démarré."
    exit 1
fi

