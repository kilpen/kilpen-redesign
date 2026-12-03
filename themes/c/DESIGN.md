# Direction C: Island Modern

## The idea

**The lanai.** KilPen's office is a shaded porch that looks out at the ocean and the Koʻolau, and the site is
built the same way: a quiet, shaded place (warm paper, dark koa-brown type, lots of air) that opens onto big
windows of real photography. The photos are never darkened, tinted or used as wallpaper behind text; they are
shown in full colour, large, cropped with intent, and captioned like snapshots, because the people (Christopher
F., Elmer, Koa) and the place are the story. Type and colour stay calm so the pictures carry the warmth; one
kapa print, the cloth of the team's aloha shirts, is the only ornament, and it is used boldly.

The one memorable move: **the photograph is a window, and a piece of aloha-shirt cloth is laid on its corner.**
On the home page the team photo fills the fold and bleeds off the right edge, and a maroon kapa-print panel
carrying the headline overlaps its lower-left corner and hangs below it. The same relationship (photo bleeding to
an edge, printed cloth on its corner) returns on the service pages, the closing call to action and the 404.

## Type

| Role | Face | Why |
|---|---|---|
| Display (h1–h3, pull quotes, initials) | **Young Serif** 400 (Bastien Sozeau / Noir Blanc Rouge, OFL 1.1) | A sturdy, soft old-style with heavy bracketed serifs. It sits naturally beside the fat slab serifs of the KilPen wordmark without imitating it, and it has the hand-painted warmth of a shop sign rather than the brittle contrast of a fashion serif. One weight only, so hierarchy comes from size. |
| Text and UI | **Alegreya Sans** 400, 400 italic, 500, 700 (Juan Pablo del Peral / Huerta Tipográfica, OFL 1.1) | A humanist sans with calligraphic stress and flared terminals: it reads like a person talking, which suits plain-spoken copy for non-technical clients. Long security guides stay comfortable at 19 px. Its italic is a true italic, used for photo captions. |
| Code | system monospace stack | Blog posts carry commands; a third webfont isn't worth the weight. |

Both are self-hosted woff2 (latin subset, includes the ʻokina U+02BB) in `static/fonts/`, about 123 KB in total,
licences alongside. None of Inter, Roboto, Open Sans, Poppins, Montserrat, DM Sans, Nunito, Outfit, Plus Jakarta
Sans or Fraunces is used.

Scale (perfect fourth, 1.333, on a 19 px base): 0.79 · 0.89 · 1 · 1.33 · 1.78 · 2.37 · 3.16 · 4.2 rem, fluid
between phone and desktop for the top three steps. Body measure is capped at 66ch. Headings are sentence case,
left aligned, tight leading (1.04–1.15). No all-caps labels, no letter-spaced eyebrows.

## Colour tokens

Drawn from the two team photographs.

| Token | Light | Dark ("lanai at dusk") | Source |
|---|---|---|---|
| `--paper` | `#FBF8F2` | `#141A16` | whitewashed lanai ceiling / ridge at night |
| `--sand` | `#F0E7D8` | `#1D2620` | beach sand |
| `--sand-deep` / `--line` | `#DCCDB4` / `#D9CDB9` | `#3B4A3F` / `#34403A` | wet sand, hairlines |
| `--ink` | `#2B211D` | `#EFE7D9` | koa-wood table |
| `--ink-soft` | `#5E5049` | `#B9B0A2` | secondary text |
| `--maroon` | `#7B1E2B` | `#EBA9AB` (links) / `#9C2A38` (fills) | the aloha shirts, the wordmark's "KIL" |
| `--cloth` / `--cloth-print` / `--cloth-band` | `#741B28` / `#8B2C39` / `#E9C9A6` | same in both modes | the shirt cloth, its tone-on-tone print, its pale border band |
| `--ridge` (the one accent) | `#2E4A3B` | `#9DBFA5` | the Koʻolau in shade |
| `--shade` (footer) | `#26392F` | `#27402F` | ridge green surface |
| `--code-bg` | `#EFE6D6` | `#222B25` | code and key fingerprints |

Maroon is for actions, emphasis and the cloth panels. Ridge green is for the footer, focus rings and the notice
edge. There is no ocean blue in the UI; the blue comes from the photographs. In dark mode the page is `#141A16`
and the footer `#27402F`, so the footer, the sand band and the cloth all read as separate surfaces (round 1 had
them merging). All text pairs meet WCAG AA; axe reports no violations in either mode.

Syntax colours are tokens too (`--hl-key`, `--hl-str`, `--hl-num`, `--hl-com`, `--hl-name`), each at 4.5:1 or
better on `--code-bg` in both modes. `layouts/_default/_markup/render-codeblock.html` forces class-based Chroma
output, so the inline Monokai set in the shared `hugo.toml` never reaches the page.

## Grid and spacing

- 12 columns, max content width 76 rem, gutters 1.5 rem, page margin `clamp(1.25rem, 5vw, 4rem)`.
- Photos may break the right or left page margin ("bleed"); text never does.
- Layouts are deliberately uneven: 5/7, 7/5, 4/8 splits; sections differ in height and rhythm.
- Spacing scale (rem): 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4.5, 6.5, 9.
- Corners: 3 px on controls and photos, 0 on full-bleed photos. No pills. No box shadows anywhere.

## The motif: kapa print (round 2)

Round 1's motif was a thin row of teeth that nobody could see. It is now a print, used the way an aloha shirt
uses one, in two forms drawn as original geometry (inline SVG masks in `main.css`, no image files):

1. **The band** (`.kapa`): three rows in the manner of a stamped kapa border: a row of niho (teeth), a solid
   bar, a row of diamonds. 40 px tall at full size, 20 px small. It runs edge to edge under the home statement,
   under every index-page title, across the top of the footer, and as the top edge of every cloth panel, the
   contact form and the Bespoke card.
2. **The cloth** (`.cloth`): a maroon panel printed tone on tone with a 96 px lattice of ringed diamonds and
   corner teeth, with the band along its top edge in pale sand. **This is the big compositional move:** the
   cloth always sits on the corner of a photograph and hangs off its edge, like a shirt-fabric label laid on a
   print. It carries the home headline (lower-left of the hero), the closing call to action (lower-right of the
   truck photo), each service page's tagline (lower-left of its photo) and the 404 message.

The small triangle (one tooth) is still the list marker and the accordion/drop-down arrow. No tiki, no
hibiscus, no figurative shapes, and no circuit traces (that is direction B's idea).

## Motion

None on scroll. Controls change colour on hover/focus; the mobile menu and accordions open instantly.
`prefers-reduced-motion` has nothing to turn off except smooth scrolling.

## How the banned patterns are avoided

- **Centred hero over a darkened photo / two buttons:** the hero photo runs at full fold height in full colour
  and bleeds off the right edge; the headline sits in a cloth panel on its lower-left corner, hanging below it.
  One button, no overlay.
- **Gradients, glass, glows, mesh, noise:** none. Flat paper, flat sand, flat ridge green, printed cloth.
- **Three identical icon cards:** the three services have three different structures (see Page notes). No icons.
- **Emoji / line icons:** notices use a coloured edge and a word ("Note", "Tip"), not emoji. The only glyphs are
  the brand marks of the secure-contact channels on the people pages, which the brief requires; they are no
  longer boxed. Footer social links are words.
- **Default fonts:** Young Serif + Alegreya Sans, self-hosted.
- **Pills, big radii, shadows:** 3 px radius, zero shadows.
- **Trust strips, fake stats, stock testimonial block:** none. There is no "What Our Clients Say" section; see
  Page notes for how the existing quotes are set.
- **Everything centred / same rhythm / zig-zag blocks:** everything is left aligned; no two home sections share
  a layout, and the interior pages no longer share one skeleton.
- **Fade-ups:** no scroll animation at all.
- **Template chrome:** no uppercase eyebrows, no middot or rule-separated meta strings (article facts are one
  plain sentence), no arrows on links, no "Learn More", no numbered markers except real ordered lists.

## Page notes

- **Home.** Hero as above (the photo is pre-cropped to drop the dark beam at its top edge). Statement: the
  first sentence of the About page, not copy written for the design. Services, each built differently:
  IT Operations is a wide photo bleeding left with a short statement beside it and its five points as a ruled
  strip underneath; Technology Consulting has no photo, its tagline set large on a sand band with the points
  in a column; Bespoke Services is the night photo at full width with a sand card laid over its right side.
  Service names come from the title of the page each one links to, so it is "IT Operations" everywhere, and the
  links read "More about IT Operations". Closing: the truck photo with the call to action on a cloth panel.
- **Testimonials.** Still only rendered while `sections/testimonial.md` has `enable: true`. One quote is set
  plainly after each service (italic, a maroon rule, attribution exactly as written). With three services the
  fourth quote in the file is not shown. Turning the flag off removes them all and the page closes up.
- **Service pages.** Title, then the service photo bleeding right with the tagline on a cloth panel over its
  lower-left corner; services list in the left rail (below the article on mobile). No second call to action:
  each page's content already ends with its own button.
- **About.** The truck photo is the left half of the page, bleeding off the left edge and sticking while the
  story scrolls; the title and story sit in a paper block that overlaps it.
- **People.** Two principals side by side on one baseline with a rule between them (round 1 staggered them),
  "And Koa, the office Rottweiler." as a plain line, collaborators as a two-column roster. Person page: portrait
  left, name and bio right, no lede repeating the bio, then the secure-contact list and their posts.
- **Blog and guides index.** Split head: title left, description right, small band underneath.
- **Blog post / guide.** Facts as a sentence ("By X, date. N minute read. Filed under Y."). A sticky "On this
  page" rail on desktop and a fold-open list on mobile, both from Hugo's table of contents (shown when there are
  three or more headings). "More in ..." lists every other item in the section, after the article. Tables and
  code blocks are focusable scroll regions with labels (`render-table.html`, `render-codeblock.html`).
- **Contact.** No big page title: the form comes first, in a sand panel with the band on top; other routes sit
  in a quiet column beside it.
- **404.** The Koʻolau ridge line from the truck photo (cropped above the people, not upscaled) with the message
  on a cloth panel. See Round 3 for how its URLs resolve at any depth.
- **Where the truck photo appears:** home closing and About only (plus its sky-and-ridge crop on the 404).
- **Header.** The light/dark switch sits beside the Menu button, outside the menu list. Escape closes the mobile
  menu and returns focus to the button.

## Files

- `assets/css/main.css` (tokens, base, components), `assets/js/site.js` (menu, theme toggle, tabs; about 2 KB).
- `layouts/partials/img.html` does all responsive images (Hugo `Resize`/`Fill` → webp + srcset).
- `static/fonts/` woff2 + OFL texts. `screens/` review screenshots.

## Subpath note (read before editing templates)

The site is built with `relativeURLs = true` and a baseURL that has a path (`/c/`). Hugo then rewrites every
root-relative URL in the HTML relative to the site root, so `relURL` and `.RelPermalink` (which already include
`/c/`) come out doubled (`./c/about/`). Every link, image, font and asset URL in this theme therefore goes through
`partials/u.html`, which strips the base path and returns `/about/`; Hugo turns that into a correct relative link.
Markdown links and images use the same helper through render hooks in `_default/_markup/`. If the chosen
direction later moves to the live site at the domain root, the helper is a no-op and can stay.

Preview with `--renderToMemory`: without it `hugo server` writes into the shared `public/` root.

## Checked (round 2)

- `./build.sh c`: no errors or warnings. `python3 tools/linkcheck.py public c`: 5839 checked, 0 bad.
- axe (WCAG 2.0/2.1/2.2 A and AA) on home, about, people, one person, blog, a post with code blocks, a service
  page, contact, 404, guides and one guide, in light and dark: no violations.
- Escape on the open mobile menu closes it and focus returns to the Menu button.
- Home page without photographs: about 175 KB uncompressed (HTML, CSS, JS, four fonts).
- Screens in `screens/`: every page type at 1440 and 390 wide, plus `home-fold-desktop`, `home-dark-desktop`,
  `blog-post-code-dark-desktop` and `home-menu-mobile`.

## Limits and open points

- The hero cloth covers the body of the left-most person in the photo; her head and shoulders stay visible.
  Any text block on the lower-left of this photo has that cost.
- Headings that come from `content/` keep their Title Case ("Ready to Talk About Your Technology Needs?",
  the "Get in Touch" button); the theme does not rewrite content.
- Young Serif spaces the ʻokina badly, so display text says "Hawaii"; the ʻokina appears only in captions.
- Search is not implemented.

## Round 3 (final polish)

- **Closing panel:** the cloth is narrower (29 rem / 38 vw), so Koa is clear of it at 1280, 1440 and 1920.
- **Home statement:** the large line is now the About page's description (five lines on a phone); the About
  page's first sentence sits beside it at text size with the link.
- **People:** a crop of Koa from the truck photo with "And Koa, the office Rottweiler." on a small cloth label
  over its corner, between the principals and the collaborators.
- **About on mobile:** breadcrumb, title and lede first, then the photo and caption, then the story.
- **Alt text:** the truck photo alt now says Christopher F. wears maroon, Elmer slate blue, and Koa sits beside
  Elmer.
- **Consulting band:** the small maroon service-name label is gone (the name stays as a visually hidden heading
  and in the "More about Technology Consulting" link).
- **"On this page":** built in `partials/article.html` from the rendered h1 and h2 headings, because Hugo's own
  table starts at h2 and some posts use h1 for their sections ("What we're building" was being skipped).
- **404:** the line is "Nothing on this side of the ridge". Its URLs are no longer absolute: `head.html` adds
  `<base href="/c/">` (the base path of whatever baseURL the build uses), so the ordinary relative URLs resolve
  at any depth on kilpen.dev and on the local preview alike, and the stray "Home" menu item is gone. `site.js`
  keeps in-page links (the skip link) on the page when a `<base>` is present.
- Checks: `./build.sh c` clean, link check 5875 checked / 0 bad, axe clean on the changed pages.

