#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [ "${1:-}" = "" ]; then
  echo "Uso: ./publish-github.sh https://github.com/USERNAME/NOME-REPO.git"
  exit 1
fi

REPO_URL="$1"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git init
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "$REPO_URL"
else
  git remote set-url origin "$REPO_URL"
fi

git branch -M main
git push -u origin main

echo "Push completato. Ora abilita GitHub Pages:"
echo "Settings -> Pages -> Source: Deploy from a branch -> Branch: main /(root)"
