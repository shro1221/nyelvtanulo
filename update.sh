#!/bin/sh
# Letölti a legújabb verziót a GitHubról. Ha csak az app változott, azonnal él;
# ha a szerver is, újraindítja a konténert. A haladás (data/) érintetlen marad.
cd "$(dirname "$0")" || exit 1
OLD=$(git rev-parse HEAD)
git pull -q --ff-only || exit 1
NEW=$(git rev-parse HEAD)
[ "$OLD" = "$NEW" ] && exit 0
if git diff --name-only "$OLD" "$NEW" | grep -qE '^(server\.js|Dockerfile|docker-compose\.yml)$'; then
  docker compose up -d --build
fi
echo "$(date '+%F %T') frissítve: $NEW"
