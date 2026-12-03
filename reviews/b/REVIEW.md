# Review: Direction B, "Schematic" (2026-12-03)

Built with `./build.sh b` (clean, no warnings). Served from `public/` on :1422 and inspected at /b/ with agent-browser
at 1440×900 and 390×844, light and dark. Screenshots are in this folder (`*-desktop.png`, `*-mobile.png`, `dark-*`,
`focus-*`, `menu-open-mobile.png`, `home-callout-desktop.png`).

## Verdict

**About 60% bespoke studio, 40% well-made template.** The idea in DESIGN.md (an engineering sheet, a trace bus, a title
block, annotated figures) is the right kind of idea and is specific to KilPen. On screen, though, most of the idea has
been turned down to a 1 px red line in the left gutter, mono lower-case labels and hairline rules. That combination
(hairline rules, zero radius, small mono data labels, ruled lists) is one of the generic "designed by AI" looks, so the
pages read as a tidy editorial template with a red line on the left. The one moment that really is this brand (the
Cybertruck with lettered callouts) is a small square at the very bottom of the home page. The type system is good, and
the site is solid and accessible. It needs more nerve, not more pieces.

| Criterion | Score /10 | Note |
|---|---|---|
| Distinctiveness | 6 | Strong concept, timid execution; the rail becomes wallpaper by the second page |
| Typography | 7 | Sofia Sans Condensed / Sofia Sans / Martian Mono is a real pairing; big H1s land; code blocks fall back to generic `monospace` |
| Layout / composition | 6 | Asymmetric grid, but large dead areas (hero top-right, service page right column, post columns 2–3) |
| Use of photography | 5 | Hero photo starts below the fold; the Cybertruck is buried and cropped square; service pages have no photos |
| Brand fit | 7 | Maroon, stencil logo, title block and trace all fit; the truck's circuit pattern is quoted only as a thin line |
| Mobile | 7 | Genuinely composed at 390 (rail in the margin, good menu); figures come before their labels |
| Dark mode | 6 | Works and has good contrast, but the graphite footer disappears into the graphite page; salmon-pink links |
| Accessibility | 7 | axe: 0 violations; skip link, landmarks, visible focus. Dropdown stays open after focus leaves; code comments 3.26:1 |
| Craft / polish | 6 | Clean build and payload (HTML+CSS+JS 53 KB, fonts 147 KB); empty captions, lone "home" breadcrumbs, 404 depends on one domain |

## Banned-pattern check (brief)

- **Centred hero / gradient / glass / fade-ups / fake stats / logo strips / default fonts / pills / shadows:** none. Clean.
- **Three identical modules:** home "Technology services" is three identical ruled rows (address label, H3, blurb,
  "Learn More", five bullets, photo, "fig. n"). They are rows, not icon cards, but they are the same block three times,
  with the same rhythm and the same generic link. That's borderline (home, 1440: y≈800–1450 in `home-desktop.png`).
- **Generic stock phrasing in UI chrome:** "Learn More" ×3 on home (the brief's own copy rule: say what the link does).
- **Same rhythm everywhere:** the blog list, guides list and home Knowledge Share are the same date/label/title ruled list.
  Acceptable for indexes, but together with the service rows the site has essentially two section types.
- **AI-default cluster (frontend-design calibration):** hairline rules + zero radius + small mono data labels + `>` glyph
  appended to every button. Each piece is defensible here; all together, with the motif turned down, it reads as that default.
- **Glow imagery imported via content:** the blog's header images are neon magenta circuit art with glow blobs
  (blog list, every post hero at full width). Not the designer's art, but the theme shows them big and unframed, so the
  banned "glow" look sits on the main editorial pages (`blog-desktop.png`, `post-top-desktop.png`).
- **Emoji / decorative icons:** only the secure-contact chips, which have labels (allowed). But the SimpleX glyph is
  an "✖", which reads as a close/dismiss button (`authors-desktop.png`, Christopher's chips).

## Broken or wrong

1. **404 only works on kilpen.dev.** `public/b/404.html` has `<base href=https://kilpen.dev/b/>`. Served anywhere
   else (localhost, a branch preview, the eventual kilpen.com), CSS, fonts and images all load from kilpen.dev or fail.
   Locally it rendered completely unstyled. Also note for the coordinator: GitHub Pages serves only the site-root
   `404.html`, so `/b/nope/` will never reach `/b/404.html` anyway.
2. **Dropdown does not close on focus-out.** Tab into About → Enter → keep tabbing: the About panel stays open over the
   page while focus moves into the hero and service rows (`focus-body-desktop.png`). Close it on `focusout` leaving the
   item, on outside click and on Escape.
3. **Code blocks:** Hugo's inline Monokai styles (`#272822` family, hot pink/lime tokens) clash with the palette, and
   Monokai comment colour `#75715e` on `#1F2224` is **3.26:1** (fails AA; 11 spans in the Turnstile post alone).
   `.highlight pre` computes to `font-family: monospace` (only the inner `code` gets Martian Mono), so line metrics differ.
4. **Empty figure captions:** home fig. 2, 3, 4 are just "fig. 2". A label with nothing to say is template chrome.
5. **Breadcrumb that is just "home"** on every top-level page (about, authors, blog, guides, contact, service pages).
6. **Session ID wraps with an orphan "15"** on Christopher's page at 1440 (`author-desktop.png`, bottom row). Group it
   in 4–8 character blocks like the PGP fingerprint.
7. **Header logo is `loading=lazy`** although it's above the fold on every page. Make it eager.
8. **Cybertruck callout "b"** is a single pin placed between the two men, labelled "Christopher F. and Elmer". It points
   at nobody. Use two pins.
9. **Naming:** the callout key says "Christopher F." while the author card, author page and post bylines say
   "Christopher" (content title). Pick one presentation for the person (house convention is "Christopher F.").
10. **linkcheck:** 1 "bad" link, a false positive. It comes from an `href="'` inside a highlighted code sample in the
    Turnstile post (the checker's `<pre>` strip misses it). No real broken links under /b/.
11. **No horizontal overflow** at 390 on any page checked. Mobile menu opens, shows the current page, closes on Escape,
    and returns focus to the button. Good.

## Top 10 changes, ranked by impact

1. **Turn the motif up once, hard: draw the truck's circuit, not a ruler line.** The Cybertruck wrap has bundles of
   parallel traces with 45° breaks, pads and vias at different weights; the site has one 1 px line. On the home hero,
   let the rail split into a 3–5 trace bundle that runs right under the H1 and into the hero photo's frame. Each trace
   should end on a pad that labels a real fact (Honolulu / 2016 / nonprofits / remote). That replaces the floating spec
   table. Keep the single rail on inner pages. One big drawn moment is what makes this read as bespoke.
2. **Fix the first viewport at 1440×900.** At the moment the H1 fills the left side, the top-right quadrant is empty and the hero
   photo starts at y≈595 (only a strip shows). Start the photo at the top of the sheet in columns 7–12, running off
   the right edge, as tall as the H1 block. Put the subline and CTAs under the H1 on the left. The team photo should
   take up at least 45% of the first screen.
3. **Promote the Cybertruck figure.** It's the most on-brand image KilPen has, and it's a 616 px square at the bottom of
   home, cropped so the truck's front and the wrap are mostly lost. Run it full sheet width in a wide crop (about
   21:9 to 16:9) as the home page's second spread, directly after the hero, with the lettered key set like a drawing
   legend in the title-block style. Fix the "b" pin (two pins). Move "Ready to talk" to a smaller closing block.
4. **Give the service pages a drawing, not a doc.** `/b/it-ops/` is one long text column; the right side is empty for
   about 2,000 px below the short TOC, and there's no photo even though `card-it-ops.webp` exists. Add the service photo as
   a captioned fig. at the top. Set "What we provide" (Infrastructure / User support / Security) as a three-column
   parts list with ruled rows. Keep the TOC and "Talk it through" sticky in the right column so it stays useful.
5. **Fix the blog post layout and code.** Columns 2–3 to the left of the body are empty on every post. Put a sticky
   "on this page" TOC there for posts longer than about 6 minutes; the service pages already have the component. Replace the
   Monokai inline theme with `noClasses=false` and a token-based chroma stylesheet: paper-2 background, ink text, maroon
   keywords, ink-3 comments at ≥4.5:1. Set `.highlight pre` to Martian Mono.
6. **Frame the neon blog art.** Show list thumbnails smaller and inside the figure frame with crop marks. Consider a
   duotone (ink + maroon) CSS filter in the list view, so the glow art doesn't set the mood of the whole Knowledge Share.
   On posts, cap the header image at about 8 columns × 360 px instead of a ~935 px-wide hero.
7. **Remove the 404's absolute `<base href>`.** Use the same `rel.html` approach or `absURL` built from `.Site.BaseURL`
   at build time, and test it on localhost and at the subpath. Also make the dropdown close on focus-out, outside
   click and Escape (broken item 2).
8. **Cut the empty template chrome.** Write real captions for fig. 2–4 (e.g. "Christopher F. at the desk: monitoring
   board, KP mug") or drop the figure numbers. Remove the one-item "home" breadcrumb. Replace "Learn More" with the
   destination ("IT Operations in detail", etc.).
9. **Make the people pages part of the system.** The circular headshots with a red ring are the only round shapes on
   the site and fight the square/chamfer language. Use square or chamfered crops with crop marks like every other figure.
   Replace the "✖" SimpleX glyph. Chunk the Session ID. The author page body is one line repeating the subtitle; set
   the role and contact as a spec block beside the photo instead of a near-empty column.
10. **Dark mode details.** The title-block footer is "always graphite", so in dark mode it merges into the page and the
    sheet loses its border. Give it its own surface (e.g. `#0F1112`, or a lifted `#202325` with a visible top rule) or
    invert it to paper. Dark link colour `#F0959A` reads as salmon pink. A rose closer to the logo red (around `#E57C80`,
    check ≥4.5:1 on `#17191A`) keeps the brand.
