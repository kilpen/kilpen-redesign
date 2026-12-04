# Direction A: Field Notes (round 2)

## The idea

KilPen's site is set like a small periodical the firm prints itself: **one ink, maroon, on grey newsprint, cut
with a stencil.** The wordmark is stencil lettering, so the stencil is the only motif: heavy rules that break at
stencil bridges, figures cut in a stencil face, and the KP monogram closing each article as a printer's mark. The
ink is used the way a one-colour press uses it: as type, as solid blocks with the paper showing through as
reversed type (the review strip, the closing section, the footer), and as the plate colour for supporting
photographs. Only the photographs of real people and the truck are in full colour. Everything else that says
"designed" is typography and the margin column.

Round 1 used circuit-trace rules, pads and ring bullets. Those belong to direction B and are gone, all of them.

## Type

| Role | Face | Why |
|---|---|---|
| Display | **Besley** (variable, 400–900) | A Clarendon: sturdy, warm, a little old-press. Confident at 6rem without looking like a tech brand. |
| Text | **Literata** (variable, roman + italic) | A book face made for long reading on screens; its italic carries standfirsts and captions. It also has the ʻokina, which Besley lacks, so place names are always set in Literata. |
| Figures | **Stardos Stencil** Bold | A Clarendon-boned stencil, close kin to the wordmark's lettering. Used for figures only: section numbers, the 404, list and contents numbers, index counts, pagination, the drop initial. Never for words. |
| Code | system monospace | No extra download. |

All three are OFL 1.1, self-hosted woff2 in `static/fonts/` with their licence files (Besley and Literata from
`@fontsource-variable`, Stardos Stencil from `@fontsource/stardos-stencil` 5.3.0). About 157 KB of fonts in total.

Scale: body 1.125rem/1.62, measure 66ch. Standfirst 1.375rem italic. h2 1.75rem in prose, up to 3.25rem for
section titles, hero up to 6.2rem. Stencil numerals 7.5rem in the margin on desktop, 3.75rem on phones.
Theme-authored headings are sentence case; `partials/sc.html` sentence-cases the Title Case headings that come
from front matter and from the service and about pages (see Notes).

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#e4e3dc` | `#1e0d10` | The stock |
| `--paper-2` | `#d6d5cd` | `#2b1518` | Code blocks, inline code, key fingerprints |
| `--paper-up` | `#f2f1ec` | `#160809` | Form fields |
| `--ink` | `#1c1415` | `#f1e4d8` | Body text (the ink at full density) |
| `--ink-2` | `#51474a` | `#c3afa6` | Captions, secondary text |
| `--fill` | `#7a1320` | `#a3262f` | Solid ink: buttons, review strip, closing section, footer |
| `--on-fill` | `#f0efe9` | `#fbeee4` | Type reversed out of the ink |
| `--link` | `#7a1320` | `#f2a79c` | Links and small numerals |
| `--head` | `#7a1320` | `#f6e9dd` | Headlines |
| `--mark` | `#7a1320` | `#d9483f` | Stencil rules, large numerals, bullets (logo red in dark mode) |
| `--rule` | `#bdbcb3` | `#55353a` | Hairlines |

**Why grey newsprint.** C uses warm paper (`#fbf8f2`) and B a cool off-white (`#f3f4f0`), and warm cream with a
serif is the stock look of generated "editorial" sites. A is printed on a clearly grey, uncoated newsprint
(`#e4e3dc`): noticeably darker than either neighbour, neutral rather than warm, and the stock on which a single
maroon ink looks most like ink (think of a one-colour risograph or a union newsletter). White was the other option;
it made the maroon read as a corporate accent rather than as printing. Contrast on the stock: body 14:1, secondary
text 6.9:1, maroon 9:1.

**Dark mode keeps the maroon.** The page is oxblood, buttons and the solid sections are a lifted maroon
(`#a3262f`) with shell type (6.4:1), numerals, rules and bullets are the logo red, and rose is used for links only.

**Photographs in the ink.** `.duo` prints an image as a maroon duotone in CSS (greyscale multiplied onto the
plate colour, maroon screened over the darks). It is used for blog and guide thumbnails, post header art and the
two secondary service photos on home. The team photo, the truck photo, portraits and the lead photo of each
service stay in full colour. The duotone plate is the same in dark mode, like a print laid on a dark table.

## Grid and spacing

12 columns from 900px (one column below), max 82.5rem, gap 2rem. Columns 1–3 are the **margin column**: kickers,
section numerals, captions, post meta, contents lists and asides live there. Text runs in columns 4–10, and lead
photographs run from column 4 off the right edge of the viewport. Spacing scale `--s1`…`--s10`
(0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4.5, 7, 10rem). No boxes, shadows or rounded cards; structure comes from rules and
the margin.

## The stencil (the only motif)

- **Stencil rule** (`.rule`): a 5px bar of ink with two bridges cut out of it. On desktop the bridges fall where
  the margin column ends and where the text column ends, so the rule also shows the grid. It closes the masthead,
  opens each numbered section, and is reversed out of the footer. The same weight is used for block-quote bars,
  the active tab, warning notices and the top edge of code blocks.
- **Stencil figures** (`.num`): section numbers 1–4 on home, the 404, the count on blog, guide and term indexes,
  contents and TOC numbers, ordered-list markers, pagination, and the drop initial on long-form pages.
- **End mark**: the KP monogram (`favicon.png`, never redrawn) closes posts, guides, service pages and About.
- **Masthead**: a folio line ("Field notes, December 2026" from the build date; Honolulu, Oʻahu; the mode toggle),
  then wordmark and navigation, then the stencil rule.
- **Bullets** are short bars of ink.

## Page openers (deliberately different)

- **Home**: headline across the page, standfirst and contents in the margin, team photo bleeding right. On phones:
  headline, photo and caption, standfirst and button, contents.
- **Service pages**: photo-led. The service's own photograph runs from column 4 off the edge directly under the
  masthead, kicker and caption in the margin, title beneath.
- **People**: faces first; title in the margin, portraits and names across the page. Author pages carry the
  portrait in the margin beside the name.
- **Blog and guides**: an index folio: the number of notes cut in stencil, the title, then ruled rows. The latest
  post is set larger; there is no hero panel.
- **Posts**: byline, date and reading time in the margin; art printed in the ink at text width.
- **Contact**: no opener; the form is at the top right, the heading and the two notes on the left.
- **404**: the number, large, in stencil.

## Home sections

1. What we do: lead service in colour, two in the ink.
2. What clients say: gated by `enable`; **one** quote at most, body-plus size, the privacy note in the margin.
3. From the notebook: four latest posts as ruled rows with duotone thumbnails.
4. Start a conversation: printed solid, numeral in the margin, truck photo flush to the block's edges. It runs
   straight into the footer, which is the same ink: the back cover.

## How the banned patterns are avoided

- No centred hero, no gradient or darkened photo: left-aligned headline, photo beside the margin column.
- No gradients, glass, glow, mesh or noise. The blog's neon art is printed as a flat duotone.
- No three identical cards: one lead story and a two-up with a column rule, in different inks.
- No decorative icons or emoji. The only icons are the secure-contact marks, which are functional links.
- Fonts: Besley, Literata, Stardos Stencil. Buttons are square blocks of ink (2px radius), no pills, no shadows.
- No logo strips or statistics; the one quote is the site's own content and is switchable. No invented claims:
  captions describe what is in the photograph, counts are computed from the content.
- Asymmetric throughout; openers and section rhythms differ by page type.
- No scroll-triggered animation. Motion is limited to interface state changes.

## Notes

- **Sub-path links.** With `relativeURLs = true` and a `/a/` base path, `relURL` and `.RelPermalink` produce
  `/a/a/…` links. `partials/u.html` strips the base path and returns a root-relative URL that Hugo then
  relativises correctly; every link and asset goes through it, and the Markdown link and image hooks do the same.
- **Sentence case.** Content is not edited from the theme, so `sc.html` lowers plain capitalised words in the
  home section titles, list titles, and (through `render-heading.html` and the TOC) headings on the three service
  pages and About. Names with inner capitals and a short keep-list are left alone; service names, "Knowledge
  Share" and the tagline "Information Technology with Aloha" are treated as names. Blog and guide titles are
  left as written. The lasting fix is to edit the front matter.
- **Names.** The author page titled "Christopher" is displayed as "Christopher F." (`partials/name.html`).
- **Code.** `render-codeblock.html` forces class-based Chroma (the site config asks for inline monokai); colours
  are theme tokens in both modes.
- **Image sizes.** Sources cap the srcsets: the hero is 1248px wide, service photos 1600px, the truck 1024px,
  portraits 330px. Larger widths need larger originals. The hero is cropped from the bottom (`Fill … Bottom`) to
  lose the roof beam.
- **Plausible** is omitted on the preview; the **Turnstile** script loads only when `contact_form_action` is set.
  With no action the form is a disabled fieldset with the note "Preview: the form is disabled here".
- Light/dark follows the system; the masthead toggle stores a choice in `localStorage` (`kp-theme`).
- Checks: `./build.sh a` clean; `tools/linkcheck.py public a` 0 bad of 5,808; axe (WCAG 2.2 AA tags) 0 violations
  on 13 page types in light and dark; home page about 280 KB uncompressed excluding photographs.

## Round 3 (polish)

- **Stencil rule** is now 6px with 3px bridges, so it reads as one rule with cuts rather than three bars.
- **Duotone density is evened out.** `partials/img.html` measures each plate's mean luminance (a 1px resize of
  the source) and sets `--duo-b` / `--duo-c` on the image: dark art is lifted, light art is held back, so the two
  service plates and the blog thumbnails look like one press run.
- **Code blocks**: the language label has its own row above the code instead of sitting over it (it overlapped
  long lines on phones).
- **Author pages**: smaller portrait and tighter opener, so "Secure contact" follows the standfirst directly.
- **In-content buttons** on the three service pages go through `sc.html` like their headings ("Let's talk about
  your IT needs"). Buttons elsewhere are left as written. Hand-off: fix these labels and the Title Case headings in
  content, then retire `sc.html`, `render-heading.html`'s casing and the button casing.
- Checks repeated: build clean, link check 0 bad of 5,808, axe 0 violations on the pages touched.
