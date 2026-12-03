# Review 2: Direction B, "Schematic" (2026-12-03, after round 2)

Re-checked from the built output: `./build.sh b` is clean, and `tools/linkcheck.py public b` reports **0 bad of 5210**.
Served from `public/` on :1422 and inspected with agent-browser at 1440×900 and 390×844, in light and dark, by keyboard.
axe (WCAG 2 A/AA + 2.2 AA) reports 0 violations on home, service, blog, people, person and post, in light and dark.
Screenshots are in `r2/`.

## Verdict

**Now reads as a bespoke studio design for this business.** The trace bus under the hero is the brave moment the
first round lacked. It is drawn from the truck wrap, has real weight, ends on pads that carry real facts, and its
heavy trace lands on a via at the photo's corner. The first screen is composed. The Cybertruck spread sits second,
where it belongs, with a proper drawing key. Service pages and posts now use the grid instead of leaving it empty.
What's left is mostly about content and redundancy, apart from one new problem with the brief (testimonials, below).

| Criterion | R1 | R2 | Note |
|---|---|---|---|
| Distinctiveness | 6 | 8 | The bus and the annotated truck spread are unmistakably KilPen |
| Typography | 7 | 8 | Code now Martian Mono on paper-2 with token colours; scale and measure good throughout |
| Layout / composition | 6 | 8 | Hero, service pages and posts all use the right-hand and left-hand columns now |
| Use of photography | 5 | 7 | Hero ~38% of the first screen; truck promoted; service photos captioned. Blog duotones too dark |
| Brand fit | 7 | 8 | Trace bundle + stencil logo + maroon; dark-mode link colour fixed |
| Mobile | 7 | 8 | Bus becomes four taps off the rail; title before figure; truck key reads well |
| Dark mode | 6 | 8 | Footer on #0d0e0f with a trace-red top rule; code palette works in dark |
| Accessibility | 7 | 8 | Dropdown closes on focus-out (verified: Tab past the panel → 0 open); comments ≥4.5:1 |
| Craft / polish | 6 | 7 | Real captions, no lone breadcrumbs; author page now repeats itself |

## My round-1 top 10: status

| # | Change | Status |
|---|---|---|
| 1 | Turn the motif up once, hard | **Done well.** Five traces of mixed weight, 45° breaks, ring pads with facts; inner pages keep the single rail |
| 2 | Fix the first viewport | **Done.** Photo top-right from y≈135, ~708×620 at 1440×900; H1 + subline + CTAs on the left |
| 3 | Promote the Cybertruck | **Done.** Second spread, 3:2, five pins each on their subject (fixes the old "b"), key as a drawing legend |
| 4 | Service pages | **Done.** fig. 1 with caption, three-column parts list for "What we provide", sticky contents + CTA |
| 5 | Post layout and code | **Done.** Sticky "on this page" in cols 2–3; class-based Chroma on paper-2; `pre` is Martian Mono |
| 6 | Frame the neon blog art | **Partly.** Framed and duotone in lists, but too dark (see new problems) |
| 7 | 404 base href + dropdown | **Done** for both, with one caveat about depth on the 404 (below) |
| 8 | Cut empty chrome | **Done.** Real captions for fig. 2–4, no lone "home" crumb, "IT Operations in detail" etc. |
| 9 | People pages in the system | **Mostly.** Chamfered plate with crop marks, speech-bubble SimpleX glyph, grouped Session ID, "Christopher F." throughout. New redundancy (below) |
| 10 | Dark-mode details | **Done.** Footer distinct, link colour rose not salmon |

## Designer's disagreements

- **Cybertruck at 3:2, not 21:9, because the source is 1024 px.** *Accepted.* A 21:9 crop would upscale and lose the
  Ko'olau ridge. At ~818 px wide with the key beside it, the spread does what I asked: it's the second thing you see,
  and it's big. If a higher-resolution original exists, ask Christopher F. for it before the final build.
- **Hero photo about a third of the first screen (I asked for ≥45%).** *Accepted.* Measured, it's ~38%, and because
  the bus traces run into it, the photo and the type read as one composition. Making it larger would squeeze the H1.
- **Round headshots kept (the source PNGs are circular cut-outs).** *Accepted.* The chamfered square plate with crop
  marks brings them into the figure system. New square-cropped portraits would be better, but that's a photo request,
  not a design fault.
- **Three service rows kept.** *Accepted.* With the truck spread breaking the rhythm before them, specific captions and
  "… in detail" links, they now read as a parts schedule rather than a card row. It's still the least inventive section.

## New problems

1. **A testimonials section appeared on the home page ("What clients have told us").** It wasn't rendered in round 1.
   It comes from `content/english/sections/testimonial.md` (`enable: true`, also on the live site), so it isn't
   invented by the designer. But the four quotes are anonymous ("Executive Director, Hawaii-based Nonprofit"), and one
   ends "The ROI was immediate." To a reader that's exactly the "fake testimonial" pattern the brief bans, and we
   can't verify it. It needs Christopher F.'s confirmation that these are real client words. If they aren't, hide the
   section in this theme regardless of `enable`.
2. **The author page says everything twice.** H1 "Christopher F." → spec row "name: Christopher F."; spec "role" → body
   line "Principal Consultant/Service Provider"; "reach" chips (simplex, telegram, session, pgp key, secure drop) →
   the full Secure contact table straight below. Drop the name row. Make the reach chips in-page anchors, or drop them on
   the person page (they belong on the people list card). Hide the body when it just repeats the description.
3. **The duotone blog thumbnails are too dark.** In the list most of them read as near-black rectangles (Mastodon,
   Ubuntu, Trivy). The Gmail-signature one is a flat red block. Lift the midtones, e.g. map shadows to `--ink-2`
   rather than `--ink`, or use maroon on paper in light mode, so the image subject is legible without hover.
4. **The 404 now uses page-relative URLs (`./css/…`).** That works at `/b/404.html`, but any host that serves the file
   for a deeper missing path (`/b/x/y/`) gets an unstyled page with broken links. Root-relative paths built from the
   baseURL path (`/b/css/…`) work at any depth on any host. Low priority for kilpen.dev, since GitHub Pages only serves
   the root 404 anyway.
5. **The post header crop (9:4, centre) cuts through the illustration.** On the Turnstile post, the form card's top is
   clipped. Anchor the `.Fill` to `Top`, or allow a per-post focal point in front matter.
6. **The sticky "on this page" has no current-section state.** On a 14-minute post the reader can't see where they are.
   A small IntersectionObserver that sets `aria-current` plus a maroon tick would do it.

## Final list before the owner sees it (ranked, max 6)

1. **Resolve the testimonials.** Get Christopher F. to confirm they're real attributable client words, or don't
   render the section in theme B. As it stands it violates the brief's "no fake testimonials" in spirit.
2. **De-duplicate the author page.** No name row; chips become anchors or go; no body line that repeats the role.
3. **Lighten the blog duotones** so each thumbnail's subject reads at rest.
4. **Anchor post header crops to the top / a focal point** so the illustration isn't sliced.
5. **Add a current-section state to the sticky contents** (posts and service pages).
6. **Make the 404 depth-proof** with root-relative URLs from the baseURL path.
