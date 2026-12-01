#!/usr/bin/env bash
# Builds the "production" branch layout: its root is exactly what goes into public_html.
#   /            → app (index.html, assets, sw.js…) and /api front controller
#   /_app        → PHP code (src, vendor, migrations, bin), web access denied by .htaccess
# Secrets are NOT here: config.php lives in ../finance-private/ on the server.
# Usage: deploy/build-production.sh OUTDIR
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${1:?informe a pasta de saída}"
mkdir -p "$OUT/api" "$OUT/_app"
(cd web && npm test --silent && npm run build --silent)
(cd api && php tests/run.php >/dev/null && composer dump-autoload -q --optimize)
cp -r web/dist/. "$OUT/"
cp api/public/api/index.php api/public/api/.htaccess "$OUT/api/"
cp -r api/src api/vendor api/migrations api/bin api/composer.json "$OUT/_app/"
printf 'Require all denied\n' > "$OUT/_app/.htaccess"
echo "ok: $OUT"
