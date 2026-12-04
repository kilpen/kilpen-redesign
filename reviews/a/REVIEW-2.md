# Review 2: Direction A, "Field Notes" (round 2: one ink on grey newsprint, cut with a stencil)

I re-reviewed the **built** site the same way as round 1. `./build.sh a` builds clean, and `tools/linkcheck.py public a`
reports 0 bad links out of 5,808. I served `public/` on :1421 and used agent-browser at 1440x900 and 390x844 in light and
dark mode, checked keyboard focus (including on the solid-maroon sections), the mobile menu and Escape, and ran axe
with WCAG 2.0/2.1/2.2 A+AA tags. Screenshots are in `reviews/a/r2/` (`d-*`, `m-*`, `dark-*`, `d-focus.png`,
`m-menu-open.png`, `m-home-sec4.png`).

## Verdict

This is now a design for KilPen rather than a template. The concept is specific and it is carried everywhere:

- one maroon ink on grey newsprint;
- solid-ink reversals for the review strip, the closing section and the footer;
- supporting photos printed as a maroon duotone, with people and the truck kept in full colour;
- stencil figures in Stardos Stencil (section numbers, counts, list numbers, the 404, drop initials);
- a folio masthead that reads "Field notes, December 2026".

The grey stock moves it decisively out of the cream-editorial cluster. Dropping the circuit traces gives it its own
vocabulary, and the duotone fixes the glowing blog art, so A no longer reads as either B or C. The craft floor
held: axe reports 0 violations on 10 page types in **both** light and dark mode, and the home page weighs about
211 KB excluding photos (54 KB of HTML, CSS and JS plus 157 KB of fonts).

## Scores (round 1 → round 2)

| Axis | R1 | R2 | Note |
|---|---|---|---|
| Distinctiveness | 5 | **8** | One idea (a periodical printed in one ink), held on every page. |
| Typography | 7 | **8** | The stencil figures are the right third voice: figures only, never words. Sentence case is consistent. |
| Layout / composition | 6 | **7** | Openers now differ by page type and the home rhythm varies. Some dead space remains (author page, service-page margin). |
| Use of photography | 5 | **8** | Every service page now opens with its photo. The full-colour vs duotone rule is clear and meaningful, and the hero crop is fixed. |
| Brand fit | 6 | **8** | Maroon reads as the firm's own ink, and the stencil rhymes with the wordmark. Calm and plain. |
| Mobile | 6 | **8** | Photo now sits directly under the headline; section 4 photo sits above the solid block; TOC has a "+" marker. One new bug (code labels). |
| Dark mode | 5 | **8** | Maroon survives: lifted-maroon fills, logo-red figures and rules, rose for links only. Oxblood paper. |
| Accessibility | 8 | **9** | 0 violations light and dark. Focus rings flip to shell on maroon fills. The Monokai contrast issue is gone. |
| Craft / polish | 6 | **7** | Much tighter. A few small misses, listed below. |
| **Distinct from B and C** | 4 | **8** | B is cool drafting film with a trace rail; C is warm paper, kapa cloth and photo-led. A is grey newsprint, solid ink and stencil. The only shared thing is the brand maroon, which is unavoidable. |

## Round-1 top 10: status

| # | Change | Status |
|---|---|---|
| 1 | Drop circuit traces; own motif from the stencil | **Done.** No trace, pad or ring bullet remains. The stencil rule, stencil figures and KP end mark are A's own. Caveat: the rule's bridges are wide enough that it reads as three separate bars (see remaining change 3). |
| 2 | Make "one ink" literal; leave the cream cluster | **Done, well.** Grey `#e4e3dc` stock, solid-ink review strip, section 4 and footer as a "back cover", duotone plates, folio masthead. |
| 3 | Treat the glowing blog art | **Done.** Duotone in lists and post headers; no hero panel on the blog index. |
| 4 | Replace Monokai | **Done.** `render-codeblock.html` forces class-based Chroma and uses token colours in both modes. Axe "incomplete" is gone. |
| 5 | Service pages: photo and varied openers | **Done.** Photo-led service opener; people, index, post, contact and 404 openers all differ. |
| 6 | Home sections 2 and 4 | **Done.** One quote at body-plus size with the privacy note in the margin; section 4 is solid ink with the numeral in the margin. |
| 7 | Mobile: photo in first screen | **Done.** Team photo directly under the headline (at about 380 px). |
| 8 | Dark mode keeps maroon | **Done.** |
| 9 | Copy hygiene | **Mostly done.** Theme and section headings are sentence case; the "family-owned" repeat is cut; the duplicate author role is removed. Body-content buttons such as "Let's Talk About Your IT Needs" and blog/guide titles stay Title Case as written in content. |
| 10 | Resolution and crops | **Done within the limits of the sources.** Hero cropped from the bottom; TOC marker added; footer alignment moot; ʻokina handled by setting place names in Literata. |

## The designer's stated deviations

| Deviation | Accept? | Why |
|---|---|---|
| Sentence case applied in templates (`partials/sc.html`, `render-heading.html`) instead of editing content | **Accept for the preview.** | I checked the output: service, About and home headings come out correctly, with names and initialisms intact ("IT Operations", "Why organizations choose KilPen", "IT & risk audits"). Regex-casing is fragile for future content, though. Note for the refine stage: fix the front matter, then retire the partial. |
| Hero H1 "Information Technology with Aloha" left in Title Case | **Accept.** | It is the firm's tagline, a proper name, and it repeats in the footer as such. |
| Author shown as "Christopher F." via a partial | **Accept.** | It matches the house naming convention. Related content note for the owner: the authors page lists a collaborator as bare **"Chris"** (`content/english/authors/chris-tsp.md`). Under the same convention that should be "Chris R." That is a content decision, not the designer's. |
| Srcsets capped by source sizes | **Accept.** | Verified: hero source 1248x832, truck 1024x1024, IT card 1600x900, portraits 330 px. Retina softness on the hero and portraits now needs larger originals from the owner, not theme work. |
| Its own service captions ("Tickets on one screen, the status of every machine on the other.") | **Accept.** | They describe what is in the frame, add no claims, and follow the caption voice used elsewhere. |
| Footer wordmark on a paper label | **Accept.** | The red "KIL" would vanish on maroon, and the dark-mode logo would too. A paper label is the honest answer and fits the printed metaphor ("a label pasted on the back cover"). |

## New problems

1. **Mobile code blocks: the language label overlaps the code.** `.code__lang` is absolutely positioned top-right
   (`assets/css/main.css:545`). At 390 px, code lines run under it: "bash" sits on top of `noninteractive` and
   `--restart` in the Trivy post (`r2/m-post.png`). Desktop is fine only because the lines are short.
2. **Author page dead band.** On `/authors/chris/` there is about 150 px of empty space between the standfirst and
   "Secure contact", where the removed role paragraph used to be.
3. **The stencil rule reads as three bars, not one stencilled rule.** The bridges are about 8 px gaps in a 5 px bar.
   On the masthead and every section opener it reads like a segmented divider or progress bar, so the stencil reading
   is lost at a glance.
4. **Duotone is uneven.** Light sources (the Technology Consulting card, the Gmail-signature post art) print as a
   washed pink. Dark sources (Bespoke, the Trivy art) print as dense maroon. Side by side in the home two-up the
   plates don't look like the same press run.
5. Minor: the review strip is now a solid maroon band. It is still small and on-concept, but the brief asks for
   "unobtrusive". It is fine at 20 px; don't let it grow.
6. Minor: Stardos Stencil's "4" has spurs either side, so the 404 reads a little like "-4-0-4-" at display size.
   Acceptable, and a glyph trait rather than a theme bug.

## Remaining changes worth making before the owner sees it (ranked, max 6)

1. **Fix the mobile code label overlap.** Give `.code__lang` its own row: make it `position: static`, `display: block`,
   `text-align: right`, and reserve top padding on the `pre`, or drop it on screens narrower than 600 px. This is the
   only visible bug.
2. **Normalise the duotone.** Add a fixed tone curve before the multiply, for example `contrast(1.15) brightness(0.9)`
   or a per-image `--duo-gain` custom property, so light and dark sources print at the same ink density. This matters
   most in the home two-up, where the pair should look like one plate.
3. **Make the stencil rule read as a stencil.** Narrow the bridges to about 3 px, which is closer to the wordmark's
   bridges, and optionally thicken the bar to 6–7 px. The cuts should read as interruptions in one rule, not gaps
   between three.
4. **Close the dead band on author pages.** When the page body is empty, let "Secure contact" follow the standfirst
   directly.
5. **Sentence-case the in-content buttons.** "Let's Talk About Your IT Needs" and siblings come from shortcodes in
   content. Either run the button label through `sc.html` too, or, better, note them in the hand-off list for a
   front-matter and content edit together with the headings.
6. **Hand-off note for the owner (no theme change):** supply larger originals for the hero (at least 2,000 px wide)
   and the portraits (at least 660 px), and decide on "Chris" → "Chris R." on the authors page. Both are blocked on
   content, not design.
