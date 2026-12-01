#!/usr/bin/env bash
# Build the site and upload it to the VPS.
# Usage (from the web folder):  SERVER=root@YOUR_SERVER_IP ./deploy/deploy.sh
# Needs SSH key access to the server (no password prompts).
set -euo pipefail

SERVER="${SERVER:?Set SERVER, e.g. SERVER=root@1.2.3.4}"
cd "$(dirname "$0")/.."

npm run build
rsync -az --delete dist/ "$SERVER:/var/www/ican/"
echo "Deployed to $SERVER"
