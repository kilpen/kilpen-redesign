# Review round 3 (final): Direction F "Correspondence"

Reviewed 2026-12-03 from a fresh static build served under `/f/`. All 5,486 internal links resolve.

Screenshots in `r3/`:
- `*-desk*`: 1440×900
- `*-tab*`: 1024×768
- `*-mob*`: 390×844
- `*-dark*`: dark mode
- `-fold`: first viewport

Lazy images were forced eager for the full-page captures. Per the owner, soft or low-resolution photos are not penalised.

Checks:
- **axe** (WCAG 2.0/2.1/2.2 A+AA), run on 11 pages at desktop light, desktop dark and mobile light: **0 violations
  in all 33 runs**. The remaining "incomplete" items are contrast checks inside the decorative, `aria-hidden` SVG
  postmarks.
- **Overflow**: none at 390px on any page.
- **Mobile menu**: `aria-expanded` toggles, and Escape closes the menu and returns focus to the button.
- **Focus**: a 2px slate outline with a 3px offset, clearly visible everywhere I tabbed.
- **Service-page side slips**: sticky now.

## Scores

| Criterion | R1 | R2 | R3 |
|---|---|---|---|
| Distinctiveness | 8 | 8 | 8 |
| Typography | 7 | 6 | 7 |
| Layout / composition | 6 | 7 | 8 |
| Use of photography | 4 | 8 | 8 |
| Brand fit | 6 | 8 | 8 |
| Mobile | 7 | 7 | 8 |
| Dark mode | 6 | 7 | 7 |
| Accessibility | 7 | 8 | 9 |
| Craft / polish | 7 | 7 | 7 |
| Distinct from A–C | 9 | 9 | 9 |

Craft stays at 7 only because of the overlap bug in item 1 below. It sits on the home page, where the owner will look
first. Fix it and craft is an 8.

## Round-2 top 10: status

1. **Service-page H1.** Done. The postmark is out of the title row and "Re: IT Operations" sets on one line at 1440,
   1024 and 390.
2. **Words in every first viewport.** Done.
   - About and the service pages now show the plate photo, the letterhead, the H1 and the standfirst at 1440×900.
   - On home, the team's faces show under the envelope on first load (desktop and tablet), and the envelope still fits.
3. **Type roles.** Done.
   - Goudy is kept for the H1, standfirsts, quotations and the sign-off, with `lnum` on, so "1Password" now reads correctly.
   - H2/H3, list titles, slip heads and names are Gentium Bold.
   - Hierarchy now works by weight. See the Goudy note below for what this costs.
4. **Stop repeating the postmark.** Done. It now appears only on dated things and the home moments. The traces are
   three heavy lines with pads and read as the truck wrap.
5. **Un-rotate text.** Done for the letters and slips. The testimonial sheets sit straight.
6. **Home services grid.** Done.
   - The memo and the sealed envelope sit side by side.
   - Consulting is a wide letter below them, with its five points back as a list and a snapshot print.
   - The hole is gone.
7. **Service-page side column.** Done. An "In this letter" contents slip was added and the slips are sticky. They no
   longer clip the photo.
8. **Person page.** Mostly done.
   - The role shows once, as the standfirst.
   - "Writes about" lists the author's tags.
   - The Session ID fits on one line.
   - Still no introduction text. As far as I can tell that is a content gap (no bio in front matter), not a template
     gap.
9. **Mobile hero.** Done.
   - The mini postmark is hidden.
   - The typed address no longer has per-line rules and wraps cleanly.
   - "By air mail" moved up beside the stamp.
10. **Consistency pass.** Mostly done. The blog's lead and list now read as one sequence. "Learn More" stays because
    it's the content's own label, which is acceptable.

## Remaining issues, ranked

1. **"Received" postmarks overlap the testimonial text** on home at 1440 and 1024. The quotation runs under the
   stamp: "constraints and", "with a sensitive", "firms before,", "staff time,". It's the only real layout bug left,
   and it sits on the home page.
   - **Fix:** reserve the stamp's corner. Either `padding-right` of about 6rem on the quote's first lines, or float an
     empty shape the size of the stamp, or move the postmark onto the "From" line.
2. **Postcard at 1024px.** The text column of the closing card squeezes to about 190px: a five-line H2, a 12-line
   paragraph, and "or book an appointment" breaking over two lines. The truck print overlaps a third of the card,
   and the typed address column takes another third.
   - **Fix:** between about 900 and 1200px, drop the address column below the text, or shrink the print and stop
     the overlap.
3. **Dark mode: the KP monogram stamp is discoloured.** Where the difference-blended cancellation trace crosses the
   red "K", it turns cyan (see `home-desk-dark-fold.png`, top right). It's the brand mark, so it shouldn't change
   colour.
   - **Fix:** in dark mode, end the traces before the stamp, or use a plain dark ink there instead of
     `mix-blend-mode: difference`.
4. **The section heads lost some presence.** "Technology services built around your mission", "What Our Clients
   Say" and "Knowledge Share" are now Gentium Bold at about 2rem. That fixed the wispiness, but they're now the
   plainest thing on the home page, and on home the standfirst sits far to the right of its heading, disconnected.
   - **Fix:** go up a step (about 2.6–2.8rem) on home only, and put the standfirst directly under its head.
5. **Blog and guides landing pages.** With the postmark gone, the top-right of the title area at 1440 is empty
   ground. That's fine, but it's the least designed screen on the site.
   - **Fix:** pull the "Latest" sheet up beside the title, or let the standfirst run wider.
6. **The person page** still has no words in Christopher F.'s own voice. If the owner picks F, add a two-to-three line bio to
   `content/english/authors/chris.md`. The template is ready for it.
7. **The envelope's middle** at 1440 is still a large empty field between the headline and the stamp and address
   column. It reads as deliberate whitespace now that the photo shows below, but it's the one place the hero feels
   under-composed.

## Sorts Mill Goudy, final view

The role split was the right call. With lining figures and limited to H1, standfirsts, quotations and the sign-off,
Goudy is now an asset: the maroon H1s ("IT Operations", "About KilPen Technical Services", "Contact") are warm and
specific, and the italic quotations carry the "letters received" section on their own. It still doesn't echo the
stencil wordmark. I'd accept that: the stripe, the KP stamp and the circuit traces now do the brand-matching, and the
type does the voice. No family change needed.

## Final verdict

**Ready to show the owner next to A–E.** It is a coherent, bespoke direction built on one idea that belongs to this
business: a Honolulu firm writing to clients far away.

The idea is carried through every template:
- envelope, stamps for faces, prints for scenes;
- a sealed maroon envelope only for confidential things;
- typed lines only where mail is typed;
- testimonials as letters received.

It's distinct from A–C and avoids every banned pattern. The photography is now used big and honestly. It is
accessible (0 axe violations in all 33 runs), works at 390, 1024 and 1440 in both schemes, and the page weight is
small.

Fix remaining issue 1 (postmarks over testimonial text) before the owner sees it. It's about half an hour of work and
it's on the home page.

**If it were picked, I'd refine:**
1. Remaining issues 1–3 above (overlap, 1024px postcard, dark KP stamp).
2. A real bio and a second photo for each principal, and a proper photo of Koa. His stamp is still cut from the truck
   picture.
3. Hero composition at 1440. Consider letting the team photo rise into the envelope's empty middle as a print tucked
   under the flap, so the first screen has people at eye level, not only below the envelope's edge.
4. Section heads on home, one size up, with standfirsts attached.
5. A print stylesheet. The secure-contact page and the guides are things clients will print, and the letter
   metaphor makes print styles an easy win.
6. A content review with Christopher F. of the theme-authored strings ("With aloha, the KilPen team", "Re:",
   "Received", "Office Rottweiler") before launch.
