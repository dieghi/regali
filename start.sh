#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
PORT="${1:-8080}"

echo "Avvio server su http://localhost:${PORT}"
echo "Premi CTRL+C per fermarlo"
python3 -m http.server "$PORT"
