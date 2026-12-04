# Review round 3 (final): Direction E "Asset Tag" (2026-12-03)

I rebuilt it into a private folder (`--baseURL https://kilpen.dev/e/`): linkcheck found 4,688 links, 0 bad. I served that
build and inspected it with agent-browser at 1440×900 and 390×844, in light and dark. For the 404 I made a second build
with a localhost base and served it from `/e404/nope/deep/`; it renders correctly at depth. Screenshots are in `r3/`,
including `guide-checklist-*`, `focus-*`, `menu-*` and the `home-desktop-light-tag` and `-workorder-footer` close-ups.
As the owner decided, I didn't penalise softness from the small source photos.

## Scores

| Criterion | R1 | R2 | R3 |
|---|---|---|---|
| Distinctiveness | 7 | 6 | 8 |
| Typography | 6 | 7 | 7 |
| Layout / composition | 5 | 7 | 8 |
| Use of photography | 4 | 7 | 7 |
| Brand fit | 7 | 7 | 8 |
| Mobile | 6 | 7 | 7 |
| Dark mode | 6 | 7 | 7 |
| Accessibility | 7 | 8 | 8 |
| Craft / polish | 6 | 7 | 8 |
| Distinct from A–C | 9 | 7 | 8 |

## Round-2 top-10 status

1. **Tape as tape, flat:** done. Cutter-tooth right ends (clip-path), a strip that hugs the cap height, and a faint
   die line. It now reads as embosser tape at every size, from the hero to "KP-P01", with no gloss or shadow.
   Buttons are plain sentence-case rectangles, so tape and buttons no longer blur.
2. **Tag as an object:** done. A punched hole showing the bench colour, an engraved inset line, spaced-capital owner
   line, large engraved reference and a black-on-white bar strip. It reads as a plate, and only on home, people and 404.
3. **Photo resolution:** waived by the owner. The srcsets are honest (largest step equals the source).
4. **Closing CTA no longer C's:** done, and it's the best new idea in the round. The truck is a full-width band and
   below it a three-line "work order" sheet (what you need / where to go) hands off to contact, booking and secure
   contact. It's specific to this direction and useful.
5. **Real checkboxes:** done. 54 real inputs on the macOS guide, each labelled "Done: <step>", saved in
   `localStorage` per guide. I verified a tick survives a reload and "Reset ticks" clears it. The focus ring is visible
   (yellow in dark), the boxes are 24px targets, and print draws empty boxes. "1 section" is now singular.
6. **Service grid:** done. Margin headings sit on the first line of their text, the body is at 66ch, and a sticky
   "What's included" sheet fills the right column. About's photo is sticky.
7. **Patch panel:** done. One drawn panel with 12 RJ45 ports numbered to match the readable link list, hidden from
   assistive tech, and dropped on phones. It's now a detail that rewards a second look, not filler.
8. **Audience labels:** done. They're derived from titles ("Offboarding: computer", "Vendor risk", "Send to vendors").
9. **Portraits:** done. Square crops on a shared eye line in a thin white label frame with a tape ref, and Elmer's
   washed top is cropped away. At 16rem they're modest, which the source size forces.
10. **Polish:** done. No "Home" item on the 404, blockquotes at body size, one tag in the hero (no duplicate facts
    line), and tape tracking at 0.05em at headline size.

Also verified: axe found 0 violations on 12 page types in both schemes. The only "incomplete" items are the
aria-hidden SVG port numbers and tag text on its fill, which are fine by inspection. The mobile menu reads Menu/Close,
moves focus to the first item, and Escape closes it and returns focus. Focus rings are visible in both modes. There's
no sideways scrolling at 390px on 10 pages, and noindex, the review strip and the disabled form note are all present.

## Remaining issues (ranked)

1. **Home hero, below the photo:** at 1440 the strip under the team photo is a sentence, a button pair and then
   about 150px of empty bench on the left, with the tag floating alone on the right. It's the one composition on the
   site that still looks unresolved. Pull the tag up so it overlaps the photo's bottom edge by about 40px (it's an object
   stuck on the picture), or set the headline sentence and buttons on the same baseline as the tag's reference line.
   Then close up the gap before "What we do".
2. **Tape wraps onto two lines** in the guides list ("OFFBOARDING: COMPUTER" at 1440). An embosser prints one line.
   Widen that column to fit the longest label, or shorten it ("Offboarding: PC"), or allow the label to run under
   the title instead.
3. **"What's included" sheet on service pages:** the list items sit flush against the sheet's left border, with no
   inner padding, while the heading and the link are inset. It's an obvious misalignment in a sheet whose whole point
   is ruling.
4. **Mixed casing in links and buttons that come from content:** "Learn More", "Get in Touch", "Let's Talk About Your
   IT Needs" sit beside the theme's sentence-case "Book a consultation" and "Explore our services". Either
   sentence-case them in the template, or ask the owner to change the front matter. On the home page the mix is visible
   within a single screen.
5. **Ticked steps** only dim slightly. Give a ticked row a stronger "done" state (rule colour change, or the step
   number shown on a small maroon tape strip) so a half-finished checklist can be scanned.
6. **Home testimonials:** the oversized first quote in National Park reads heavier than everything around it, and the
   four quotes form a ragged 2-column block. Set the large quote in Atkinson at 1.3125rem, or keep it in National Park
   but at a weight of about 500.
7. **Portrait size** on `/authors/` (about 256px in a half-width column) leaves the column mostly empty. Until
   larger headshots arrive, put the secure-contact labels and LinkedIn mark to the right of the photo instead of
   below it, so the column fills.
8. The footer patch panel takes a lot of height on every page. Consider 70% scale on interior pages.

None of these block a showing.

## Final verdict

**Ready to show the owner next to A–C.** E now has one clear, business-specific idea carried through every page:
labelled like an asset register, with tape for headings, a plate for identity, sheets for lists, a work order for
the call to action and a patch panel for the footer. It does this without the round-1 skeuomorphic gimmickry. It's
also practically useful for non-technical clients, because the security guides are real, savable
checklists. It's clearly distinct from A (stencil one-ink), B (circuit schematic) and C (kapa cloth on photos).
Its weak point is warmth. It's cool and "workshop" in feel, and the Hawaiʻi note comes mostly from
the photographs.

**If it were picked, I'd refine:**
1. Resolve the home sub-hero (issue 1) and add one warmer note. For example, use the maroon tape on a slightly
   warmer bench in light mode (#eeeceb instead of #eceeef), or a single line of the wrap's circuit trace
   on the work-order sheet.
2. Swap in the higher-resolution team, truck and headshot photos when they arrive, and then let the portraits and
   service photos go larger.
3. Fix the tape wrap, the included-sheet padding and the casing (issues 2–4) in one pass.
4. Extend the checklist idea: progress per guide ("7 of 22 done") in the register line, plus a dated print header, so a
   client can hand a ticked printout back.
5. Run a real-device check of the mobile disclosures and the print stylesheet before launch.
