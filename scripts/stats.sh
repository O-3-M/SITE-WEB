#!/bin/bash

# Récupérer le nom du conteneur (site par défaut)
CONTAINER="${1:-site}"
# Afficher le titre du rapport
echo "=================================="
echo "       STATISTIQUES DU SITE"
echo "=================================="
echo "Conteneur : $CONTAINER"
echo "----------------------------------"
# Vérifier que la commande Docker est disponible
if ! command -v docker >/dev/null 2>&1; then
    echo "Erreur : Docker n'est pas installé ou accessible."
    exit 1
fi

# Vérifier si le conteneur est démarré
if ! docker ps --format '{{.Names}}' | grep -qx "$CONTAINER"; then
    echo "Erreur : le conteneur '$CONTAINER' n'est pas démarré ou n'existe pas."
    echo "Utilisation : ./scripts/stats.sh [nom_du_conteneur]"
    exit 1
fi
# Récupérer les logs d'accès Apache du conteneur
LOGS=$(docker logs "$CONTAINER" 2>/dev/null | grep -E '^[0-9.]+ .*".*" [0-9]{3} ')
# Vérifier si des visites sont enregistrées
if [ -z "$LOGS" ]; then
    echo "Aucune visite enregistrée."
    exit 1
fi

# Compter le nombre total de requêtes
TOTAL=$(printf '%s\n' "$LOGS" | wc -l)

echo "Nombre total de requêtes : $TOTAL"

# Compter les réponses HTTP 404
ERRORS=$(printf '%s\n' "$LOGS" | cut -d' ' -f9 | grep -c '^404$' || true)

echo "Nombre d'erreurs 404 : $ERRORS"
# Trouver l'adresse IP qui a effectué le plus de requêtes
TOP_IP=$(printf '%s\n' "$LOGS" | cut -d' ' -f1 | sort | uniq -c | sort -rn | head -n 1)

echo "Adresse IP la plus active : $TOP_IP"
 # Trouver la page qui a reçu le plus de requêtes
TOP_PAGE=$(printf '%s\n' "$LOGS" | cut -d' ' -f7 | sort | uniq -c | sort -rn | head -n 1)

echo "Page la plus visitée : $TOP_PAGE"

