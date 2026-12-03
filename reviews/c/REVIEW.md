# Review: Direction C, "Island Modern" (the lanai)

Reviewed 2026-12-03 against `docs/BRIEF.md` and `themes/c/DESIGN.md`. I built it with `./build.sh c` (clean, no warnings) and served the built
`public/` with `python3 -m http.server`. I checked it in agent-browser at 1440×900 and 390×844, in light and dark, with keyboard and with axe.
Screenshots are in this folder (`*-d*` desktop, `*-m*` mobile, `*-dark*` dark mode).

## Verdict

**Tasteful and competent, but it still reads as a well-made template, not a studio design for KilPen.** Warm cream paper, a soft display serif,
a humanist sans, full-colour photos and a dark green footer: that is the 2025–26 "tasteful AI" default for any small services business, and nothing
here makes it belong to *this* firm. The brief names two distinctive brand cues, the Cybertruck's circuit-trace wrap and the wordmark's stencil
texture. Neither is used. The one motif, the "niho row", renders at low contrast as a dotted ASCII rule (`▲▲▲▲▲▲ |||`) and nobody will read it as kapa.
The big idea ("the photo is a window, the text sits on the lanai") barely shows: the headline block overlaps the top-left of the hero photo by about
85 px, so the page reads as "headline, then photo". The craft is clean, the type is pleasant and the accessibility basics are mostly right. Nothing
here is wrong enough to embarrass, and nothing is good enough to remember.

| Criterion | Score /10 | Note |
|---|---|---|
| Distinctiveness | **4** | Cream + Young Serif + green footer is generic-tasteful; no circuit or stencil cue; the motif is invisible |
| Typography | **7** | Young Serif + Alegreya Sans pair well; good measure and a real scale. Title Case headings contradict DESIGN's "sentence case"; display face is used at too many sizes in one view |
| Layout / composition | **5** | Home has some scale contrast, but the hero has a dead left column, interior pages are a single generic title + rule + 2-col shell, services follow one anatomy |
| Use of photography | **6** | Full colour, big, never darkened: good. But the truck photo appears on almost every page, the hero crop leaves a stray beam bar, and the 404 crop is upscaled and soft |
| Brand fit | **5** | Warm and calm fits the tone; the maroon is under-used (buttons only); nothing says "technical" |
| Mobile | **7** | Genuinely composed at 390 px, no overflow; menu is clean. Guides push the article ~300 px down under a "More in" list |
| Dark mode | **5** | Works, but the ridge-green "shade" panel and the footer collapse into the near-black page; code blocks fail contrast |
| Accessibility | **7** | Landmarks, skip link, visible 3 px focus ring, labelled toggle, axe clean on most pages; code-block contrast fails, Escape doesn't close the menu |
| Craft / polish | **6** | Tidy CSS (567 lines, no `!important`), good weight (≈265 KB without photos), but several unfinished seams (below) |

## Banned-pattern violations (brief §Banned)

1. **Rows of three identical cards (partial).** Home › "What we do": each service has the same anatomy (photo, H3, grey subline, five maroon-triangle
   bullets, "Learn More"). Only the frame size changes. DESIGN calls it "three photographs at three scales", but it reads as the same card three times,
   and the bespoke one is a boxed dark card.
2. **Fake-looking testimonials / stock section.** Home › "What Our Clients Say": one big quote plus three small quotes in a row, attributed only to "Executive Director, Hawaii-based
   Nonprofit" and similar. The copy comes from `content/`, but the treatment is the stock SaaS testimonial block, and unattributable quotes are exactly what
   the brief is trying to avoid. Christopher F. should decide whether they stay. If they do, they should not get a headline section.
3. **Stock phrases / template chrome.** "Learn More" ×3 (Title Case), "Get in Touch", "What Our Clients Say", "Ready to Talk About Your Technology Needs?".
   DESIGN says "no numbered markers… sentence case… no middot meta strings", but the blog/guide meta rows (`By Christopher | December 3, 2026 | 14 min read | How To`)
   are a middot string with rules instead of dots.
4. **Same rhythm on every interior page.** About, Authors, Blog, Guides, Contact, author page: breadcrumb → giant H1 → grey lede → niho rule → content.
   Every interior page has the same skeleton and the same opening.
5. **Invented copy (brief: "do not invent claims").** The theme hard-codes copy that is not in `content/`:
   - `layouts/authors/list.html:49-50`: "And Koa / The office Rottweiler. Not on the helpdesk."
   - `layouts/index.html:12`: caption "At work on the lanai, Oʻahu."
   - Hero alt text "Four members of the KilPen team…": the business has two principals, so this is a factual claim about who is pictured. Check with Christopher F.
   - Alt texts in `partials/closing.html:9` and the card alts say bare "Christopher"; house style is "Christopher F.".
6. **Generic line icons.** The nav chevrons, the half-circle theme toggle and the boxed GitHub/LinkedIn icons are stock outline glyphs. They're allowed as UI, but
   the boxed-icon row in the footer and on the author cards is the template look.

No centred hero, gradients, glass, pills, shadows, trust strips, fake stats, banned fonts or scroll animations: those are clean.

## Broken / defects

- **404 under /c/ does not work on the real host.** GitHub Pages serves the *root* `/404.html` for `/c/nope/`, and that file is currently a stale
  `hugo server` render of **theme A** with a livereload script and `localhost:1411` canonical (coordinator issue, not C's). C's own `public/c/404.html` uses
  `./css/…`, `./fonts/…` relative URLs, which break when it is served from a nested path. To test it at all I had to load `/c/404.html` directly.
- **Code blocks fail WCAG AA.** Hugo's default Monokai inline styles (`#272822` bg, pink `#f92672` = 3.92:1, comment grey `#75715e`) give 10 axe
  violations in light mode and 41 in dark mode on the Turnstile post. The near-black slab is also off-palette on the cream page. Use `noClasses=false` + a theme
  chroma stylesheet built from the tokens.
- **Hero crop bug.** The top of `hero-aloha-team` includes the dark lanai beam, which shows as a stray brown bar along the photo's top edge (home at 1440 and
  390, 404). It looks like a rendering error.
- **Hero dead zone.** At 1440 there are ~400 px of empty paper in the left column between the H1 and the subline. The CTA sits at the very bottom of the fold.
- **404 photo is blurry.** It is a crop of the 1248 px hero source scaled to ~1250 px wide but showing only the top third, which is visibly upscaled.
- **Dark mode loses its surfaces.** The `--ridge` "shade" panel (bespoke service) and the footer are near-identical to the `#161C18` page. The designed
  contrast between lanai and shade disappears.
- **Mobile menu:** Escape does not close it (`aria-expanded` stays `true`). It opens in-flow and pushes the page down rather than covering it, which is acceptable,
  but the theme toggle floats alone under the full-width button.
- **Service pages have two CTAs back to back:** the content's "Let's Talk About Your IT Needs" button, then immediately the full closing CTA block.
- **Photo repetition:** `ct-mountain-us` appears on Home (closing), About, Authors and the closing block of every service page. By the second page it no longer registers.
- **Authors:** the two principal cards are vertically misaligned (Elmer's sits ~35 px lower than Christopher's). On the person page the lede and the first body line
  repeat each other ("Principal Consultant at KilPen…" / "Principal Consultant/Service Provider").
- **Guides:** a 16-minute guide has no table of contents (the `toc` shortcode exists). The "More in Security guides" rail lists 5 of 9 guides and on mobile sits
  *above* the article. The wide tables scroll horizontally (`display:block; overflow:auto`) but the scroll region isn't keyboard-focusable (no `tabindex`).
- **Naming inconsistency:** home calls the first service "IT Services", but the page, menu and footer say "IT Operations".
- `tools/linkcheck.py` reports 1 bad link. It is a false positive (an escaped `href=` inside a highlighted code sample in the Turnstile post); no real broken links.
- Not verified: the draft `elements` page with every shortcode (not in the non-draft build); DESIGN says a `-D` build renders them.

## The 10 highest-impact changes (ranked)

1. **Bring in the brand's own texture.** Replace the niho row with a motif drawn from the Cybertruck wrap's circuit traces, rendered as a single-weight maroon or
   sand line that runs as a rule, turns corners and ends in a via dot. Use it in place of the dotted rule under titles, as the footer top edge, and as one large
   gesture on the home page (e.g. a trace that leaves the hero photo and runs into the services section). Today nothing on the site says "technical".
2. **Make the lanai move real or drop it.** Recompose the hero so the photo is the page: photo bleeds right at ~70 % width and full fold height, with a paper block
   overlapping its **lower-left** corner by a real amount (≥ 25 % of the block) carrying H1 + subline + the single CTA. That removes the empty left column and the
   "headline above photo" reading. Recrop to cut the beam bar (`.Crop`/`.Fill` with a `Bottom`/`Center` anchor).
3. **Break the services' shared anatomy.** Give each service a different structure, not just a different frame. For example: IT Ops as a wide photo with a short
   statement only, Consulting as a typographic block (big Young Serif pull line, no photo), Bespoke as the night photo full-bleed with the five bullets set in a
   narrow column over sand. Retire "Learn More" for specific links ("How managed IT works", etc.).
4. **Fix the testimonials section or let Christopher F. cut it.** If it stays, drop the "What Our Clients Say" heading and the 1+3 grid. Set one quote at a time
   in the flow between sections, plainly attributed. Flag to Christopher F. that these quotes are unattributable.
5. **Remove invented copy and alts.** Delete "Not on the helpdesk", make the hero caption and alt describe the scene without claiming who is in it, and write
   "Christopher F." in alts. Put any new microcopy in content front matter so the owner can see and approve it.
6. **Give interior pages more than one layout.** Service pages: photo window under the title (as DESIGN says) *notched* with the tagline, then prose. About: photo
   full-bleed left with the story overlapping it. Guides: a reference layout with a sticky TOC rail. Contact: no giant H1, form first. Currently they all open
   with the same breadcrumb/H1/lede/rule stack.
7. **Theme the code blocks.** Switch Hugo highlighting to classes and write a light (sand bg, ink, maroon/ridge accents) and a dark chroma theme from the tokens,
   at ≥ 4.5:1 for every token class. That fixes the 41 axe violations and the off-palette slab.
8. **Fix dark mode surfaces.** Give `--ridge` fills a dark value that still differs clearly from `--paper` (e.g. `#22382C` vs `#161C18`). Lift the footer the same
   way. Check the bespoke panel and footer don't merge with the page.
9. **Photo discipline.** Use the truck photo once on the home page and once on About. On service pages, close with that service's own photo or no photo. Make a
   proper 404 image from the ocean side at a resolution that isn't upscaled (or use the truck photo's sky).
10. **Finish the seams.** Escape closes the menu and returns focus to the toggle. Align the two principal cards on a shared baseline. Remove the duplicate
    service CTA. Add `tabindex="0"` + `role="region"` + label to scrollable tables. Move the guides' "More in" rail below the article on mobile and add a TOC.
    Make 404 assets work from any path (absolute `/c/` via `absURL` for that template only). Ask the coordinator to regenerate the root `public/404.html`.
