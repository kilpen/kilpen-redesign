# Review: Direction A, "Field Notes"

Reviewer: design-director critique, cold read. Built with `./build.sh a` (clean, no warnings), `tools/linkcheck.py public a`
= 5,515 links checked, 0 bad. Inspected the **built** output served from `public/` at `http://localhost:1421/a/`
with agent-browser at 1440x900 and 390x844, light and dark (`prefers-color-scheme: dark`), keyboard, mobile menu,
axe-core (WCAG 2.0/2.1/2.2 A+AA) on 7 page types. Screenshots are in this folder: `d-*` desktop, `m-*` mobile,
`dark-*` dark mode, `d-focus*`, `d-services-dropdown.png`, `m-menu-open.png`.

## Verdict

**A well-built, well-set editorial template. It isn't yet a studio identity for this business.** The craft floor is
high: the type pairing is a considered choice and well spaced, the margin column is used with discipline, there's no
SaaS chrome, axe finds no violations, and the subpath plumbing is solid. The problem is the idea. "Cream paper, a
serif display in one dark-red ink, hairline rules, a numbered contents list in the margin" is the single most common
"tasteful" look that generated sites land on right now (warm paper near `#F4F1EA` + serif + broadsheet hairlines).
A's paper is `#F5EBE2`. If you blur your eyes, this could be any boutique consultancy or newsletter. The only things
here that belong to KilPen are the photographs and the colour, and A borrows its one ornament (circuit traces with
solder pads) from Direction B, whose whole concept it is. Put the three side by side and A sits between B (traces)
and C (warm paper, maroon, soft slab serif) without owning either.

What would make it bespoke is to commit to the *print* idea A names and never quite delivers: one-ink printing
(solid ink reversals, ink-printed photos, stencil-cut numerals from the wordmark, a real masthead with a folio). See
the top 10.

## Scores (1-10)

| Axis | Score | Note |
|---|---|---|
| Distinctiveness | 5 | Tasteful but generic editorial; the brand cues are mostly borrowed. |
| Typography | 7 | Besley + Literata is a real, uncommon pairing; good measure (66ch), good italic standfirsts. Inconsistent Title Case vs sentence case lets it down. |
| Layout / composition | 6 | Margin + text grid is disciplined, but every inner page opens identically and the right two columns sit empty on most pages. |
| Use of photography | 5 | Home is good (team photo bleeds right, uncovered, captioned). Service pages have no photos at all. The glowing blog art fights the concept. Retina images are soft. |
| Brand fit | 6 | Maroon ink and the Clarendon suit "calm, senior, plain-spoken". The traces are B's; the stencil wordmark texture isn't used anywhere. |
| Mobile | 6 | Looks designed (the margin folds properly, good type sizes, a "Menu" button that works), but the first screen on home has no image: the photo starts about 1,000 px down. |
| Dark mode | 5 | Legible and not grey, but the maroon disappears: headings go shell-coloured and buttons go salmon pink. It no longer reads as KilPen. |
| Accessibility | 8 | 0 axe violations on 7 pages. Skip link, visible 2 px focus ring, Escape closes menus, `aria-expanded` correct, code blocks focusable. One incomplete: Monokai comments fail contrast. |
| Craft / polish | 6 | Clean, but small misses add up (see "Broken things"). |
| **Distinct from B and C** | **4** | Traces, pads and ring bullets are B's vocabulary. Warm paper, maroon and a slab-ish serif overlap with C. |

## Banned-pattern check

| Pattern | Status | Where |
|---|---|---|
| Centred hero over photo | Pass | Home is left-set, and the photo is uncovered. |
| Gradients, glass, glow, mesh | **Violation (content placement)** | The blog feature images are dark backgrounds with neon-red glow and bokeh. A shows them big: home section 3 (right column), `/a/blog/` (the lead image is about 980 px wide) and the top of every post. The theme added no glow itself, but its layout puts the glow front and centre. |
| Rows of three identical blocks | **Violation** | Home section 2: three equal testimonial columns with identical structure (quote, dash, role). |
| Emoji / generic line icons | Borderline (required) | `/a/authors/`: the secure-contact row is circled line glyphs (X, paper plane, key, upload arrow) that read as Feather/Lucide. They're required, but the circled set looks stock. |
| Banned fonts | Pass | Besley + Literata, self-hosted (about 143 KB woff2). |
| Pills / big radii / shadows | Pass | 2 px radii and no shadows. Only portraits and icon buttons are round. |
| Trust strips / fake stats | Pass | None. The "at a glance" facts repeat the About page. |
| Everything centred / same rhythm | **Violation (inner pages)** | Every inner page opens with the same block: trace rule with pad, small italic margin label, big maroon title, italic standfirst. That's `/about/`, `/authors/`, `/blog/`, `/it-ops/`, `/contact/`, guides and the 404. Home varies its sections; the rest of the site doesn't. |
| Scroll fade-ups | Pass | One draw-in on the hero traces only; reduced motion is respected. |
| Generated-page tells (from the frontend-design skill) | Borderline | Big numerals 1 to 4 on the home sections (an index, but it reads as the 01/02/03 trope). Small labels above content everywhere: "In these notes", "Founded / Based / Works with", "On this page", "Prefer to talk it through?", "Confidentiality first". These are italic, not tracked caps, but they're the same habit. |

Testimonials (pending an owner decision, treatment only): A gives an anonymous, unverifiable quote the **largest
type on the page after the hero** (a roughly 40 px maroon italic pull-quote), then three more in a row. That
amplifies exactly the content the owner hasn't approved. If they stay, set them quietly.

## Broken or wrong things

Nothing is hard-broken: 0 bad links, all templates render under `/a/`, and the shortcodes (notice, tabs, accordion,
gallery, slider, image, video, youtube) all render in a `-D` build. Soft defects:

1. **Code blocks use the inline Monokai style** from the shared `hugo.toml` (`background-color:#272822`, inline on
   `<pre>`). A near-black slab on shell paper breaks "printed in one ink". Monokai comment colour on `#272822` fails
   4.5:1, which is the axe "incomplete" on the Trivy post. `assets/css/main.css:459` hard-codes `#272822` too.
2. **Hero crop**: a brown lanai roof beam runs across the top of the team photo
   (`d-home-fold.png`, y=481 to 495). It looks like a scanning artefact. Crop it off.
3. **Images are soft on 2x screens**: the hero srcset tops out at 1,248w for about 1,040 css px; the IT card is
   835 px natural at 757 css px; author portraits are 220 px natural at 188 css px.
4. **Home section 4**: the numeral "4" stacks above the headline with a dead gap. Sections 1 to 3 put the numeral
   in the margin beside the heading.
5. **Footer trace bundle sits off-grid**: it starts at x≈4 px, while everything else starts at the 60 px page margin.
   On `/404.html` the same bundle appears twice in one viewport (in the page, then in the footer).
6. **Mobile post TOC** (`<details>` "On this page") has no disclosure marker. It reads as a label over an empty rule
   (`m-post.png`).
7. **Author page "Written by" list**: when a title wraps, the date drops below it; when it doesn't, the date is
   right-aligned. Two alignments in one list (`d-author-chris.png`).
8. **Author page repeats the role**: the standfirst says "Principal Consultant at KilPen Technical Services", then the
   body opens with "Principal Consultant/Service Provider".
9. **Besley has no ʻokina (U+02BB)**. Any display-size "Oʻahu" falls back to another font. Literata has the glyph.
10. **Copy repeats**: "Family-owned and veteran-founded, since 2016" appears three times on the home page (dateline,
    at-a-glance, footer).
11. **Case is inconsistent**, against DESIGN.md's "sentence case": "What Our Clients Say", "Ready to Talk About Your
    Technology Needs?", "Meet the Team", "Let's Talk About Your IT Needs" sit next to "From the notebook" and "Tell us
    what you need".

## Top 10 changes, ranked by impact

1. **Drop the circuit-trace vocabulary and give A its own mark.** Remove the trace rules with end pads, the trace
   bundle (hero, footer, 404), the ring bullets and the ringed portraits. That is B's concept, and next to B it reads
   as a weaker copy. Replace them with something print-native taken from the wordmark's *stencil*: section numerals
   and the 404 cut as stencil figures (with bridges), rules that break like a stencil bridge, and the KP monogram as
   a printer's mark that closes each article. One motif, owned by A.

2. **Make "printed in one ink" literal so it stops reading as the generic cream editorial.** Use solid-ink reversals:
   print the section 4 call to action and the footer as solid maroon with shell type, and the review strip as a thin
   ink band. Print the photographs in the ink where they're supporting rather than lead (a maroon duotone on blog
   thumbnails and secondary images; full colour stays for the team and truck photos). Add a real masthead line with a
   folio taken from the build date (for example "Field notes, December 2026"). Then think about moving the paper off
   `#F5EBE2` toward an uncoated, slightly cooler stock so it leaves the cream cluster. That's the difference between
   "a periodical" as a mood and as a system.

3. **Fix the blog imagery treatment.** The neon-glow feature art is the opposite of this direction and is
   banned-adjacent (glow). On `/a/blog/`, home section 3 and post headers, either duotone it into the ink (as in
   change 2) or drop thumbnails from the lists and show the image small on the article. Don't open the blog index
   with a 980 px glow panel.

4. **Replace Monokai with theme-token syntax colours.** Add `_default/_markup/render-codeblock.html` that forces
   class-based Chroma output (C already did this), then style `pre` on `--paper-2` with ink and maroon tokens in both
   modes. This fixes the contrast failure and puts the code inside the one-ink idea.

5. **Give service pages a photograph and break the identical opener.** `/it-ops/`, `/technology-consulting/` and
   `/bespoke-services/` have zero photos. Put each service's card photo (`card-*.webp`) in the opener, columns 4 to
   12 bleeding right, with the caption in the margin as on home. Then vary openers by type: service (photo-led),
   people (portraits in the opener), guides and blog (an index-style folio), contact (form up top). Right now every
   inner page is one template with a different title.

6. **Rework home sections 2 and 4.** Section 2: drop the three-up row, set at most one quote at body-plus size with
   the privacy note, and let the owner decide the rest. Section 4: put the numeral in the margin like 1 to 3, and
   make this the solid-ink section from change 2.

7. **Re-order the mobile home so the photograph is in the first screen.** At 390 px the order is headline,
   standfirst, buttons, contents, at-a-glance, then photo at about 1,000 px. Change it to headline, photo with
   caption, standfirst and button, then contents. Drop at-a-glance on mobile (it repeats the dateline).

8. **Keep the maroon in dark mode.** Buttons become salmon (`#F2A79C`) with dark text and headings go shell, so the
   brand colour is gone. Use a lifted maroon fill (around `#A3262F`) with shell text for buttons and the solid-ink
   sections, keep rose for links only, and print section numerals, rules and list marks in the logo red so the page
   still reads as maroon on oxblood.

9. **Clean up copy hierarchy.** Sentence case for every heading: the brief allows tightening headlines, so edit the
   front matter, e.g. "What clients say", "Ready to talk about your technology?", "Meet the team". Say "family-owned
   and veteran-founded" once on home. Remove the duplicate role line on author pages. Cut the small italic labels
   that only restate the obvious ("In these notes", "On this page" stays only where it's a real control).

10. **Photo resolution and crops.** Add 1,600w and 2,080w to the hero and card srcsets, and 2x portraits (440 px).
    Crop the roof beam off the top of the hero (anchor the `Fill` lower, or `object-position`). Align the footer
    mark to the page margin. Add a visible disclosure marker to the mobile TOC. Fix the "Written by" date alignment.
    Add the ʻokina to the Besley subset (or set place names in Literata).

## What to keep

The Besley/Literata pairing and the scale. The 66ch measure and italic standfirsts. The margin column as a reading
device (post meta, TOC, captions). The secure-contact block on `/authors/chris/`, which is the best-designed part of
the site: a ruled two-column table with fingerprints in mono and QR codes framed. The disabled contact form with
dashed fields and a clear note. The accessibility basics, all done right.
