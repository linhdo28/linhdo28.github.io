#!/usr/bin/env bash
# Checks and builds the site, then pushes out/ to gh-pages, which GitHub Pages serves.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

export PAGES_BASE_PATH=
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e

site=$(mktemp -d)
trap 'rm -rf "$site"' EXIT
cp -r out/. "$site"
touch "$site/.nojekyll" # Jekyll would drop the _next folder.

git -C "$site" init -q -b gh-pages
git -C "$site" add -A
git -C "$site" -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" \
  commit -qm "Publish $(git rev-parse --short HEAD)"
git -C "$site" push -qf "$(git remote get-url origin)" gh-pages
# With Actions off, a push alone does not start a Pages build.
gh api -X POST 'repos/{owner}/{repo}/pages/builds' --silent
echo "Published. GitHub Pages updates in about a minute."
