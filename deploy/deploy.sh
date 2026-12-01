#!/usr/bin/env bash
# Build and upload the iCan website + API to the VPS.
#
# Usage (from the repo folder):
#   SERVER=root@YOUR_SERVER_IP ./deploy/deploy.sh          # website + API
#   SERVER=root@YOUR_SERVER_IP ./deploy/deploy.sh web      # website only
#   SERVER=root@YOUR_SERVER_IP ./deploy/deploy.sh api      # API only
#
# Needs SSH key access to the server (no password prompts).
# On the server:  website → /var/www/ican      API → /var/www/ican-api
set -euo pipefail

SERVER="${SERVER:?Set SERVER, e.g. SERVER=root@1.2.3.4}"
PART="${1:-all}"
cd "$(dirname "$0")/.."

if [[ "$PART" == all || "$PART" == web ]]; then
  echo "→ Website"
  (cd web && npm run build)
  rsync -az --delete web/dist/ "$SERVER:/var/www/ican/"
fi

if [[ "$PART" == all || "$PART" == api ]]; then
  echo "→ API"
  # .env (passwords), vendor (installed on the server) and runtime files stay on the server.
  rsync -az --delete \
    --exclude='.env' --exclude='vendor/' --exclude='node_modules/' \
    --exclude='database/database.sqlite' --exclude='storage/logs/*' \
    --exclude='storage/framework/sessions/*' --exclude='storage/framework/views/*' \
    --exclude='storage/framework/cache/data/*' --exclude='storage/app/*' \
    api/ "$SERVER:/var/www/ican-api/"
  ssh "$SERVER" 'set -e; cd /var/www/ican-api
    COMPOSER_ALLOW_SUPERUSER=1 php8.4 "$(command -v composer)" install --no-dev --optimize-autoloader --no-interaction --quiet
    php8.4 artisan migrate --force
    php8.4 artisan config:cache && php8.4 artisan route:cache && php8.4 artisan view:cache
    chown -R root:www-data . && chmod -R g+w storage bootstrap/cache && chown www-data .env'
fi

echo "Deployed ($PART) to $SERVER"
