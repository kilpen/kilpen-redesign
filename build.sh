#!/usr/bin/env bash
# Build all design directions into public/{a..f} plus a chooser page at public/index.html.
# Usage: ./build.sh            (all)      ./build.sh b     (one)
set -euo pipefail
cd "$(dirname "$0")"
dirs=("$@"); [ $# -eq 0 ] && dirs=(a b c d e f current)
mkdir -p public
for t in "${dirs[@]}"; do
  [ -f "themes/$t/layouts/index.html" ] || { echo "skip $t (no theme yet)"; continue; }
  rm -rf "public/$t"
  # "current" is a backup of the pre-Schematic live design (2026-12-04). Its templates use relURL, which would
  # double the /current/ prefix under relativeURLs, so it is built as if at the root and every URL is made
  # page-relative; served from /current/ the links still resolve.
  base="https://kilpen.dev/$t/"; [ "$t" = current ] && base="https://kilpen.dev/"
  hugo --quiet --minify --theme "$t" --baseURL "$base" -d "public/$t"
  echo "built $t"
done
cp docs/chooser.html public/index.html
cp docs/404.html public/404.html
printf 'User-agent: *\nDisallow: /\n' > public/robots.txt
echo kilpen.dev > public/CNAME
