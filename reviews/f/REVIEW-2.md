# Review round 2: Direction F "Correspondence"

Reviewed 2026-12-03 from a fresh static build served under `/f/`. All 5,473 internal links resolve under `/f/`.
Screenshots are in `r2/`: `*-desk*` is 1440×900, `*-mob*` is 390×844, `*-dark*` is dark mode, and `-fold` files
are first-viewport captures. Lazy images were forced to load eagerly, so the full-page captures are complete.
Per the owner, soft or low-resolution photos are not penalised.

## Verdict

**A real step up. This is now a finished-looking, bespoke direction and the strongest candidate for refinement.**
Photography is finally big:
- a full-bleed team band on home;
- sheet-width plates on About and the service pages;
- a large lead image on the blog.

The three service enclosures (memo, letter, sealed envelope) are genuinely different objects. The sealed-maroon
"Confidential" envelope is the best single idea in any direction. It carries meaning: it is used only for
Bespoke, Secure contact and Encrypted channels. The maroon + grey stripe and the maroon H1s make it read as
KilPen first, airmail second. Testimonials as "letters received" work.

What still holds it back:
- **The display face is too light for the job.** See the Goudy section below.
- **The postmark has become wallpaper.** The same circuit-trace postmark sits top-right on every page, so it no
  longer tells you anything.
- **Some first viewports carry no message.** On several pages the 1440×900 view is a photo with no title.
- **A handful of layout seams.** The worst is the broken H1 on the service pages.

## Scores, round 1 → round 2

| Criterion | R1 | R2 |
|---|---|---|
| Distinctiveness | 8 | 8 |
| Typography | 7 | 6 |
| Layout / composition | 6 | 7 |
| Use of photography | 4 | 8 |
| Brand fit | 6 | 8 |
| Mobile | 7 | 7 |
| Dark mode | 6 | 7 |
| Accessibility | 7 | 8 |
| Craft / polish | 7 | 7 |
| Distinct from A–C | 9 | 9 |

Typography drops one point. Nothing got worse, but with the layout problems solved, the face's weaknesses are now
the most visible flaw: wispy H2s, old-style "1Password", and maroon thin strokes on pale paper. Accessibility
is up because axe now reports 0 violations on all 10 pages in both light and dark mode. The code-comment failure
is gone. The only "incomplete" items are contrast checks inside the decorative SVG postmarks. Mobile holds at 7:
there is no overflow on any page and the title-first order is right, but the hero's typed address wraps badly
(item 6 below).

## Round-1 top 10: status

1. **Use the photos big.** Done. Full-bleed team band, sheet-width plates on the service pages and About, and a
   600px truck print on the postcard. Stamps are used for faces only.
2. **Break the hero skeleton / fit the envelope.** Mostly done. There is one action, and the whole envelope,
   including the typed "To:", fits at 1440×900. But the right half of the envelope is now mostly empty: the KP stamp
   is top-right, a lone "By air mail" label floats mid-height, and the address sits at the bottom. The team photo
   only peeks in below the fold edge, so the first screen still has no people in it.
3. **Testimonials as letters received.** Done, and well done. Staggered sheets, "Received" postmark, typed From
   line, attributions exactly as in `sections/testimonial.md`.
4. **Fix dates.** Done. "Sent Dec 3, 2026" is typed next to every entry, and the postmark is `aria-hidden`.
5. **Differentiate the service enclosures.** Done: memo, letter and sealed envelope, also on a phone. Caveat: the
   Consulting "letter" turns the five content bullets into one run-on italic paragraph with full stops added. That
   is a mild rewrite of the copy's structure, and a long italic paragraph is the hardest thing on the page to read.
6. **Make it KilPen's.** Done. Maroon + grey stripe, maroon H1s, circuit-trace cancellations, KP monogram stamp,
   blue dropped.
7. **Code contrast.** Done. Token-coloured Chroma, with paper code blocks in light mode and dark ones in dark mode.
   No violations.
8. **Rebuild author pages.** Mostly done. There are stamps at three sizes on the envelope, a typed list of
   collaborators (the placeholder letters are gone), and secure contact as the sealed enclosure. Still thin on
   `/authors/chris/`:
   - The role appears twice: as the standfirst "Principal Consultant/Service Provider" and in the slip as
     "Principal Consultant at KilPen Technical Services".
   - There is no introduction text at all, so the "letter of introduction" is a list of posts.
   - The Session ID wraps its last two characters ("15") onto a second line.

   Koa's crop is still the truck bumper (owner accepts the photo).
9. **Dark-mode postmarks.** Done. Difference blending keeps them visible on stamps. The dark mode is calm and
   correct, and the maroon sealed envelope holds up.
10. **Small fixes.** Done: the tag case reads "iOS"/"pgp" as written, the hr sliver is gone, the title comes first on
    mobile, and the typed meta line works on mobile. The "With aloha, the KilPen team" sign-off is now team-signed
    rather than in the principals' names, which resolves the copy concern.

## New problems

1. **Service-page H1 breaks: "Re: IT / Operations"** (`/it-ops/`, 1440). The postmark sits in the same row and
   squeezes the title column to about 300px, so a two-word title breaks after "IT" at 4.4rem. It looks like a bug.
   Probably the same on any service title longer than one word.
2. **Several first viewports have no words.** On `/about/` at 1440×900 the screen is the truck photo and nothing else:
   the H1 starts below the fold. On `/it-ops/` you see the photo, the letterhead and half an H1. The plate is about
   690px tall; the letter should come up over it much sooner.
3. **Old-style figures in Goudy headings.** In "GPG and 1Password", the old-style 1 reads as a capital I
   ("IPassword"). "2-Step" and the years also bounce. The font has `lnum` and it isn't switched on.
4. **The postmark sits on every page in the identical top-right spot.** Blog, guides, people, contact, posts and
   404 all have it. By the third page it's furniture, and the thin traces read as generic "tech" squiggle, not as the
   bold traces on the truck wrap.
5. **Rotated text.** The Consulting letter sheet and the loose slips are rotated about 0.5–1°, and the text on them
   rotates with them. DESIGN.md round 1 said text is never rotated. On a standard-DPI screen the italic paragraph's
   baseline visibly slopes and softens.
6. **Uneven home services block.** At 1440, the Consulting letter ends about 400px before the tall sealed envelope
   beside it, leaving a large empty hole bottom-left. On the IT memo the left column has a lot of empty space
   under "Learn More" next to the five-item checklist.
7. **Service pages: dead right column.** Two small slips sit at the top, then about 1,500px of bare ground beside
   a 66ch letter. The slips also overlap the bottom-right of the plate photo and clip the monitors.
8. **Hero typed address on mobile** wraps into five ragged ruled lines ("Nonprofits, social / enterprises / and
   mission-driven / organizations / Worldwide"). The rules under each wrapped line make the wraps look like errors.
9. **Mobile hero postmark** is a tiny grey ring, about 70px, whose lettering is illegible. It's decoration at that
   size; hide it there and keep the stamp.
10. The blog's "Latest" lead sheet and the list sheet are two separate sheets with a gap, and pagination ("1 2 …
    Older") is centred, the only centred element on the site.

## Is Sorts Mill Goudy strong enough as the display face?

**For the H1 at 4rem and up: just about. For everything below that: no.** It's a single-weight, low-contrast
book revival.

At big sizes in maroon ("Information Technology with Aloha", "Contact") it has charm and a real letterhead
voice. It's the right era and register for the correspondence idea, and nobody else in A–E has it.

But:
1. **There is no bold.** H2/H3 hierarchy rests on size alone, so "What Our Clients Say", "Is This Right for You?"
   and the post titles in lists all read as wispy and grey, especially in maroon on #fbfbf5, where the hairlines
   thin out.
2. **Old-style figures are on by default**, which breaks technical titles ("1Password", "2-Step", "GAM7").
3. **It shares nothing with the logo.** The wordmark is a heavy stencil slab. Next to it Goudy looks like a wedding
   invitation, and the header-to-H1 jump is the weakest moment on every page.

**Recommendation.** Keep Goudy for H1, standfirsts and the sign-off only:
- Turn on `font-variant-numeric: lining-nums` for all Goudy headings; the font has `lnum`.
- Set H2/H3 and list titles in Gentium Book Plus Bold, which the theme already ships, at a tighter size. That
  gives hierarchy by weight and costs no new font.
- Bump H1 tracking slightly negative at 4rem and up, and check the maroon H1 in light mode at 390px, where the
  strokes get thin.

If the owner wants more presence, test Goudy Bookletter 1911 or Linden Hill (both OFL, also Goudy-family) side by
side. I wouldn't change the family at this stage; fix the roles instead.

## Final-round top 10, ranked

1. **Fix the service-page H1.** Move the postmark out of the title row: top-right of the plate, or above the
   letterhead line. Give the H1 the full sheet width. Verify `/it-ops/`, `/technology-consulting/` and
   `/bespoke-services/` at 1440, 1024 and 390.
2. **Put words in every first viewport.** On About and the service pages, cap the plate height (about 52vh at
   desktop) and pull the letter up so the H1 and the standfirst show at 1440×900. On home, raise the team band so
   faces show under the envelope's lower edge on first load. Either shorten the envelope, or put the photo to the
   right inside the envelope's empty half.
3. **Fix the type roles.**
   - Turn on `lining-nums` on Goudy.
   - Set H2/H3, list titles and slip headings in Gentium Bold.
   - Keep Goudy for H1, standfirst and sign-off only.
4. **Stop repeating the postmark.** Keep it where it carries a date (posts, guides) or a moment (home stamp, the
   "Received" letters, the reply postcard). Remove it from the section landing pages (blog, guides, people, contact,
   404 already has its own "Return to sender"). Draw the traces heavier and fewer, two or three bold traces with
   pads like the truck wrap, so they read as KilPen, not "tech".
5. **Un-rotate text.** Rotate only objects without running text (stamps, prints, postmarks). Keep the Consulting
   letter and the slips straight, and use the offset and shadow to suggest they are loose.
6. **Fill the home services grid.** Align the bottom of the Consulting letter with the sealed envelope: put its
   snapshot below the paragraph at a larger size, or stretch it. Restore the Consulting bullets as a short list
   inside the letter (a P.S. list is still a letter) instead of a run-on italic paragraph. Tighten the IT memo's
   empty left column.
7. **Fill or end the service-page side column.** Make the slips sticky. Or add one more slip with real
   content: the "Is this right for you?" list, or a typed "Enclosures" list of the page's sections as a contents
   slip. Stop the slips overlapping the plate photo.
8. **Finish the person page.** Drop the duplicate role (keep it once, as the standfirst). Give the letter of
   introduction at least the author's front-matter bio, or a typed "Writes about" from their tags. Stop the
   Session ID wrapping by using `overflow-wrap: anywhere` with a slightly smaller size, or a fixed two-line split.
9. **Mobile hero polish.** Hide the mini postmark below about 480px. Set the typed address without per-line rules,
   or as one rule under the block, so the wraps don't look broken. Move "By air mail" up beside the stamp.
10. **Small consistency pass.**
    - Left-align pagination with the "Older" link (nothing else is centred).
    - Join the blog's lead sheet and list sheet, or make the gap clearly deliberate.
    - Recheck "Learn More" (title case) against the theme's own sentence-case strings.
    - Confirm the disabled "Send message" button doesn't look like an error state in dark mode.
