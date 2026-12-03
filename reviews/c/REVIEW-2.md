# Review 2: Direction C, "Island Modern" (round 2)

Re-reviewed 2026-12-03 from the built output. `./build.sh c` ran clean, and `tools/linkcheck.py public c` checked 5839 links with 0 bad.
I served `public/` on :1423 and used agent-browser at 1440×900 and 390×844, light and dark, with keyboard and axe. Screenshots are in `reviews/c/r2/`.
To see the 404 page I served a temporary copy of the build (outside the repo) with its absolute `https://kilpen.dev/c/` URLs rewritten to localhost, and loaded it at a nested path (`/c/x/y/`).
Following the coordinator's decision, the motif is judged as a kapa print, not a circuit trace.

## Verdict

**It is now a real direction.** The maroon kapa "cloth" laid on the corner of each photograph is a specific, repeatable idea. It is visible from the first
screen, carries the headline, the service taglines, the closing call to action and the 404, and turns the logo's maroon into a surface instead of a button colour.
The services section no longer reads as three cards, and dark mode, code blocks and keyboard handling are fixed. What's left is finishing work on a few pages
(People, About on mobile, one crop), not a problem with the concept.

| Criterion | R1 | R2 | Note |
|---|---|---|---|
| Distinctiveness | 4 | **7** | The cloth + kapa band is ownable. The type is still the familiar cream-and-serif look, but the print makes it KilPen's |
| Typography | 7 | **7** | Same good pairing; sentence-like article facts are better; the home statement is oversized on mobile |
| Layout / composition | 5 | **7** | Hero, services, closing, service pages, About, contact and 404 each have their own structure; People and the index pages are still plain |
| Use of photography | 6 | **7** | Full-fold hero, no beam bar, truck photo used twice; the closing cloth now hides half of Koa |
| Brand fit | 5 | **7** | Maroon finally has presence; the aloha-shirt print reads as island without cliché |
| Mobile | 7 | **7** | Cloth overlaps the photo on phones too; TOC folds; but the home statement runs 8 display lines and About starts with photo + caption before its title |
| Dark mode | 5 | **8** | Footer and Bespoke card now separate from the page; cloth identical in both modes; code blocks readable |
| Accessibility | 7 | **8** | axe: 0 violations on 9 pages × 2 modes (only "incomplete" checks for text over the print; I measured 6.2:1 worst case). Escape closes the menu and returns focus; tables are labelled focusable regions |
| Craft / polish | 6 | **7** | Most R1 seams fixed; a handful of new small ones (below) |

## Round-1 top 10: what was addressed

| # | R1 change | Status |
|---|---|---|
| 1 | Brand texture motif | **Addressed** (as kapa print per coordinator). Band under the home statement, index titles and footer; cloth panels on photos. Clearly visible, no longer a dotted rule |
| 2 | Hero: photo is the page, text block on lower-left | **Addressed.** Full-fold photo bleeding right, cloth on the lower-left hanging below it, beam cropped out, no dead column |
| 3 | Break the services' shared anatomy | **Addressed.** IT Ops = wide photo + ruled five-point strip; Consulting = typographic sand band, no photo; Bespoke = full-width night photo with a card over it. "More about …" links replace "Learn More" |
| 4 | Testimonials section | **Addressed.** No heading or grid; one plain italic quote after each service, attributed as written |
| 5 | Invented copy / alts | **Mostly addressed.** "Not on the helpdesk" and the hero caption are gone, the hero alt no longer claims who is pictured, alts say "Christopher F.". The remaining "And Koa, the office Rottweiler." matches the brief. Two alts are inaccurate (see new problems) |
| 6 | Different interior layouts | **Mostly addressed.** Service pages, About (sticky photo, overlapping text), Contact (form first) and 404 now differ. Blog/guides indexes use a split head; People and author pages still open title-first |
| 7 | Theme the code blocks | **Addressed.** Token-based light/dark highlighting, axe clean on the code-heavy post in both modes |
| 8 | Dark-mode surfaces | **Addressed.** Footer, Bespoke card and Consulting band all separate from the page |
| 9 | Photo discipline | **Addressed.** Truck photo on home closing and About only; services close with their own content; 404 uses a ridge crop |
| 10 | Seams | **Addressed.** Escape + focus return, principals on one baseline with a rule between, no duplicate CTA, focusable labelled tables, sticky "On this page" rail (fold-open on mobile) and "More in" after the article, 404 works at any depth via absolute URLs |

## Designer's stated limits: do I accept them?

- **Hero cloth covers part of the left-most person.** **Accept.** Her face and shoulders stay clear, the other three are untouched, and it's the cost of the
  composition that finally works. Don't shrink the cloth to fix it.
- **Title Case headings come from content.** **Accept.** The theme shouldn't rewrite the owner's copy. Flag to Christopher F. as an optional content edit
  (sentence case would suit this direction better).
- **Fourth testimonial not shown.** **Accept.** Three services, three quotes is the right rhythm, and the flag can turn all of them off. Christopher F. should
  know one quote in `sections/testimonial.md` is silently dropped.
- **404 ridge crop.** **Accept.** It is no longer upscaled, and it is only slightly soft at 1440. The "drifted out to sea" line over a mountain photo is a small mismatch,
  but it doesn't need fixing.

## New problems

1. **The closing cloth covers Koa.** At 1440 the cloth panel starts at about x = 784 and hides roughly half of the dog, the one named "character" in the brief.
   On mobile the cloth sits below the photo, so the dog is fine there.
2. **Home statement too big on mobile.** At 390 px the About first sentence is set in display size and runs 8 lines (≈ 450 px). It dominates the second screen.
3. **People page is now the plainest page on the site.** It has no photography and no cloth, and "And Koa, the office Rottweiler." sits alone as an orphan line between
   the principals and the collaborators.
4. **About on mobile starts with the photo and its caption, then the breadcrumb and H1.** Every other page states its title first, and the caption above
   the title reads like a leftover.
5. **Small accuracy and consistency slips:**
   - The truck-photo alt says both men wear "maroon aloha shirts" and that Koa sits "between them". In the photo Elmer's shirt is blue and Koa is beside Elmer.
   - The 404 page shows a "Home" item in the desktop nav that no other page has.
   - The post's "On this page" rail skips its first section, "What we're building". That heading has no id (likely from the content), so check it.
   - The small maroon "Technology Consulting" label above the Consulting band is an eyebrow, which DESIGN says the site doesn't use.

## Remaining changes worth making before the owner sees it (ranked, max 6)

1. **Uncover Koa.** In the closing block, move the cloth so it clears the dog. For example, anchor it lower and further right so it hangs off the photo's
   bottom-right edge, or set `object-position` so the group sits left of the panel. Check at 1280, 1440 and 1920.
2. **Scale the home statement down on phones.** Use `--t2` (or ~1.6 rem) below 40 rem so it runs 4–5 lines, not 8.
3. **Give the People page one cloth/photo moment.** For example, a tight crop of Koa from the truck photo with the Koa line on a small cloth label. Or drop the
   orphan line into the principals' rule area as a caption. As it stands the page looks unfinished next to the rest.
4. **Put About's title first on mobile.** Breadcrumb + H1 + lede, then the photo with its caption (or the H1 on a cloth over the photo, as the service pages do).
5. **Fix the two inaccurate alts and the 404 "Home" nav item.** Describe Elmer's blue shirt and Koa beside Elmer. Hide "Home" on desktop as on every other page.
6. **Drop the "Technology Consulting" eyebrow.** Let the large tagline carry the band and put the service name in the "More about Technology Consulting" link
   (already there), or set the name as the heading and the tagline beneath it.
