# Direction D "Survey": review, round 3 (final)

Reviewer: critic-d, 2026-12-03. Built cold into a private tmp folder (`hugo --minify --theme d`, subpath `/d/`), served
locally on 1424, checked with agent-browser at 1440×900, 834 and 390×844 in light and dark, with axe 4.12. Low-res
photos are accepted by the owner and are not scored. Screenshots are in `reviews/d/r3/`.

## Verdict

**Ready to show the owner next to A–C and E/F.** Round 3 fixed every item on my round-2 top 10. The idea now carries
the site, as it was meant to: a white survey sheet, a contour relief per section, a legend, and a ridgeline traced
from the Koʻolau in the truck photo. On mobile, the truck photo is cut along the real skyline with the maroon ridge
line on top. That is the most memorable single moment in this direction, and it holds at 834 too. What's left is
polish, not structure.

## Scores (round 1 → round 2 → round 3)

| Criterion | R1 | R2 | R3 | Why it moved |
|---|---|---|---|---|
| Distinctiveness | 5 | 7 | **8** | The ridgeline now reads as a landform: a heavier line with three echo contours. Mobile cuts the photo to the skyline. |
| Typography | 7 | 8 | **8** | The hero h1 is about 6rem with a halo behind the Koʻolau label. It's still one weight of Old Standard, so display contrast comes from size alone. |
| Layout / composition | 5 | 7 | **8** | The 650 px hole under the IT ops photo is gone: a ~1040 px bleed-left photo with copy at its right. The About right column is used. Only Testimonials still has a dead left column. |
| Use of photography | 4 | 7 | **8** | Every photo bleeds with one rule. The skyline cut on mobile and tablet uses the photo as part of the map. |
| Brand fit | 6 | 7 | **8** | Rose/maroon titles in dark and stencil bridges in the legend samples. The ridgeline ties the truck photo to the site. |
| Mobile | 6 | 7 | **8** | Full-width ridgeline, skyline-clipped photos, no sideways scroll on 5 pages checked, clean menu. The 3-column footer is cramped at 390. |
| Dark mode | 8 | 8 | **9** | Titles are rose (#F2ABA4), so maroon survives in dark. The dark logo swaps in, and the toggle persists across reloads. |
| Accessibility | 8 | 9 | **9** | axe: **0 violations** on 11 pages × light/dark at 1440, plus / and /contact/ at 390 in both modes. The dropdown and menu keyboard behaviour is correct. |
| Craft / polish | 7 | 8 | **9** | 0 bad links of 4,728, clean build, ©2026, the Contact smudge is gone, the legend samples are distinct. |
| Distinct from A–C | 6 | 7 | **8** | The ridgeline and the skyline-cut photo are unique to D. The maroon title plus photo opener is still structurally close to A and C. |

## Round-2 top 10: status

| # | Item | Status |
|---|---|---|
| 1 | Ridgeline unmistakable (heavier, echoes, closer to CTA, full width on mobile) | **Done.** A 2.25 px line with three echo contours reads as a ridge. "Ready to talk" sits right under it beside the truck photo. Full width on mobile, where the photo is clipped to it. |
| 2 | Fill the 650 px hole under the IT ops photo | **Done.** The photo is now a ~1040 px bleed-left image above the legend, with the services line at its right. |
| 3 | Distinct legend line samples | **Done.** Thick solid with a stencil bridge, dashed, and dotted with a point. They read as three different map symbols. |
| 4 | Contact header smudge | **Done.** The coast band is clean under "Book now" (checked zoomed). |
| 5 | Label halo plus bigger h1 | **Done.** The h1 is about 6rem and the Koʻolau label has a halo on the crest. At 390 the crest lines are still busy near the label (minor). |
| 6 | Blog/guides bands with contrast | **Done.** The blog (plain/cones) and guides (river mouths) bands are denser and read as terrain. |
| 7 | Use the About right column | **Done.** The truck photo is top right, with the ridgeline registered to its skyline. There are "Meet the team" and "Start a conversation" pointers beside the wider prose. |
| 8 | Maroon/rose titles in dark | **Done.** h1 rgb(242,171,164). |
| 9 | Knowledge share "How To" column | **Done.** No "How To" column on the home list or the blog index. |
| 10 | Footer in 3 columns plus ©2025 | **Done on desktop.** About / Services / Also, with GitHub and LinkedIn in the bottom bar and ©2026. It's cramped at 390 (see below). |

## Checks

- Build: clean. Link check: 4,728 links, 0 bad.
- Desktop dropdown: clicking or pressing Enter on Services opens it, and Tab moves into the items with a visible 2 px
  outline. Escape closes it and returns focus to the button (`aria-expanded` updates).
- Mobile menu: plain links, Book now, and "Switch to Dark mode". Escape returns focus to Menu.
- Toggle: light shows `logo.png` on #FCFCF8. Dark sets `data-theme=dark`, shows `logo-darkmode.png` on
  rgb(26,21,19), and persists after reload. Switching back to light restores everything.
- Home weight (fresh sessions, transferred, excluding the webp/jpg photos): **260 KB light, 254 KB dark**. That's
  under the 300 KB budget, with ~19 KB of HTML. It includes the logo PNG (38/32 KB) and favicon (23 KB). Gzipped
  static total is about 195 KB. DESIGN.md says ~236 KB; the measured figure is slightly higher but within budget.
- Photo bytes on the home page: 214 KB (not scored).

## Remaining issues (ranked)

1. **The mobile footer is cramped.** At 390 the three columns squeeze "Tech consulting", "Make a payment" and
   "Bespoke services" onto two lines each. Use two columns, or stack About above Services + Also, below ~480 px.
2. **The desktop truck photo stays rectangular.** The skyline cut is the best idea in D, but it only appears on
   mobile and tablet. On desktop Home and About the ridgeline meets a plain rectangle. Clip it there too (or at
   least on About, where the line already registers).
3. **The Testimonials section has an empty left column** below its intro on desktop. Let the quotes start under the
   intro, or put the first quote in that column.
4. **Display type is a single weight.** Old Standard TT at 400 carries every title, so hierarchy comes from size
   alone. A heavier cut or a different optical size for the h1 would add the scale contrast the brief asks for.
5. **The hero crest lines are busy at 390** around the Koʻolau label. Thin them, or drop one contour at small sizes.
6. **The opener shares structure with A and C** (maroon headline left, photo right). The relief and ridgeline make
   it D's own, but side by side the first fold is the least distinctive part.
7. **Article titles are Title Case** while firm headings are sentence case. This is accepted as content, but worth a
   one-line decision.
8. **The DESIGN.md weight figure** (~236 KB) is lower than measured (254–260 KB). Update it so the owner sees a true
   number.

No banned patterns. No invented claims: theme copy in `data/sheet.toml` is factual, and testimonials are the real
ones.

## If D is picked: what I'd refine

1. Use the skyline-clipped truck photo on desktop as well, so the signature is the same at every size.
2. Mobile footer: two columns or a stacked layout below ~480 px.
3. Testimonials layout: no dead column; one quote per sheet "station".
4. A second display weight or optical size for the h1 and section titles.
5. Swap in the owner's higher-resolution photos when available. The bleed and clip rules already suit larger
   sources.
6. Keep the weight honest: budget about 260 KB now, so watch new relief SVGs (crest.svg is already 19 KB). The logo
   PNG could become a smaller webp/avif or an SVG trace.
