#!/usr/bin/env bash
# Récupère la charte officielle LeParvis depuis le dépôt Appsgard/LeParvis (branding/),
# puis régénère les images du site. La charte évolue : relancer ce script puis
# `python3 tools/images.py` et vérifier le rendu avant de publier.
#   bash tools/sync-leparvis.sh
set -euo pipefail
cd "$(dirname "$0")/sources"
get() { gh api "repos/Appsgard/LeParvis/contents/branding/$1" -H "Accept: application/vnd.github.raw" > "$2"; echo "✓ $2"; }
get icons/icon-512.png leparvis-icon-512.png
get logos/leparvis-full-light.png leparvis-full-light.png
get logos/leparvis-wordmark-light.png leparvis-wordmark-light.png
get social/og-image.png leparvis-og-image.png
get design/tokens.css leparvis-tokens.css
