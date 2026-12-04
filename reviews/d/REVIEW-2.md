# Review round 2: Direction D "Survey" (2026-12-03)

Reviewer: critic-d. Rebuilt from `themes/d` into a private folder (`hugo --minify --theme d --baseURL
https://kilpen.dev/d/`), linkcheck, served the build on :1424, and inspected it with agent-browser at 1440×900,
834×1112 and 390×844, in light and dark (OS setting and the in-page toggle). Screenshots are in `reviews/d/r2/`.
Per the owner, I have not penalised photo softness.

## Verdict

**This round fixed the worst problems.** The photographs now bleed off the page edge at real size, and the
services are set as a map legend. The interior pages open on different landforms, and the 404, people and
mobile issues are fixed. The decisive change is the ridgeline. On Home and About it leaves the truck photograph
exactly where the real Koʻolau skyline meets the frame edge (I zoomed both joins and they register). That is
the "this ridge, not a pattern" idea, and no other direction has anything like it.

What still holds D back is that the signature is too faint to carry the site. The ridgeline is a 1.5 px jagged
stroke that reads as a sparkline or seismograph, not a mountain. On a phone it shrinks to an 80 px stub.
Everything around it is still competent and quiet: maroon serif headings over hairline-ruled lists. Taken whole,
the site is now clearly bespoke, but it is understated to a fault, and two layout holes remain on Home and About.

## Scores (round 1 → round 2)

| Criterion | R1 | R2 | Why it moved |
|---|---|---|---|
| Distinctiveness | 5 | **7** | The ridgeline registers with the real Koʻolau, and the legend and five landform bands are new. It's held back by how weak the line is at viewing distance. |
| Typography | 7 | **8** | Small headings are now Libre Franklin semibold and the firm's own headings are sentence case. The title scale is still modest for the brief's "scale contrast". |
| Layout / composition | 5 | **7** | The hero is fixed, the legend replaces the alternating blocks, and the 404 is balanced. Two dead zones remain: under the IT ops photo on Home, and the About right column. |
| Use of photography | 4 | **7** | Every photo is large and bleeds. The team photo is about 60% of the width, and the truck photo is 928 px and bleeds left. |
| Brand fit | 6 | **7** | Stencil bridges on the index lines, ridgeline and scale bar tie back to the wordmark. It's subtle enough that most visitors won't notice. |
| Mobile | 6 | **7** | One rule for how photos bleed, the title bands no longer stop short of the edge, no sideways scroll, and the menu is clean. The ridgeline almost disappears at 390. |
| Dark mode | 8 | **8** | Coherent, one logo per mode, and the toggle works and persists. Maroon still almost vanishes from type in dark. |
| Accessibility | 8 | **9** | axe 4.12: **0 violations** on 11 pages × 2 modes plus mobile home. Visible focus, the menu is now plain group labels, and the toggle is announced as "Switch to Dark mode". |
| Craft / polish | 7 | **8** | 0 bad links out of 4,866, clean build, copy moved to `data/sheet.toml`. One new visual glitch on Contact (below). |
| Distinct from A–C | 6 | **7** | The ridgeline and the white survey sheet set it apart. The left-title, right-photo openers still resemble A and C. |

## Round-1 top-10: status

| # | Round-1 item | Status |
|---|---|---|
| 1 | Photography big, no mat on every image | **Done.** The hero plate is 60% wide and bleeds right, framed on three sides. The truck photo bleeds left at 928 px. Service photos bleed right. |
| 2 | Contour must read as *this* ridge | **Done in concept, weak in execution.** The skyline is traced from the photo, and the line registers at the frame edge on Home (exits right) and About (enters left). At 1.5 px it reads as a sparkline. See new #1. |
| 3 | Replace the identical title band; fix truncation | **Done.** Crest for Home, People and 404; knife ridges for services; mouths for guides; plain for blog; coast line for contact; ticked edge only for articles. The truncation is fixed at 390 and 834. The plain and mouths bands read as loose doodles (new #6). |
| 4 | Services as a legend, not alternation | **Done.** Three ruled rows with line samples, two-column bullets and one photo. The kept and dashed samples are hard to tell apart (new #3). |
| 5 | Fix the 1440 hero; move the label onto the relief | **Mostly done.** The dead middle is gone and "Koʻolau Range" now sits on the crest. Lines cross the label's baseline, and the h1 is still about 5 rem (new #5). |
| 6 | Bring in a brand cue | **Done, quietly.** Stencil bridges on the index lines, ridgeline, legend sample and scale bar. |
| 7 | Unify casing; heavier small headings | **Done.** Article titles stay as written, which is a defensible choice. |
| 8 | Cut weight | **Done.** Measured in a fresh browser: home 257 KB uncompressed without photos in light mode, 251 KB in dark, about 170 KB gzipped. One logo per mode; crest.svg is 19 KB. |
| 9 | People pages: equal principals; fix duplicates | **Done.** Equal discs, the duplicate h2 and role line are gone, and Elmer's email comes from content. |
| 10 | 404, mobile bleed, toggle name, menu semantics | **Done.** The 404 lists its links on the unsurveyed side. One mobile bleed rule. The toggle reads "Dark"/"Light", swaps the logo and persists in localStorage. The menu groups are plain labels. |

## New and remaining problems

1. **Contact, 1440: stray coast fragment under "Book now".** Two short concentric arcs hang just below the header
   button (top right, y ≈ 105–115). They're the top of the `band-coast` mask poking through. It reads like a
   rendering smudge. Clip the band to its own header box. (`r2/contact-1440.png`)
2. **Home services, 1440: about 650 px of empty paper under the IT ops photo.** The photo is about 590 × 520 and
   the legend beside it runs about 1,180 px tall, so the left half is blank from the photo's foot to the
   testimonials. (`r2/home-1440.png`, second screen)
3. **About, 1440: the right column is empty** from the second pointer down to the footer, about 1,100 px of paper
   beside the prose.
4. **The ridgeline reads as a chart line.** On Home it's a thin, noisy polyline that dips and rises over
   empty paper, with about 300 px of nothing between it and "Ready to talk". On mobile (Home and About 390) it's an
   80 px squiggle to the left of the photo. A first-time visitor won't see a mountain.
5. **The legend's line samples are hard to tell apart.** "Kept" (solid with a stencil bridge) reads as two long
   dashes, and "planned" (dashed) as six short ones. At a glance, and especially on mobile, the first two look
   the same. A legend only works if its symbols are distinct.
6. **The blog and guides bands read as doodles.** The plain-with-tuff-cones band is a few loose loops and the
   valley mouths are sparse verticals. Without index/intermediate contrast they look like hand-drawn squiggles,
   not contours.
7. **The hero label sits on a line through its baseline.** "K O ʻ O L A U  R A N G E" has an intermediate line
   running through the bottom of the letters, so it looks underscored or struck through.
8. **Knowledge share rows:** the right-hand column says "How To" on every row of the home list and blog index.
   It's a column of identical words.
9. The footer still says **©2025** (config, not theme; flag to coordinator). The footer nav is a 9-link column
   that makes the sea panel tall on desktop.

No invented claims. All theme copy is in `themes/d/data/sheet.toml` and is factual (facts from About and the old
site, captions, alt text, station data). The round-1 invented contact and about pointer descriptions are gone.
Testimonials are present.

## Top 10 for the final round (ranked)

1. **Make the ridgeline unmistakably a ridge.** Draw it at 2–2.5 px in `--contour-strong`, with two or three
   fainter echo contours below it (offset 6–10 px, half strength), so it reads as the top of a landform, not a
   data line. Smooth the noise outside the photo (the traced part can stay jagged). On Home, set the closing
   heading directly under the line's lowest dip, so line and CTA form one block and the 300 px gap goes. On
   mobile, run the drawn ridgeline across the full width *above* the truck photo, entering the frame at the real
   skyline, instead of the 80 px stub at its side.
2. **Fill the hole under the IT ops photo on Home.** Either make the photo `position: sticky` beside the legend,
   or let it run the full height of the legend (`object-fit: cover`, crop on Christopher F. and the status
   screens), or move it above the legend as a wide bleed. Don't leave 650 px of blank paper in the middle of the
   home page.
3. **Make the legend symbols distinct.** Kept: one continuous 3 px line with a single stencil bridge. Planned:
   1.5 px, long dashes with wide gaps. One-off: dotted with the point. Draw each sample 120 px+ and check them
   side by side at 390. Optionally add a hairline legend key line ("Line work:") only if it stays true to the
   no-eyebrow rule.
4. **Fix the Contact header smudge.** Clip `.relief--band` for `band-coast` to `.head` (`overflow: hidden` on the
   header plus an explicit top offset) so nothing renders under the nav. Check every band at 1440, 834 and 390
   for slivers at the top edge.
5. **Clear the hero label and push the title.** Give the "Koʻolau Range" text a paper-coloured halo (SVG
   `paint-order: stroke` with a 4 px `--paper` stroke) so lines stop at the letters. Raise the h1 to about
   6–6.5 rem at 1440 so there's real scale contrast with the 60% plate.
6. **Give the blog and guides bands index/intermediate contrast.** Every fifth line at full strength with stencil
   bridges, the rest at half, the same as the crest. Increase density on `band-plain` and `band-mouths` until they
   read as terrain, not loops.
7. **Use the About right column.** Make the pointers block sticky, or end the column after the truck photo and
   let the prose widen to the 66ch measure. Today it's a long empty gutter beside text set narrower than it needs
   to be.
8. **Bring maroon back in dark mode.** Titles go cream in dark, so the brand colour is left only on buttons. Set
   h1/h2 in `--maroon-ink` (#F2ABA4) or a warmer rose that still passes 4.5:1, so dark mode is recognisably KilPen.
9. **Make the Knowledge share right column informative.** Drop the repeated "How To", or show it only when the
   category varies. Use the column for the author or "Guide" / "Article" when guides are mixed in, or remove it
   and let titles run wider.
10. **Tighten the footer.** Set the nav in three short columns (Company, Services, Elsewhere) so the sea panel
    shrinks by about 150 px on desktop. Ask the coordinator to fix the copyright year in config.
