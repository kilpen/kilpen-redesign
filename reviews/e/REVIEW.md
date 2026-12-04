# Review: Direction E "Asset Tag" (2026-12-03)

Built cold from `themes/e` (`hugo --minify --theme e --baseURL https://kilpen.dev/e/`), served from the built output
on :1425 and inspected with agent-browser at 1440×900 and 390×844, light and dark. Screenshots are in this folder
(`<page>-<desktop|mobile>-<light|dark>.png`, full page; `*-fold*.png` are viewport crops; `focus-*`, `menu-*`).

## Verdict

**A real idea, specific to this business, wearing too much costume.** "Even the website is labelled properly" is the
best concept I've seen in this round for an IT firm that keeps asset registers, and the inventory sheet as the
list primitive is what makes it work. It isn't template output. But the two hero objects (glossy embossed tape and a
brushed-metal tag) are rendered skeuomorphically, with drop shadows, gloss gradients, text-shadow and tilts. The
same tag sits in the same top-right slot on every page, so after three pages it reads as a gimmick. Behind the
costume, interior pages are a stock layout: title left, box right, then a table or a doc column with an empty
sidebar. The photography is timid. Turn the props down by about 40% and put the effort into composition and
photography, and it could win.

| Criterion | Score |
|---|---|
| Distinctiveness | 7 |
| Typography | 6 |
| Layout / composition | 5 |
| Use of photography | 4 |
| Brand fit | 7 |
| Mobile | 6 |
| Dark mode | 6 |
| Accessibility | 7 |
| Craft / polish | 6 |
| Distinct from A–C | 9 |

Distinct from A–C: yes, clearly. It shares no faces with them and has a different motif (A is stencil/one-ink, B is
circuit traces, C is kapa cloth on photos). It shares the dark-maroon CTA button with everyone, but that is the brand.

## Banned-pattern check

- **Centred hero / two buttons:** avoided in the letter (left-aligned, photo not darkened). The hero still ends in
  the stock "headline + subline + primary button + secondary button" stack, with the buttons stacked vertically and
  different widths (home, 1440 fold). The 404 and About pages repeat the same two-button pair.
- **Gradients / glass / glow:** no gradient fills or glass, but the tape carries a gloss gradient, a text-shadow
  "emboss" and a heavy offset drop shadow (`.tape`, every page). Together that is the "noise on everything"
  failure in a different material.
- **Three identical cards:** avoided on desktop (one sheet with three rows). **At 390px the sheet collapses into three
  identical stacked cards** (ref, photo, title, link, tick list), which is exactly the banned look
  (`home-mobile-light-services.png`).
- **Icons:** checkbox ticks on every service line (CSS-drawn, but they function as a decorative icon list). The
  footer patch panel is 12 identical port glyphs. The secure-contact row on `/authors/` uses generic glyphs: key,
  share-arrow (FlowCrypt), "×" (SimpleX), paper plane, and an ambiguous Session glyph. The "×" reads as "close" or "remove".
- **Shadows on every card:** every tape, tag, sticker and the closing plate has a drop shadow. The brief says "no drop
  shadows on every card", and the theme's own DESIGN.md says "shadows only where an object sits on a photo". The
  tapes on plain grey (section headings, author names, CTAs) break that rule.
- **Same rhythm:** interior openers are identical on every page: H1 + standfirst left, tag top-right, ~200px of air.
- **Scroll animation:** none. Good.
- **Fonts:** National Park + Atkinson Hyperlegible Next, self-hosted, OFL. Compliant.

### Copy added by the designer / invented claims

No numbers, clients or certifications were invented. Testimonials come from `content/english/sections/testimonial.md`,
and "veteran-founded" and "2016" come from About. Added copy to flag:

- Home hero second paragraph "We label, track and look after the technology of…": invented. It is also misleading:
  KilPen doesn't sell labelling.
- Home stickers "Confidentiality first" and "Nonprofit & mission-driven focus": paraphrases presented as badges. They
  read as a soft trust-badge strip.
- Tag fields: "KP-0001", "Looked after by: The people", "Type: Service", "Status: Not in the register". The KB-/SG-/SVC-/KP-P
  codes are fabricated identifiers. They are structural and harmless, but "Looked after by: The people" and "Type:
  Service" carry no information. That makes the "real metadata" argument in DESIGN.md weaker.
- "If found, please return to Honolulu, Oʻahu." (footer): good, keep it.

## Broken / wrong

1. **404 is unstyled when served from a missing deep path.** All asset URLs in `404.html` are page-relative (`./css/…`),
   so a 404 served at `/e/nope/` loads no CSS, fonts or logo (`404-served-at-nope-desktop-light.png`). On a real host the
   404 always renders like that. This is probably shared by every direction (A–C 404s also use `./css`), but E has to
   fix it too: emit absolute paths (`absURL`) in the 404 head only.
2. **Markdown H1s in posts render as giant display headings** with no top margin, no maroon rule and no TOC entry
   (`/blog/automating-pgp-key-management/` "The Infrastructure"; 7 posts/guides have `# ` headings). Demote `h1` inside
   `.prose` to h2 styling, or shift heading levels in the render hook.
3. **Mobile menu:** Escape doesn't close it (the handler only closes sub-menus), the button label stays "Menu" while
   open, and focus isn't managed. The open state is a plain bordered list that drops the whole concept.
4. **Hero photo on mobile** is ~230px tall and the tag covers its lower third, so the team shot effectively disappears
   (`home-mobile-light-fold.png`).
5. **Service hero image is upscaled/soft.** `card-it-ops` runs full content width (~1200px) on `/it-ops/` and looks
   blurry. Use the source at a higher `.Resize` or crop tighter.
6. **Hero subhead wraps badly:** "Proudly bringing / Hawaii vibes to global / companies…". `text-wrap: balance` plus a
   narrow max-width give a short first line. The same balance setting causes the odd early wrap on the first blog row.
7. **Accessible names in caps:** a11y tree shows "BOOK NOW", "INFORMATION TECHNOLOGY WITH ALOHA", "WHAT WE DO". Check
   whether the caps are in the markup. If they are, use lowercase source plus `text-transform`, otherwise some screen
   readers spell the words out.
8. **Atkinson's slashed zero in prose:** "2Ø16", "1Ø. Password Management", "2Ø25" all over running text and the TOC.
   It's right for fingerprints and refs, wrong for body dates. Swap to a plain-zero face or feature for prose, or
   keep Atkinson figures to `.ref` and code only.
9. Dark mode: footer and page share near-identical backgrounds, so the footer doesn't separate. The white sticker labels
   and the bright aluminium plate glare against `#1b1e21`.
10. Checks that pass: links (4,648 checked, 0 bad); noindex on every page; review strip present; form disabled with
    note; axe 0 violations on 12 pages × 2 schemes (contrast "incomplete" on tape/tag gradients only; I spot-checked
    tag text ≈ 8.8:1 and footer port numbers ≈ 6:1, both fine). Focus rings are visible in both modes (maroon light,
    yellow dark). No horizontal overflow at 390px on 14 pages. Home ≈ 200 KB uncompressed excluding photos (CSS 38 KB, two fonts 73 KB, logos 70 KB, HTML, JS).

## Top 10 changes, ranked

1. **Take the gloss off the tape.** Drop the text-shadow emboss, the gloss gradient and the offset drop shadow on
   every `.tape` that isn't sitting on a photograph. Flat maroon, square-cut, with very slight tilt only in the hero.
   That one change moves it from "skeuomorphic prop" to "graphic system". Keep one real embossed treatment, the home
   H1, and make even that subtler.
2. **Stop repeating the tag in the same slot on every page.** Use it on the home page, author pages (where it carries a
   real name and role) and the 404 only. On blog, guides, services and about, fold the metadata into the opener as a
   plain inline register line (ref · logged · filed under), set in the sheet style. This frees the top-right corner
   for photography or nothing. Delete the vacuous fields ("Looked after by: The people", "Type: Service").
3. **Use the photography big.** On the home hero, let the team photo run full-bleed from the gutter to the right edge
   at ~70vh and put the tape over it. On mobile, the photo should go first at ≥60vh with the tag below it, never
   covering the people. The Cybertruck shot should own a full-width band, not a 40% box beside the plate. Author pages
   need a large portrait, not a 110px circle.
4. **Give the services a real mobile layout.** At 390px don't stack three identical cards. Make each service a
   horizontal sheet row: ref + title + link on one line and a 4:3 thumbnail, with the tick list collapsed behind a
   "What's included" disclosure. Or lead each service with its photo at full width and put the inventory lines under
   it as a sheet, not a card.
5. **Fix the 404 (absolute asset URLs) and the prose H1s.** Both are real bugs a client would hit. See Broken §1–2.
6. **Break the interior opener template.** Each section needs one compositional move of its own. Blog: the newest
   entry as a large feature row with its image at 2× scale, then the register. Guides: a "checklist" treatment where
   each guide shows its platform as a tape label and the step count as a figure. Services: photo full-bleed under the
   tape title, with the services register as a horizontal tab strip rather than a sidebar box. About: move the truck
   photo up beside the title and run the body copy at full measure.
7. **Make the security guides look like what they are: checklists.** Render numbered steps inside guides as inventory
   rows with an empty check column, and add a print stylesheet so clients can tick them off on paper. That is where
   the concept earns its keep for non-technical readers. Right now the guides are an unstyled long doc with a 19-item sidebar.
8. **Rework or cut the footer patch panel.** Twelve identical port glyphs with micro labels is the most gimmicky
   thing on the site, and the 9px labels are hard to read. Either make it a real two-column sheet of links
   ("Port 01 · IT Operations"), or keep the panel image as a single decorative strip and put the links in plain
   readable type beneath.
9. **Tighten the hero copy and button stack.** Delete the invented "We label, track…" line (the concept should be
   visual, not claimed). Remove the stickers row or replace it with one line of real copy. Put the two buttons side by side
   on desktop, or make the secondary a text link with the tape underline used elsewhere.
10. **Typography refinements.** Use National Park 700 mixed-case for page titles (already done), but also bring tape caps
    tracking down to ~0.04em at large sizes; at 4.5rem the 0.07em looks like a toy embosser. Use a plain zero
    in prose and the slashed one only in `.ref`/code. Set prose h2 at a larger step (2.0625rem) so posts have more
    contrast against the 1.0625rem body. Fix the hero subhead and the first blog row wrap (remove `balance` there or widen
    the measure). Dark mode: lift the footer to a distinct `#121417`, and dim the plate to ~85% brightness so it
    sits in the scene instead of glowing.
