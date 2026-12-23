#!/usr/bin/env bash
# Rebuild the bundled WebView renderer without accidentally embedding an older failed build.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"
python3 scripts/generate_portable_api.py
(cd web-map && npm run build:fallback)
python3 scripts/embed_web_fallback.py
python3 scripts/check_portable_api.py
