# Direction E: Asset Tag

## The idea

KilPen keeps its clients' asset registers: every laptop, licence and cable has a label and a line in a sheet.
So the website is labelled the same way. Headings are printed on **maroon label tape**, lists (services, posts,
guides, partners, secure-contact channels, Markdown tables) are **inventory sheets** with ruled rows and a
reference column, and a page's real details sit in a plain **register line** under its title. The one physical
object, an **aluminium asset tag**, appears only where a thing is actually being tagged: the firm (home), a
person (people pages) and a missing page (404). The photographs are the biggest thing on every page that has
one; the labels sit on their edges.

Round 2 took the gloss and shadows out; round 3 put the material back without them. Everything is flat colour:

1. **Label tape** (`.tape`): white capitals on maroon. Three physical cues, all flat: the strip is only as tall
   as the band an embosser leaves around the capitals; the right end is cut by the cutter's teeth (`clip-path`);
   the letters and the strip's edges carry a lighter top and darker bottom line, as the die does. Headings,
   reference strips and names only. **Buttons are not tape**: plain maroon rectangles in sentence case.
2. **Asset tag** (`.tag`): flat aluminium grey with a punched hole the bench shows through, an engraved line
   inset 5px from the edge, a spaced-capital owner line, a large engraved reference and a black-on-white bar
   strip. About 320px wide. Home, people pages and 404 only. Every field on it is real.
3. **Register line** (`.reg`): reference, date logged, author, category, reading time or counts, as ruled type.
4. **Inventory sheet** (`.sheet`), including the **work order** that closes the home page: the truck as a full-width
   band, and under it a three-line sheet (what you need / where to go) handing off to contact, booking and secure
   contact.

Each page type opens differently: home (full-bleed team photo with the tape headline on its top edge), service
pages (photo first, title taped to its lower edge, the three services as a strip, section headings in the
margin), blog (newest entry as a large feature, then the register), security guides (who each guide is for on a
tape label, and its section count as a figure), about (the truck photo beside the title), people (two large
portraits), posts and guides (title, standfirst, register line).

The footer has one drawing of a patch panel (inline SVG, hidden from assistive tech): as many RJ45 ports as
there are footer links, numbered in the same order as the readable list below it. Hidden on phones, where the
numbered list stands alone.

## Type

| Role | Face | Why |
|---|---|---|
| Tape, tags, headings | **National Park** (variable, 200–800) | Drawn from the router-cut lettering of US National Park signs: monoline strokes with round ends, which is exactly how an engraving cutter and a label embosser draw letters. At weight 800 in capitals it is embossed tape; at 600 in mixed case it is an engraved plate. Warm and a bit outdoorsy, which suits Honolulu better than a DIN or OCR face would. |
| Text | **Atkinson Hyperlegible Next** (variable, roman + italic) | Sturdy, wide-open letterforms designed with the Braille Institute so similar characters (I l 1, O 0) cannot be confused. Right for non-technical readers, and right for a firm whose pages are full of serials, fingerprints and DNS records. Its tabular figures set the reference columns. |
| Code | system monospace | No download. Used only for code, key fingerprints and IDs. |

Both are SIL OFL 1.1, self-hosted as woff2 in `static/fonts/` with their licence texts
(`@fontsource-variable/national-park` 5.3.0, `@fontsource-variable/atkinson-hyperlegible-next` 5.3.0). About
111 KB for the three files. None of the faces used by directions A–C appear here.

Neither face has the ʻokina (U+02BB); it falls back to the system face for that one character.

Scale (1.25 ratio from a 1.0625rem body): 0.8125 / 0.9375 / 1.0625 / 1.3125 / 1.625 / 2.0625 / 2.625 / 3.5 /
4.5rem. Body 1.0625rem/1.6, measure 66ch. Page titles are mixed-case National Park 700; tape is always capitals
with 0.07em tracking, because that is what an embosser prints.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bench` | `#eceeef` | `#1b1e21` | Page background: a cool workbench grey, not cream |
| `--sheet` | `#ffffff` | `#24282c` | Inventory sheets, forms, thermal labels |
| `--ink` | `#1a1d20` | `#eceef0` | Text |
| `--ink-2` | `#4a5057` | `#aeb4ba` | Secondary text |
| `--rule` | `#c3c8cc` | `#3d4349` | Sheet rules |
| `--tape` | `#7a1525` | `#8c1d2d` | Label tape (brand maroon) |
| `--on-tape` | `#ffffff` | `#ffffff` | Embossed lettering |
| `--link` | `#7a1525` | `#f2a3ab` | Links |
| `--alu-*` | `#f4f5f6 … #c4c9ce` | `#d9dcdf … #a3a9af` | Aluminium tag (a real object: stays metal in dark mode) |
| `--on-alu` | `#23272b` | `#1a1d20` | Engraved lettering on the tag |
| `--hivis` | `#f6c700` | `#f6c700` | High-visibility yellow: review strip, warning labels, dark-mode focus ring |

The yellow earns its place as the colour of "check this" stickers: it is only used where the content is a
warning or a notice about the page itself (the review strip, `notice "warning"`, the disabled-form note).

## Grid and spacing

12 columns, max 80rem, 1.5rem gutters (1.25rem page padding on phones). Spacing scale 0.25 / 0.5 / 0.75 / 1 /
1.5 / 2 / 3 / 4.5 / 6.5rem. Sheets are full-width with a narrow reference column on the left. Openers are
asymmetric: title on the left 7–8 columns, tag on the right.

## How the banned patterns are avoided

- **Centred hero over a photo:** the headline is strips of tape on the top-left edge of the team photo; text is
  left-aligned below; the photo is not darkened. On a phone the photo comes first and fills about 60% of the
  screen.
- **Gradients / glass / glow:** none. The tag has a two-stop grey fill; nothing else has a gradient.
- **Three identical cards:** services are three lines of one sheet. On a phone each line is title plus a 4:3
  thumbnail, with the list behind a "What's included" disclosure.
- **Icons / emoji:** none decorative. Secure-contact channels are named on printed labels (PGP key, FlowCrypt,
  SimpleX, Telegram, Session) instead of pictograms; only the LinkedIn and GitHub brand marks remain. Lists use
  plain ruled lines, not ticks.
- **Fonts:** National Park and Atkinson Hyperlegible Next.
- **Pills, big radii, shadows:** square-cut everything; no drop shadows anywhere. The only shadows are the 1px
  die lines on tape lettering.
- **Logo strips, fake stats, invented copy:** none. Reference codes are structural. The hero carries only the
  site's own line plus one sentence of facts from the About page; the sticker row and the "We label, track…"
  sentence are gone. Testimonials are the four in `content/`, as written.
- **Everything centred / same rhythm:** nothing is centred; openers differ by page type (above).
- **Scroll animations:** none.

## Notes

See the end of this file for build notes; updated as the theme is built.

### Build notes (final)

- **Sub-path links.** `partials/u.html` strips the `/e/` base path before Hugo relativises links; `dir.html` adds
  the trailing slash for menu URLs. Every template link, image, font and the Markdown link/image hooks go through
  them. Fonts are referenced from the CSS as `../fonts/…`, which is correct under any sub-path.
- **Reference codes** come from `partials/ref.html`: `KB-nnn` is a post's position by date, `SG-nn` a guide's
  position by title, `KP-Pnn` a person's by weight, `SVC-0n` the service order. They are structural only.
- **Tag and register fields** are real: dates, author, category, reading time, counts computed from the content.
  "In service since 2016" and "Family-owned, veteran-founded" are from the About page and the original footer.
- **Copy added by the theme** (not in `content/`): the hero facts line, the "What we do" lead, the secure-contact
  note, the photo caption on About and the 404 text. All descriptive; no numbers, clients or certifications.
- **Names.** The author titled "Christopher" is shown as "Christopher F." (`partials/name.html`).
- **Testimonials**: all four (owner decision), in two uneven columns; the first is set larger.
- **Figures in running text.** Atkinson Hyperlegible Next has a slashed zero and no plain alternate (its only
  features are ccmp, frac, locl, pnum, tnum), so a `unicode-range: U+30-39` face ("KP Figures") takes body-text
  digits from National Park. Code keeps the system monospace.
- **Headings in content.** `_markup/render-heading.html` turns a `# Heading` inside a post into an `h2.part`
  (the page title stays the only h1), and the "On this page" list includes parts and h2s.
- **Security guides as checklists.** Top-level numbered steps render as ruled lines with an empty box and a step
  number; "Print this checklist" plus a print stylesheet drop the chrome.
- **404.** `u.html` emits absolute URLs (site base URL) when the page kind is 404, so the page works at any
  depth; in production GitHub Pages serves the site-root 404.
- **Mobile menu.** The button reads Menu / Close, moves focus into the list, and Escape closes it and returns
  focus.
- **Dark mode.** Labels are dark with light type, the tag is dimmed, and the footer is a darker ground
  (`#121417`) with a maroon rule above it.
- **Previewing.** Use `hugo server ... --renderToMemory` (add `--buildDrafts` for the `elements` page); a plain
  `hugo server` writes into the shared `public/`.

### Round 3 notes

- **Photo resolution.** Owner decision: low-resolution sources are acceptable for now, better exports will come
  later. So the layout is what the design wants: the team photo and the truck run full-bleed, service photos
  full-bleed. The srcset is honest (largest step is the source: 1248, 1024, 1600), so the photos are soft on
  large or retina screens until the new files arrive.
- **Portraits.** The headshots are 330px circles. `partials/face.html` crops each to a square inside the circle
  with hand-set offsets so both principals share an eye line and scale (and Elmer's washed-out top is cropped
  away), in a thin label frame with the `KP-P0n` reference on a tape strip. Shown at 16rem because the usable
  square is only about 200px.
- **Guide checkboxes are real.** `site.js` adds a checkbox to every step, saved in `localStorage` per guide, with
  "Reset ticks" beside "Print this checklist". Without script there are no boxes on screen; print draws them.
- **Guide labels** come from the titles: the platform name, or "Offboarding: computer", "Offboarding: phone",
  "Vendor risk", "Send to vendors". "1 section" is singular.
- **Service pages** use the full width: margin headings on the first line of their text (grid, measured equal),
  body at 66ch, and a sticky "What's included" sheet (the service's bullet points from the home page front
  matter) in the right column. About's photo is sticky beside the text.
- **Hero** shows the tag, not a facts line. **404** no longer lists "Home" in the menu. Content blockquotes are
  body size with the maroon rule. Tape tracking is 0.05em at headline size.
