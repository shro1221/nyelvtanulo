#!/bin/sh
# Letölti a legújabb verziót a GitHubról. Ha csak az app változott, azonnal él;
# ha a szerver is, újraindítja a konténert. A haladás (data/) érintetlen marad.
cd "$(dirname "$0")" || exit 1
OLD=$(git rev-parse HEAD)
git pull -q --ff-only || exit 1
NEW=$(git rev-parse HEAD)
[ "$OLD" = "$NEW" ] && exit 0
if git diff --name-only "$OLD" "$NEW" | grep -qE '^(server\.js|docker-compose\.yml)$'; then
  docker compose up -d --force-recreate
fi
# ha új szavak/mondatok jöttek és már vannak hangok, a hiányzókat a háttérben elkészíti
if git diff --name-only "$OLD" "$NEW" | grep -q '^public/audio/szovegek-' && [ -f public/audio/zh/index.json -o -f public/audio/ar/index.json ]; then
  nohup sh tools/hangok.sh >> hangok.log 2>&1 &
fi
echo "$(date '+%F %T') frissítve: $NEW"
