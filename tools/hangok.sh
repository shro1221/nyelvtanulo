#!/bin/sh
# Legenerálja a felolvasott hangokat (public/audio/zh és public/audio/ar).
# Egyszer kell lefuttatni; újrafuttatva csak a hiányzókat készíti el.
# Használat:  sh tools/hangok.sh        (csak kínai: sh tools/hangok.sh zh)
cd "$(dirname "$0")/.." || exit 1

# egyszerre csak egy futhat
if ! mkdir .hangok.lock 2>/dev/null; then echo "Már fut egy hanggenerálás."; exit 0; fi
trap 'rmdir .hangok.lock' EXIT INT TERM

IMG=python:3.12-alpine
DOCKER=docker
docker info >/dev/null 2>&1 || DOCKER="sudo docker"

if ! $DOCKER image inspect $IMG >/dev/null 2>&1; then
  $DOCKER pull $IMG || { $DOCKER pull mirror.gcr.io/library/$IMG && $DOCKER tag mirror.gcr.io/library/$IMG $IMG; } || exit 1
fi

mkdir -p public/audio
$DOCKER run --rm -v "$PWD":/app -w /app -e OWN="$(id -u):$(id -g)" $IMG sh -c '
  apk add -q --no-cache ffmpeg && pip install -q --disable-pip-version-check --root-user-action=ignore edge-tts && python -u tools/hangok.py "$@"
  chown -R "$OWN" public/audio' sh "$@"
