#!/usr/bin/env bash
# Met le site en ligne sur http://88.160.27.73:4000/
# À lancer depuis la racine du projet (soup-juice-test)

set -e
cd "$(dirname "$0")"

echo "→ Build du frontend..."
(cd frontend && npm run build)

echo "→ Démarrage du serveur sur le port 4000..."
echo ""
echo "  Site accessible sur : http://88.160.27.73:4000/"
echo "  (et en local : http://localhost:4000)"
echo ""
echo "  Arrêt : Ctrl+C"
echo ""

cd server && node server.js
