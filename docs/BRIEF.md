# kilpen.com redesign: design brief (2026-12-03)

Three designers each build one **direction** as a Hugo theme in `themes/<a|b|c>/`. Christopher F. (owner) will
compare them at kilpen.dev/a/, /b/, /c/ and pick one to refine. The content, URLs and photos stay; the design changes
completely. The goal is a site that looks like a senior studio designed it for this business, **not** like a
generic AI or template site.

## The business
- **KilPen Technical Services**, a small IT services firm based in Honolulu, O'ahu. Two principals: Christopher F.
  (Christopher Furton) and Elmer. Plus Koa, the office Rottweiler.
- Clients: small nonprofits, law firms and mission-driven organisations, mostly in the US, run remotely. They are
  not technical. They buy calm, competent, senior help: someone who keeps things running, explains plainly and
  doesn't upsell.
- Services (see `content/english/pages/` and the home page front matter): IT Operations (managed IT, helpdesk,
  patching, monitoring), Technology Consulting, Bespoke Services (custom builds, automation), plus a blog,
  client security guides, the people pages, about, contact.
- Tone: warm, plain-spoken, confident, a little island-relaxed. No hype, no jargon walls, no "revolutionise".

## Brand assets (use them; don't redraw them)
- Wordmark: `assets/images/logo.png` / `logo-darkmode.png` (stencil/circuit-textured "KIL" in deep red, "PEN" in grey,
  "TECHNICAL SERVICES" underneath). Monogram: `assets/images/favicon.png` ("KP"). Use the files; never retype
  the logo as text.
- Signature colour: the deep maroon / crimson of the logo and the team's aloha shirts. Supporting greys from the
  wordmark. You may add one accent if the direction needs it.
- Photography (real, new, high quality; use it boldly): `hero-aloha-team.webp` (team on a beach lanai),
  `ct-mountain-us.png` (Christopher F., Elmer and Koa with the wrapped KilPen Cybertruck, Ko'olau mountains),
  `card-it-ops.webp`, `card-consulting.webp`, `card-bespoke.webp`, people headshots `chris.png`, `elmer.png`.
- The Cybertruck wrap's circuit-trace motif and the stencil texture of the wordmark are distinctive brand cues.

## Banned (these make a site look AI/template-made)
- Centred hero = big headline + subline + two buttons over a gradient or a darkened photo.
- Purple/blue/teal gradients, gradient text, glassmorphism, glow blobs, mesh backgrounds, noise-on-everything.
- Rows of three identical cards each with an icon, a bold title and two lines of text. (Services may be
  presented as cards only if the treatment is genuinely specific to this direction.)
- Emoji or generic line icons (Heroicons/Feather/Lucide look) used as decoration.
- Inter / Roboto / Open Sans / Poppins / Montserrat as the main face; system-ui as the design.
- Pill buttons everywhere, giant border-radius on everything, drop shadows on every card.
- "Trusted by" logo strips, fake stats ("500+ happy clients"), fake testimonials, stock phrases ("Empowering your
  digital journey", "cutting-edge solutions", "seamless"). Use the real copy in `content/`; you may tighten a
  headline but do not invent claims, numbers, clients or certifications.
- Everything centred; every section the same height and rhythm; alternating left/right image-text blocks all the
  way down.
- Scroll-triggered fade-ups on every element.

## What good looks like
- One strong, specific idea per direction, carried through every page (type, grid, colour, imagery, details).
- Typography does the heavy lifting: a distinctive, well-paired type system, a real type scale, good measure
  (60–75ch for body), deliberate hierarchy. **Self-host the fonts** (woff2 in the theme's `static/fonts/`; e.g.
  download from Fontsource via `npm pack @fontsource/<name>` or the font's own release; check the licence is OFL
  or similar). No Google Fonts CDN, no external CSS/JS CDNs.
- Asymmetry, scale contrast, intentional whitespace, editorial layouts; details that reward a second look.
- Real photography used big and cropped with intent; no stock.
- Feels like Hawai'i through restraint (light, colour, a motif), never tiki clichés.

## Hard requirements
- Hugo 0.153, plain `hugo` (no Node build, no Sass, no PostCSS). CSS in the theme's `assets/css/`, processed with
  Hugo Pipes (`resources.Get | minify | fingerprint`). Vanilla JS only, small.
- The theme must render **every** content type: home (`layouts/index.html`), `_default` (baseof/list/single/terms),
  about, authors (list + single, including the `secure_contact` block: PGP, FlowCrypt, SimpleX, Telegram, Session
  with QR images, and the secure-contact icon row on the author cards), blog (list/single), client-security-guides,
  contact (form), pages/ (service pages), sections/ (call-to-action), 404, pagination, and the shortcodes used in
  content: accordion, button, gallery, image, notice, slider, tab, tabs, toc, video, youtube.
  The current, working templates are at `~/kilpen-business/kilpen-2026-website/layouts/` (read them for how
  front matter and params are used; do not copy their look). Read `config/_default/*.toml` for menus and params.
- Site is served from a subpath (`https://kilpen.dev/<x>/`), with `relativeURLs = true`. Never hard-code `/`
  absolute links; use `relURL`/`absURL`/`.RelPermalink`, and check that CSS `url()`s, fonts, images and the menu all
  work under the subpath.
- `params.noindex` is true: emit `<meta name="robots" content="noindex, nofollow">` in every page head.
  Show `params.review_banner` as a small, unobtrusive strip at the very top of every page.
- Contact form: keep the fields and the Turnstile/JS hooks from the original, but `params.contact_form_action` is
  empty on this site: render the form disabled with a one-line note ("Preview: the form is disabled here").
- Light and dark mode (respect `prefers-color-scheme`; a toggle is optional).
- Accessibility: WCAG 2.2 AA (contrast, focus styles, landmarks, alt text, keyboard nav, reduced motion).
- Performance: home page ≤ 300 KB transferred excluding photos; responsive images via Hugo image processing
  (`.Resize`/`.Fill` to webp with srcset) for the big photos.
- Mobile first: must look designed at 390 px wide, not just stacked.

## Process (each designer)
1. Write `themes/<x>/DESIGN.md` first: the idea in one paragraph, type choices with reasons, colour tokens, grid,
   spacing scale, the motif, and how each banned pattern is avoided. Keep it updated.
2. Build tokens and base styles, then the home page, then every other template.
3. Build with `./build.sh <x>` (must finish with no errors or warnings) and preview with
   `hugo server --theme <x> --port <port> --baseURL http://localhost:<port>/<x>/ --appendPort=false`.
4. Check your own work with agent-browser (follow its skill: named session, domain allowlist `localhost`):
   screenshots at 1440×900 and 390×844 of home, about, authors, one author, blog list, one blog post, one
   service page, contact, 404. Save them to `themes/<x>/screens/`. Look at them critically and fix what's off.
5. Touch only `themes/<x>/` (and nothing else in the repo). Don't commit; the coordinator commits.
