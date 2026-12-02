#!/bin/sh
# Atualiza o site na VM: puxa o código e reconstrói tudo.
set -e
cd "$(dirname "$0")/.."
git pull
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
docker image prune -f
