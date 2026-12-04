# Review: Direction D "Survey" (2026-12-03)

Reviewer: critic-d (cold read). I built it from `themes/d` with
`hugo --minify --theme d --baseURL https://kilpen.dev/d/`, served the built output on :1424 and inspected it with
agent-browser at 1440×900, 834×1112 and 390×844, in light and dark. I also built it with `--buildDrafts` to exercise
the shortcode test page (`pages/elements.md`). The screenshots are in this folder.

## Verdict

**It's a considered, honest, well-engineered design. It is not yet a memorable one.** The contour-line idea is the
right kind of idea: specific to Oʻahu and drawn for this site, with the honesty rule and the footer coastline,
scale bar and station mark carrying it through. The footer is the best single moment of all the directions I've
seen. But the problem a visitor sees is bigger than any of that. Maroon topographic lines behind a serif headline
is one of the most common "outdoor brand" and SaaS hero backgrounds on the web, and the care that went into it
(a real relief, honest labels, different crops per section) doesn't show at viewing distance. On the interior
pages the motif becomes one zig-zag band that looks identical on every page. Everything below the hero is a
competent, quiet editorial layout (hairline rules, a serif over a gothic, ruled lists) that could belong to any
consultancy. The photography is framed small, like snapshots on a pinboard, when the brief asks for it "big and
cropped with intent". So it reads as bespoke in its details and as a tasteful template at a glance. It isn't AI
slop, but it lands close to the outdoor-brand cliché it says it avoids.

| Criterion | Score /10 | Note |
|---|---|---|
| Distinctiveness | 5 | The motif is specific in intent but generic in appearance (stock topo pattern). Below the hero it's an anonymous editorial layout. |
| Typography | 7 | Old Standard TT with Libre Franklin is a real pairing with a reason, and the roman/italic lettering rule is applied with discipline. The single weight goes thin at h3 sizes, and Title Case content headings break the stated sentence-case rule. |
| Layout / composition | 5 | The hero leaves a dead column in the middle with a small plate. The service legend still reads as image, text, image, text. The 404 is about 45% blank. The about page's right column empties after the first screen. |
| Use of photography | 4 | Every photo is a matted, 1 px-framed "plate", like a pinboard snapshot. The team photo is about 620 px wide and the truck about 512 px. The best brand photo (truck, circuit wrap, Koʻolau) is a thumbnail at the bottom of home. |
| Brand fit | 6 | It's calm, plain and Hawaiʻi through restraint, as the brief asks. Maroon is used well, but the circuit-trace and stencil cues from the brief aren't used at all. |
| Mobile | 6 | The menu works and the type sizes are good. The plates "bleed" off the right edge at mismatched offsets, and the page-title band stops short of the right edge on several pages at phone and tablet widths. |
| Dark mode | 8 | "Night sheet" is coherent and the contour and photo plates hold up. Titles go cream, so maroon almost disappears in dark. |
| Accessibility | 8 | axe 4.12 (wcag2a/aa, 21aa, 22aa) reports **0 violations** on 11 pages in both modes. Focus is a visible 2 px outline, there's a skip link, and Escape closes the menu. Minor issues are listed below. |
| Craft / polish | 7 | Clean build, 0 bad links out of 5,170, responsive images, class-based Chroma, a live Honolulu clock. A few real bugs remain (below). |
| Distinct from A–C | 6 | The motif and the white sheet are distinct. The hero composition (title left, the same team photo right, same copy) and maroon serif on light paper overlap heavily with A and C. In a thumbnail row it's "the one with the contour lines", and nothing else. |

## Banned-pattern audit

- **Centred hero / gradient / darkened photo:** none. The hero is left-aligned on white with the photo at its
  natural colour. Pass.
- **Gradients, glass, glow, mesh, noise:** none visible. The CSS uses linear-gradient only as a mask. Pass.
- **Three identical cards:** avoided in form. The legend is one wide entry and two unequal ones with different
  line samples. In practice each entry is the same unit (framed photo, roman title, italic line, ⊙ bullets,
  "About X" link), and the sequence image-left, image-left-top, image-right reads as the **alternating
  image/text blocks** the brief warns about. Borderline.
- **Emoji / generic line icons:** the secure-contact row on the people cards (`/authors/`, Christopher's card:
  ✕ SimpleX, paper-plane Telegram, Session, key PGP key, upload "Send files") uses generic line glyphs. The brief
  requires this row and every glyph is labelled, so it's acceptable, but they're the Lucide-style look. Every list
  everywhere uses the same ⊙ bullet; that's fine as a survey-station cue.
- **Banned fonts:** none. Pass.
- **Pills / big radius / shadows:** none. Pass.
- **Logo strips, fake stats, stock phrases:** none invented. The hero trust strip ("Veteran-founded · Family-owned
  since 2016 · Nonprofit and mission-driven focus · Confidentiality first") is copied from the live site's
  `layouts/index.html` and supported by `about/_index.md`. Pass.
- **Everything centred / same rhythm:** no. Section rhythm does vary. Pass.
- **Scroll fade-ups:** none (no IntersectionObserver in the JS). Pass.
- **Spaced all-caps label:** "KOʻOLAU RANGE" (home hero) and "LIMIT OF SURVEY" (404) are exactly the
  tracked-caps eyebrow that reads as template chrome. The map-lettering rationale is real, but at 1440 the
  home one sits above the h1 exactly where an eyebrow goes, and at 834 it floats centred over the title.

### Copy the designer added (not in `content/`)

None of it invents claims, but it is hard-coded in templates rather than in content, so Christopher F. can't edit it:
- `layouts/index.html`: the trust strip (from the old template), the caption "At work on the lanai.", and the
  services standfirst "Enterprise-quality solutions at nonprofit-friendly terms…" (lifted from About).
- `layouts/contact/list.html`: "Book an appointment / Prefer to talk it through?…" and "Confidentiality first /
  Sensitive matter? Every inquiry is handled with discretion from the very first message." The second is a new
  service promise, if a mild one.
- `layouts/about/list.html`: "Get to know the people who make IT with Aloha happen." and "Tell us about your
  mission and your technology challenges."
- Footer: "Open water from Honolulu to California", the 0–2,400 mi scale bar, and "Relief drawn for this site,
  after the Koʻolau. Not for navigation." These are true and correctly hedged.
- Captions "Christopher F., Elmer and Koa below the Koʻolau." follow the names convention. Good.

Testimonials: **present** (home "What our clients say", the four quotes from `sections/testimonial.md`, set as
italic remarks on the tint panel). That's correct per the owner.

## Broken or wrong

1. **The page-title relief band stops short of the right edge** at phone and tablet widths. The mobile mask is a
   fixed 1200 px wide, offset by `--crop-s = 160 + 2x`, so any section where `offset + viewport > 1200` ends in a
   hard vertical cut: contact at 390 (`contact-390.png`, ends about 320 px) and blog at 834 (`blog-834-band.png`,
   ends about 680 px). At 834 that includes guides, contact and the default/pages sections too. Fix: repeat the
   mask (`mask-repeat: repeat-x`), or clamp the offset to `1200 − 100vw`.
2. **Both logos download on every page**: `logo.png` (37 KB) and `logo-darkmode.png` (31 KB), in the header *and*
   the footer, with CSS hiding one. Use `<picture><source media="(prefers-color-scheme: dark)">` (plus the toggle
   class), or one SVG. That's 68 KB of the page budget.
3. **Page weight.** Without photos the home page is **322 KB raw** and about **220 KB gzipped** (HTML 16, CSS 40,
   JS 3, fonts 107, relief SVGs 84, logos 68). Over GitHub Pages gzip that's under the 300 KB limit, but
   DESIGN.md's "about 290 KB uncompressed" is wrong, and `ridge.svg` (63 KB) plus the doubled logo are the fat.
4. **Duplicate srcset descriptor** on the consulting image: `card-consulting_hu_33e0…webp 1200w` appears twice
   (the source is 1200 px wide, so the "1600w" step collapsed). That makes the srcset invalid HTML. Dedupe the
   widths ≥ the source width in the image partial.
5. **Mobile home plates bleed off at inconsistent offsets.** The team plate's right frame edge is cut, the
   consulting plate is indented about 70 px from the left *and* cut on the right, and IT ops bleeds from x=0. On
   one page that reads as misalignment, not intent (`home-390.png`).
6. **Mobile menu semantics.** "About" and "Services" become `button [expanded=true, disabled]` inside the open
   sheet. A screen reader announces "About, button, expanded, dimmed" over plain labels. Render them as group
   labels (`<p>` or a heading plus a `<ul aria-label>`) when the sheet is open.
7. **The "Night sheet" / "Day sheet" toggle label** is the theme's own jargon. A non-technical client won't know
   it switches dark mode. Use "Dark" / "Light" (with `aria-pressed`).
8. **Sentence-case rule broken.** Page titles go through `sc.html`, but every body heading comes from content in
   Title Case ("Is This Right for You?", "What We Provide", "Our Focus", "Ready to Talk?"), as do blog and guide
   titles in lists and footer links ("Tech Consulting", "Bespoke Services"). The result is a visible mix of two
   systems on one page (`service-1440.png`, `about-1440.png`).
9. **Redundant stacked headings:** `/authors/` opens with h1 "Meet the team" and then h2 "The people behind
   KilPen". `/authors/chris/` repeats the role twice ("Principal Consultant at KilPen Technical Services" in the
   italic, then "Principal Consultant/Service Provider" as the first body line).
10. **404 at 1440:** the left half has the relief and links, and the right 45% of the screen is empty paper. It
    fits the concept, but on a 1920 screen it looks like a layout that failed to load.
11. Footer "©2025" (config copyright string; it's 2026). Not the designer's bug, but it's on every page.
12. The axe "incomplete" contrast items (95 nodes on home) are all text over masked relief or tint that axe can't
    resolve. I spot-checked them and none fail, but on home at 1440 index contour lines run **through** the
    trust-strip text ("Nonprofit and mission-driven focus") and behind the h1 and standfirst. The mask thinning
    isn't enough there.

Things that work and need no change: a clean build, 0 bad links out of 5,170 checked; every content type renders,
including all eleven shortcodes on the drafts test page (tabs, accordion, notice, gallery, slider, image, video,
youtube, toc, button); the `secure_contact` station-data table with QR codes; the disabled form with the one-line
note and Turnstile hook kept; noindex on every page including 404; the review strip; the 404 `<base>` working
under `/d/`; the live Honolulu clock on contact; the skip link and Escape-to-close.

## Ten highest-impact changes (ranked)

1. **Make the photography the plate, not a snapshot on the plate.** The brief says "use it boldly". On home, run
   the team photo at least 60% of the sheet width (about 860 px at 1440), bleeding to the right edge with the
   hairline frame on the inside edge only. Then run the Cybertruck photo **full width** as the closing plate
   (the real Koʻolau is the payoff of the whole contour idea) with the "Ready to talk" note set *on* the sheet
   beside or below it, not in a boxed card. Drop the 8 px mat plus frame on every image; keep the frame for the
   one hero plate.
2. **Make the contour read as *this* ridge, not a topo pattern.** Right now nothing tells the eye this is the
   Koʻolau. Put the drawing and the truck photo in direct dialogue: on About (and on home if the truck goes full
   width), register the relief so its crest line traces the actual ridgeline in the photo, continuing out of the
   photo's edge onto the paper. That one move turns a background texture into the site's signature.
3. **Replace the identical interior title band.** Every interior page has the same 172 px strip of dense zig-zag
   intermediates. Give each section a genuinely different landform and density (blog: the coastal plain and tuff
   cones, sparse; guides: a valley; services: the pali), or drop the band on long-read pages and keep one index
   line plus the neatline ticks. Also fix the mobile and tablet truncation (Broken #1).
4. **Break the service legend out of image/text alternation.** Make the legend look like a legend: three rows on
   one ruled grid, each led by its line sample at a large size (solid, dashed, dotted-with-point drawn as real
   strokes across a column), title and italic remark, then bullets. Keep at most one photo, IT ops at large size,
   and move the consulting and bespoke photos to their service pages, where they already appear.
5. **Fix the hero composition at 1440.** There's about 300 px of dead middle between the title column and the
   plate. Either widen the plate into it (see #1) or push the h1 to about 6.5–7rem so the title owns the left
   half. Move "Koʻolau Range" onto the relief itself (along the crest, where the drawing puts the ridge) so it
   doesn't sit as an eyebrow over the h1, and thin or stop the contours under the trust strip.
6. **Bring in the brand's own cues.** The brief names the Cybertruck's circuit-trace and the wordmark's stencil
   texture as distinctive cues, and D uses neither. One quiet bridge would do: render the station and route marks
   (the footer scale bar, the legend's line samples) with the wrap's trace geometry, or set the
   `--maroon` contour index lines with stencil breaks. Without one, D is a nice map site that could be anyone's.
7. **Unify the casing and heading system.** Apply `sc.html` to h2/h3 from content (render hook) and to list
   titles and footer links, or drop the sentence-case claim. Also use a heavier optical setting at h3 and below:
   Old Standard 400 at 1.25rem reads spindly (the IT ops/consulting h3s and the guide list titles). Libre
   Franklin semibold for small headings would hold the hierarchy.
8. **Cut the weight.** Use `<picture>` for the logo (saves 31–68 KB per page). Simplify `ridge.svg`: Douglas-Peucker
   at about 0.5 px plus coordinate rounding should halve its 63 KB. Correct the DESIGN.md weight figure.
9. **People pages: give Elmer and the collaborators presence.** Elmer's card is a disc, a name and one LinkedIn
   link, next to Christopher's full icon row, so the pair looks lopsided. Set both principals as large discs
   (Christopher F. and Elmer at equal weight) with one line of real bio each from content, and remove the
   duplicate h1/h2 and the duplicated role line on the person page.
10. **Finish the 404 and mobile edge cases.** On 404, put the links (or the "Limit of survey" label and a short
    station note) in the unsurveyed half so the screen is balanced. On mobile, choose one bleed rule for plates
    (all bleed right from the text margin, frame open on the bleed side) and apply it to every plate. Rename
    "Night sheet" to "Dark" and fix the disabled-button group labels in the open menu.
