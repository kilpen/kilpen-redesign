# Review: Direction F "Correspondence"

Reviewed 2026-12-03 from my own static build (`hugo --minify --theme f --baseURL https://kilpen.dev/f/`) served
under `/f/`. Screenshots in this folder (`*-desk.png` 1440×900, `*-mob*.png` 390×844, `*-dark*.png`,
`focus-desk.png`, `menu-mob.png`). Full-page captures show some blank stamps/photos lower down: that is lazy
loading during capture, not a bug. I checked: every image loads once scrolled into view.

## Verdict

**Bespoke, not template, and the most coherent idea of the set, but it stops short.** The envelope, stamp, postmark
and typed-line system is specific to "a Honolulu firm looking after mainland clients at a distance", and it is
applied with real discipline: four objects, each with one job, carried onto every template, including the 404
("Return to sender"). It does not slide into scrapbook. The weaknesses are that the photography is shrunk into
postage stamps when the brief asks for it "big and cropped with intent". Most inner pages also become one plain white
sheet with a postmark in the corner. Past the home page the idea is a frame around ordinary content, not a layout.
The hero is still, structurally, headline + subline + two buttons. It is not centred and not on a gradient, but
the skeleton is the one the brief warns about.

| Criterion | Score |
|---|---|
| Distinctiveness | 8 |
| Typography | 7 |
| Layout / composition | 6 |
| Use of photography | 4 |
| Brand fit | 6 |
| Mobile | 7 |
| Dark mode | 6 |
| Accessibility | 7 |
| Craft / polish | 7 |
| Distinct from A–C | 9 |

Typography: Goudy + Gentium + Courier Prime is a well-reasoned trio with a real scale and a good measure. But the
roman Goudy at display size is thin and a little bookish/wedding-stationery. Nothing in it echoes the stencil
wordmark, so the logo and the type sit in two different worlds. Brand fit: the maroon survives only in the stripe
and buttons. The pale air-letter blue is now the site's dominant colour, and that colour belongs to the airmail
idea, not to KilPen. The circuit-trace motif is absent.

## Banned-pattern check

- **Centred hero / headline + subline + two buttons**: not centred, not over a photo or gradient, so it passes the
  letter of the rule. But home `.envelope` is exactly H1 + standfirst + primary button + secondary link, with the
  photo as a side element. It's borderline; the envelope border is what saves it.
- **Three identical cards**: the services are three sheets of the same build (Re: title, italic standfirst, stamp
  photo top-right, two-column dash list, "Learn More"). The step-left/right offset is the only variation. That's
  better than icon cards but still reads as a repeated card. On mobile it is three identical stacked cards.
- **All-caps labels**: "BY AIR MAIL / PAR AVION", "KILPEN" and "OFFICE DOG" stamp legends, and the postmark ring
  text are all caps. These are defensible as mail vernacular, and DESIGN.md owns them.
- **Monospace for small data labels** (the frontend-design skill's tell #5): the Courier "typed line" is used for
  every label on the site (From/Sent/Filed under, footer headings, card meta, form labels, the trust strip). It is
  motivated by the idea, but in practice it's the same move as a mono-label kit.
- No gradients, glass, emoji, pills, fade-ups, logo strips or fake stats. The trust strip ("Veteran-founded",
  "Family-owned since 2016" …) is carried over from the current site's `index.html`, so it's not invented.

**Invented / rewritten copy**: theme-authored strings are "This page drifted out to sea" (this one comes from the original
404, fine), "Return to sender / Address unknown", "With aloha, Christopher and Elmer" signed under every service
page and About, "Koa / Office dog", "Re:", "To: Nonprofits, social enterprises and mission-driven organizations,
Worldwide". The sign-off puts words in both principals' mouths on pages they didn't sign. Christopher F. should OK
it explicitly. Nothing numeric or credential-like was invented.

**Testimonials**: `content/english/sections/testimonial.md` exists and is deliberately not rendered (DESIGN.md:
"the anonymous testimonial section is not rendered"). The owner wants them kept, so this is a gap. They fit the idea
perfectly as "letters received".

## Broken / wrong

1. **Code contrast fails axe** on every post with code (e.g. `/blog/automating-pgp-key-management/`: 12 nodes).
   The Monokai comment colour `#75715e` on `#272822` is about 3.2:1. This is the one real WCAG violation.
2. **Post dates are only legible inside the tiny rotated SVG postmark** on blog, guides and author lists (rendered
   at about 7–8px, at 80% opacity, rotated). axe flags all of them as needs-review. On lists the date is
   effectively unreadable, and screen readers get it only as SVG text.
3. **Tags are mis-cased**: "Ios", "Iphone", "Ipad" in the routing slip (`partials/article.html:24` uses the
   term's auto `.Title`). Use the raw term (`.Data.Term` / `.LinkTitle` with `titleCaseStyle = "none"`, or a
   params title).
4. **Dark mode: postmarks over photos vanish.** The light `--post` ink is struck over the light parts of the stamp
   photos (home services stamps, hero). The "Honolulu / Services" ring is unreadable there.
5. **`<hr>` stripe starts with a stray sliver** at the left edge (visible on `/client-security-guides/ios-…`
   under the "Applies to" block).
6. **Koa stamp crop is poor**: a 216px cut from the truck photo that shows the bumper and road. The "Koa" legend
   is overlapped by its own "REPLY" postmark (home and every page's reply card).
7. **Author pages are thin**: `/authors/chris/` shows the stamp, then a lone "Principal Consultant/Service
   Provider" line floating in a wide empty column. Collaborators get big letter placeholders (A, C, C, M) in
   stamps, which look like missing images.
8. **Above the fold at 1440×900** the envelope is cut off mid-"To" line and the "By air mail" label is clipped, so
   the envelope's best detail (the address block) is never seen whole on a laptop.
9. On mobile, inner pages open with the postmark *above* the breadcrumb and title. The first 120px of every page
   is decoration.

What works: all 5,471 internal links resolve under `/f/`. There is no horizontal overflow at 390px. The skip link,
landmarks and a 2px blue focus ring with offset are clearly visible. The mobile menu has `aria-expanded` and
closes on Escape. The form is correctly disabled with the preview note. The home page is about 122 KB of
HTML+CSS+JS+preloaded fonts. The 404 is a good piece of writing-for-design.

## Top 10 changes, ranked

1. **Make the photography big.** Keep the stamp for faces (people, Koa), but stop shrinking the team, the truck and
   the service photos to stamp size. Two concrete moves:
   - (a) On home, let the hero photo be a full-bleed *picture postcard* (photo side) that the envelope overlaps,
     or put the Cybertruck/Ko'olau photo at full width between envelope and services, as the "view from here".
   - (b) On the service pages, give each one its photo at sheet width above the letter, not a 300px stamp in the margin.

   Right now the brief's strongest asset is the least visible thing on the site.
2. **Break the hero skeleton.** Drop the second CTA ("Explore our services") from the envelope and let the
   typed "To:" address block carry the secondary role. Move the envelope so the whole front, including the
   address, fits in 900px. Reduce the headline from 6.6rem or cut vertical padding. The envelope only reads as an
   envelope when you see all four sides and the address at once.
3. **Render the testimonials as letters received.** Use one or two sheets, set as incoming correspondence (typed
   "From: a client, nonprofit sector", postmark from elsewhere, no invented names), between services and Knowledge
   Share. This fills the owner's gap and is the most natural extension of the idea.
4. **Fix the dates.** On lists, print the date as a typed line next to the meta ("Sent 3 Dec 2026"), and keep the
   postmark purely decorative (`aria-hidden`). Never make the postmark the only carrier of information.
5. **Differentiate the three service enclosures.** They are one component repeated. Give each a different object
   or form:
   - IT Operations as a typed memo with a ruled checklist;
   - Consulting as a letter with a long italic paragraph;
   - Bespoke as a sealed or "Confidential" envelope (it is literally the confidentiality offer).

   At least vary size and photo placement. On mobile they must not be three identical stacked cards.
6. **Bring KilPen into the system, not just the airmail.** The stripe should be maroon + grey (the wordmark's
   colours), or maroon + blue with the blue darkened toward the logo's grey. Use the circuit-trace motif once, for
   example as the cancellation lines of the postmark (straight traces with pads instead of waves). Right now the
   site would work just as well for any Hawaii business; that one change makes it KilPen's.
7. **Fix code-block contrast.** Override the Monokai comment colour in the theme CSS (`.highlight .c, .c1, .cm`
   → at least `#a59f85` on `#272822` for 4.5:1). Consider a paper-toned code style in light mode so code isn't
   black slabs on onionskin.
8. **Rebuild the author pages.** Make them a proper letter of introduction: a larger portrait, the role as a typed
   line, any bio content, and the secure-contact block as a "how to reach me privately" enclosure. Replace the
   collaborator letter placeholders with a typed list (name / role) instead of empty stamps. Re-crop Koa from a
   source where he fills the frame, and move the "REPLY" postmark off his legend.
9. **Dark mode postmarks.** In dark mode, give postmarks over photos a dark ink (they sit on the pale stamp paper,
   which you already keep pale) or move them off the image onto the sheet. Check every stamp/postmark pair in dark.
10. **Small craft fixes, in one pass.** Fix the tag casing (Ios → iOS). Fix the stray `<hr>` stripe sliver. Put the
    title before the postmark on mobile inner pages. Stop the mobile list meta wrapping ("14 min read" breaks onto its
    own line). Get Christopher F.'s explicit OK for the "With aloha, Christopher and Elmer" sign-off before it ships
    on every service page.
