# current: backup of the pre-Schematic kilpen.com design

Copied 2026-12-04 from kilpen-2026-website (root `layouts/`, `assets/css`, `assets/js`) when direction B (Schematic)
went live. Only change: `partials/head.html` emits noindex and skips Plausible when `site.Params.noindex` is set.
Built by `build.sh` with a root baseURL so relativeURLs makes every link page-relative under /current/.
