# Review round 2: Direction E "Asset Tag" (2026-12-03)

I rebuilt it into a private folder (`--baseURL https://kilpen.dev/e/`): linkcheck found 4,641 links, 0 bad. I served
that build and inspected it with agent-browser at 1440×900 and 390×844, in light and dark. For the 404 I made a second
build with a localhost base URL, served `404.html` from `/e404/nope/deep/`, and it works at depth. Screenshots are in
`r2/` (`<page>-<desktop|mobile>-<light|dark>[-fold].png`, plus `menu-*`, `focus-*`, `guide-desktop-light-checklist.png`).

## Verdict

**Much better structurally. But the flattening overshot: the motif has gone generic.** The photography is finally used properly, the inner pages have real variety, the guides are
checklists, and the bugs are fixed. The cost is that the label tape is now a plain maroon rectangle with white caps,
and the tag is a pale grey box whose punched hole you can barely see. Neither reads as tape or as an aluminium tag any
more. They read as "red heading block" and "info card", which plenty of sites have. The idea survives in the copy
("Asset not found", "If found, please return…") and in the inventory sheets, not in the objects. Round 3 has to put
back one or two material cues without the round-1 gloss, and fix the photo resolution.

| Criterion | R1 | R2 |
|---|---|---|
| Distinctiveness | 7 | 6 |
| Typography | 6 | 7 |
| Layout / composition | 5 | 7 |
| Use of photography | 4 | 7 |
| Brand fit | 7 | 7 |
| Mobile | 6 | 7 |
| Dark mode | 6 | 7 |
| Accessibility | 7 | 8 |
| Craft / polish | 6 | 7 |
| Distinct from A–C | 9 | 7 |

Distinctiveness and distinct-from-A–C dropped. With the material gone, the flat maroon blocks look like any bold
editorial site. The home closing section is now a maroon text panel laid over the lower-left corner of a full-bleed
photo, which is Direction C's signature move (the cloth panel on the photo's corner).

## Round-1 top-10 status

1. **Take the gloss off the tape:** done, too far. There's no gloss, shadow or tilt, but also nothing that says
   embossed tape: no raised-letter texture, no cut ends, no tape-width rhythm. See new #1.
2. **Tag only on home, people and 404, with the register line elsewhere:** done well. The `.reg` line is clean and
   consistent. The home tag still repeats information that's in the hero facts line (Honolulu, 2016).
3. **Use the photography big:** done. The team photo and the truck run full-bleed, the service pages lead with the
   photo, and people get 330px portraits. New problem: the sources are too small for full-bleed (see Broken §1).
4. **Mobile services:** done. Title plus a 4:3 thumbnail plus a "What's included" disclosure. No longer three identical
   cards.
5. **404 and prose H1s:** fixed. The 404 uses absolute URLs and renders correctly at depth. `#` headings become
   `h2.part` and appear in the TOC.
6. **Break the interior opener template:** done. There's a blog feature entry, guides with audience labels and
   section counts, service pages with photo and title on its edge plus a services strip and margin headings, and About
   with the truck photo beside the title. Contact is unchanged and still fine.
7. **Guides as checklists:** mostly done. Steps get a box and a number, and there's a print button and print
   stylesheet. On screen, though, the boxes look like checkboxes and do nothing (see New §4).
8. **Footer patch panel:** half done. The links are now a readable 4-column list. The decorative strip is 12
   identical little monitor/port glyphs that read as monitors, not RJ45 ports. It's still an icon row and adds nothing.
9. **Hero copy and buttons:** done. The invented "We label, track…" line and the sticker row are gone, and the primary
   button and text link sit side by side.
10. **Typography refinements:** done. A plain-zero digits face in prose (slashed only in refs and code), bigger prose
    h2s, and better wraps. Tape tracking is unchanged (0.07em), which matters less now that the tape is flat.

Fixed from Broken: the mobile menu now reads Menu/Close, moves focus into the list, and Escape closes it and returns
focus. Dark footer is `#121417` with a maroon rule. Secure-contact channels are named text labels instead of glyphs.

## New problems / still broken

1. **Photos are upscaled.** `hero-aloha-team.webp` is 1248×832, `ct-mountain-us.png` is 1024×1024 and the
   `card-*.webp` files are 1600×900, all shown full-bleed at 1440 CSS px (2,880 device px on retina). The service hero
   (`it-ops`) is visibly soft at 1440, and the team and truck photos will be soft on any large or retina screen. Cap
   the bleed (`max-width: 1280px` centred, or bleed one side only) or get larger originals. The `card-it-ops` srcset
   stops at 1280w for a 1440px slot.
2. **The material is gone (concept dilution).** See the verdict. The home H1's "1px pressed-in shadow" is invisible.
3. **The closing CTA echoes C**: a maroon panel over the corner of a full-bleed photo is Direction C's idea.
4. **Fake checkboxes on screen.** Guide steps show empty boxes that look clickable but aren't inputs. A non-technical
   reader will click them. Either make them real (a checkbox per step, stored in `localStorage`, still printable) or
   hide the box on screen and show it only in print.
5. **"1 sections"** on `/client-security-guides/` (SG-08): pluralisation bug.
6. **Audience labels are designer-written taxonomy.** "Leavers: computer", "Leavers: phone", "Managers" and "Vendors"
   are not in `content/`. "Leavers" is British usage; US clients say "departing staff". Either add an `audience` front
   matter field the owner controls, or use plainer wording ("Offboarding: computer").
7. **404 menu shows an active "Home" item** that doesn't exist on any other page.
8. **Service page layout:** the margin headings sit higher than their body text (the heading top is about 20px above
   the first line of its paragraph), and the content column ends around 55% of the width, which leaves the right 35%
   empty all the way down. The services strip already does the sidebar's job, so widen the body or put something in
   that column (the "Included" list, a contact line).
9. **About:** the right column is empty below the truck photo for about 900px (1440 desktop). Make the photo sticky,
   or move the values copy into two columns under it.
10. **Elmer's portrait** has a washed-out, feathered top edge inside the circle, and the two people portraits differ in
    exposure and crop. Recrop both to the same eye line and size.
11. **Blockquote "Note:" in guides** is set at 21px, larger than the body. That turns warnings into pull quotes. Use the
    `notice` style for notes in content instead.
12. **Hero tag** straddles the photo's bottom edge on desktop, and on mobile it sits alone below the hero. Its fields
    duplicate the facts line.

Passes: axe found 0 violations on 12 page types in both schemes (styled 404 included). The only "incomplete" items
are contrast on the tag's gradient, which is fine by inspection (dark text on light grey). Focus rings are visible
(maroon in light, yellow in dark), with no sideways scrolling at 390px on 15 pages. "Learn More" links carry
visually hidden service names, noindex and the review strip are present, and the form is disabled with the note.

## Top 10 for the final round, ranked

1. **Bring the tape back as tape, flat.** No gloss or shadow, but give it two physical cues. (a) Cut ends: a 2–3px
   notch or angled cut on the right end (clip-path), so it reads as a strip torn off a roll, not a box. (b) Embosser
   lettering: a 0.5px lighter inner edge on letters via `-webkit-text-stroke` or a subtle 1px top highlight in a slightly
   lighter maroon, and let tape height follow the cap height exactly, as a real embosser does. Use it on headings and
   names only. Plain maroon buttons can stay flat rectangles so the two don't blur.
2. **Make the tag an object again, also flat.** A clearly visible punched hole (6px ring with a darker bench colour
   inside), a 1px engraved border inset 4px from the edge, engraved-style lettering (letter-spacing on the owner line),
   and a crisp two-tone bar strip. Show it at real size, about 300px, on home, authors and 404 only.
3. **Fix the photo resolution.** Cap full-bleed images at their source width (1248 / 1024) and centre them, or bleed
   only to the right edge from the gutter. Add a 1920w/2560w srcset step only where the source supports it. Ask the
   owner for higher-resolution exports of the team and truck photos before launch.
4. **Replace the closing CTA composition** so it isn't Direction C's panel-on-photo. For example: put the truck photo
   full-bleed and below it a wide inventory-sheet "work order" (Name / What's going on / How soon → Book a time)
   that hands off to the contact page. That keeps the register idea and gives the page its own ending.
5. **Make guide checkboxes real** (input per step, saved locally, "Reset" next to "Print this checklist"), or show
   them only in print. Fix "1 sections".
6. **Fix the service page grid:** align margin headings to the first baseline of their content. Widen the body to
   about 8 of 12 columns or use the right column for a sticky "Included / Start a conversation" sheet. On About,
   fill or close up the empty column under the photo.
7. **Drop or redesign the footer patch-panel strip.** Twelve identical glyphs are filler. Either draw a single
   accurate patch panel as one SVG illustration with the port numbers matching the link list below, or remove it and
   let the numbered link list be the panel.
8. **Audience labels:** move them into front matter or reword them in plain US English ("Offboarding: computer",
   "For managers", "Send to vendors"). Then they read as real labels, not designer copy.
9. **Portraits:** recrop Christopher F. and Elmer to the same eye line and scale, and fix Elmer's washed top. Consider
   square crops in a thin label frame (with the KP-P0n ref on a tape strip below), which fits the system better than
   circles.
10. **Small polish:** remove the 404's extra "Home" nav item; set content blockquotes at body size with the maroon
    rule; drop the hero tag's duplicate facts or the facts line (keep one); lower tape tracking to about 0.05em at
    the 4.5rem hero size.
