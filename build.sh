#!/usr/bin/env bash
# Build all three design directions into public/{a,b,c} plus a chooser page at public/index.html.
# Usage: ./build.sh            (all)      ./build.sh b     (one)
set -euo pipefail
cd "$(dirname "$0")"
dirs=("${@:-a b c}"); [ $# -eq 0 ] && dirs=(a b c)
mkdir -p public
for t in "${dirs[@]}"; do
  [ -f "themes/$t/layouts/index.html" ] || { echo "skip $t (no theme yet)"; continue; }
  rm -rf "public/$t"
  hugo --quiet --minify --theme "$t" --baseURL "https://kilpen.dev/$t/" -d "public/$t"
  echo "built $t"
done
cp docs/chooser.html public/index.html
cp docs/404.html public/404.html
printf 'User-agent: *\nDisallow: /\n' > public/robots.txt
echo kilpen.dev > public/CNAME
