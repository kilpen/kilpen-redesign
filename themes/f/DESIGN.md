# Direction F: Correspondence

## The idea

KilPen looks after clients on the mainland and beyond from Honolulu, and the relationship is carried on the way
long-distance relationships always were: in plain, personal letters. So the site is correspondence. The page
itself is an **envelope** (cool paper grey), and everything you read is a **letter sheet** lying on it. The home
page opens on the front of the envelope: the diagonal air-mail border in the two colours of the wordmark (maroon
and grey), a KP-monogram stamp cancelled by a Honolulu postmark, a typed return address and a typed "To". The
envelope lies across the top of the team photograph, which runs the full width of the page like a picture
postcard slid out from under it. Services are three different enclosures; the testimonials are letters received.
Every inner page is a desk: one main sheet plus loose slips beside it; service pages and About carry their
photograph at full sheet width with the letter lying across its lower edge, are on letterhead and are signed
"With aloha, the KilPen team". The closing call to action is a picture postcard, with Koa on the stamp.

It is meant to feel personal, warm and made by hand, not like a scrapbook: no tape, no paper clips, no torn
edges, no script face. Five objects, each with one job:

1. **Air-mail stripe** (`--stripe`): maroon and wordmark grey. The border of the home envelope, an 11px band at
   the very top and bottom of every page, and (as clean slanted dashes) the short rule that stands in for `<hr>`.
2. **Stamp** (`.stamp`, perforations by CSS mask): **faces only**: Christopher, Elmer, Koa, the author on a
   post, and the KP monogram on the home envelope.
3. **Photographic print** (`.print`, `.plate`, `.view`): every other photograph, shown big with a plain white
   border or full bleed. Round 2 moved all scene photography out of stamps.
4. **Postmark** (`partials/postmark.html`, inline SVG, always `aria-hidden`): a Honolulu date stamp whose
   cancellation is **three heavy circuit traces with pads**, after the truck wrap. Since round 3 it appears only
   where it carries a date or a moment: posts and guides (their own date, also typed as text beside it), list
   entries, the home stamp, the "Received" letters and the "Reply" postcard. Section landing pages, service
   pages, About, Contact and the 404 have none.
5. **Typed line** (`.typed`): typewriter text only where real mail is typed: addresses, "Re:", the routing slip
   of a post, "Sent" dates, form labels. Round 2 removed it from footer labels, roles, captions, table heads,
   tabs and buttons, which are now Gentium or Goudy italic.

There is also one **sealed envelope** (`--seal`, deep maroon with a flap and a "Confidential" / "Private" rubber
stamp): Bespoke Services on the home page, the secure-contact block on a person's page, and the encrypted
channels slip on Contact. It is used only for confidential things.

## Type

| Role | Face | Why |
|---|---|---|
| Page titles (h1), standfirsts, quotations, sign-off | **Sorts Mill Goudy** (roman + italic, lining figures on) | A revival of Goudy Old Style, the face of American letterheads, invitations and small-press stationery for most of the last century. It is soft and slightly irregular (tilted stress, diamond dots, a generous italic), so a large headline reads as something set for a person rather than a product. The italic does the "handwritten" work (standfirsts, "With aloha,") without any script face. One weight only, so it is used for display, never for body copy. |
| Text, and every heading below h1 (in Bold) | **Gentium Book Plus** (regular, italic, bold, bold italic) | A sturdy, slightly calligraphic book face from SIL, drawn darker than most so it holds up on screens at text sizes, with real bolds for the service pages (which lean on bold run-ins). It shares Goudy's old-style skeleton, so the two read as one voice at two sizes. |
| Typed lines, postmarks, code | **Courier Prime** (regular, bold) | A true typewriter face redrawn for screens. It is the accent: addresses, "Re:", metadata, form labels, the postmark lettering, and it doubles as the code face, so there is no fourth family. |

All three are SIL OFL 1.1, self-hosted woff2 (latin subsets from Fontsource 5.3.0) in `static/fonts/` with their
licence files: 8 files, about 177 KB; three are preloaded. None is used by directions A to E, and none is on the
banned list.

Roles (round 3): Goudy has one weight, so it is kept for what it does well at size: the h1 (maroon, slightly
negative tracking), italic standfirsts, the testimonial quotations and the sign-off, always with `lnum` so
"1Password" and "2-Step" read correctly. Section heads, h2/h3 in prose, list titles, slip titles and names are
Gentium Book Plus Bold at tighter sizes, so hierarchy comes from weight as well as size.

Scale: body 1.1875rem / 1.62 (1.25rem from 62rem up), measure 66ch. Home headline up to 4.5rem; page titles up
to 4.4rem; section heads up to 2.7rem bold; prose h2 1.8rem, h3 1.38rem; list titles 1.2 to 1.5rem; typed lines
0.93rem. Headings are left as written in the content; theme-authored strings are sentence case ("Learn More" on
the home enclosures is the content's own button label).

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--env` | `#dfe3e6` | `#0f141c` | The envelope: page ground (a cool grey taken towards the wordmark grey) |
| `--sheet` | `#fbfbf5` | `#182130` | Letter paper |
| `--sheet-2` | `#eef0e8` | `#212c3e` | Insets on a sheet: inline code, contents box |
| `--ink` | `#1a2132` | `#ece7da` | Text: blue-black writing ink |
| `--ink-2` | `#455068` | `#aeb7c7` | Typed lines, secondary text |
| `--maroon` | `#84202a` | `#b3323e` | Brand maroon: stripe, buttons, "By air mail" label, ticks, list markers |
| `--head` | `#84202a` | `#ece7da` | Page titles (h1) are set in the brand maroon in light mode |
| `--link` | `#84202a` | `#f4aca6` | Links |
| `--grey` | `#70757c` | `#8a9099` | The wordmark's grey: the second stripe |
| `--slate` | `#36435a` | `#a9b8cf` | Quiet second ink: notices, focus rings |
| `--seal` | `#6f1a23` | `#5a1820` | The sealed envelope (text `#f8eee6`, 11:1) |
| `--post` | `#1f2740` | `#d3dcef` | Postmark ink |
| `--stamp` | `#fdfdf8` | `#ece8dc` | Stamp and print paper (stays pale in dark mode) |

Round 2 dropped the par-avion blue: the two-colour device is now the wordmark's own maroon and grey, the ground
moved from pale blue to a cool grey, and maroon carries the headlines, so the page reads as KilPen first and
air mail second. In dark mode a postmark that crosses pale stamp paper uses `mix-blend-mode: difference`, so it
is dark on the stamp and light on the sheet instead of vanishing. Code blocks use class-based Chroma coloured
from tokens (`--code-*`): paper-toned in light mode, dark in dark mode, comments at 6:1 or better
(`_markup/render-codeblock.html` overrides the site's inline Monokai, whose comment colour failed contrast).

## Grid and spacing

- `.wrap` 78rem with a fluid gutter. Spacing scale .5, .75, 1, 1.5, 2.25, 3.5, 5, 7.5rem. Square corners; one
  soft low shadow where paper lies on the envelope. Only stamps, prints, postmarks and rubber-stamp marks are
  rotated; anything carrying running text is straight (loose slips are offset sideways instead).
- **Home**: the envelope (one action; fits a 1440x900 viewport with the photograph showing below it) lies over a
  full-bleed team photograph (anchored to its lower edge so the faces show on the first screen); then the
  services block: heading row, then the **memo** (wide photograph, two-column ruled tick-box checklist) beside
  the **sealed envelope** (maroon, flap, "Confidential", photograph at the foot) at equal height, then the
  **letter** across the row below (italic opening line, the bullets as a short dashed list, a portrait snapshot
  pinned to its corner). They differ on a phone too (photo-top memo, floated snapshot, maroon panel). Then
  **letters received**: the four testimonials as staggered sheets of unequal width with a "Received" postmark
  and a typed "From" (role and kind of organisation only, as in the content; no names invented). Then recent
  posts (4/8) and the postcard.
- **Inner pages** are a `.desk`: a main sheet and a side column of separate small slips (`.chit`) on the ground.
  Service pages and About: photograph at sheet width (`.plate`, capped at 46vh so title and standfirst are on
  the first screen), letter overlapping it, title at full sheet width, and a sticky side column that starts
  below the photograph: an "In this letter" contents slip built from the page's own headings, other services,
  booking. Posts and guides: main sheet plus a sticky routing slip with the author's stamp
  (on small screens the slip is replaced by one typed meta line under the title). Lists: the title sits on the
  envelope itself; the blog leads with the newest post as a large picture sheet, the rest in a second sheet
  with white-bordered thumbnails. People: stamps straight on the envelope at three sizes, collaborators as a
  typed list on a sheet (no placeholder stamps). A person: portrait stamp and a slip on the left; on the right the name, the role once
  (front-matter description as the standfirst), a typed "Writes about" line built from the tags of their own
  posts, their writing, and the secure channels as a sealed enclosure. No biography is invented: the content
  has none yet. Contact: the
  form sheet plus three slips.
- **Small screens**: the title comes first; on dated pages the postmark shrinks to a round mark in the top
  corner, and on the home envelope it is hidden below 30rem (the stamp stays, "By air mail" sits beside it, and
  the typed address has one rule above it instead of a rule per wrapped line). List entries drop the postmark and the "From" so the typed meta fits one or two short lines.

## Motion

One moment: on the home page the postmark settles onto the stamp just after load (0.3s, scale and rotation only, so it is never invisible). Nothing is
scroll-triggered. Everything is switched off under `prefers-reduced-motion`.

## How the banned patterns are avoided

- **Centred hero over a photo/gradient**: the hero is an envelope front, left-aligned, with one button; the typed
  "To:" address does the job of a second line of persuasion. The photograph is below and behind it, undarkened.
- **Gradients, glass, glow, noise**: none. The only gradients are the hard-edged stripe and the stamp
  perforations.
- **Three identical icon cards**: services are a memo, a letter and a sealed envelope: three shapes, three
  treatments of the same bullet points, no icons.
- **Emoji / generic line icons**: none as decoration. The notice shortcode uses a typed label instead of an
  emoji. The only icons are the brand marks in the social and secure-contact rows, which are links.
- **Inter & co., system-ui**: see Type.
- **Pills, big radii, shadows on everything**: square paper, 2px buttons, shadows only where paper lies on the
  envelope.
- **Logo strips, fake stats, fake testimonials, stock phrases**: none. The testimonials are the site's own
  (owner's decision to keep them) and are shown as letters received, attributed exactly as the content
  attributes them. Copy is the site's own. The strings the theme adds are structural and true: "From / To" on the
  envelope (the "To" line is the About page's own description of the clients), "Re:", "Return address",
  "With aloha, the KilPen team" under the service letters and About, "Koa, office Rottweiler".
- **Everything centred / same rhythm / alternating blocks**: nothing is centred except the review strip; each
  home section has a different structure.
- **Fade-ups on scroll**: none.
- **All-caps labels**: capitals appear only where mail really has them (postmark, "By air mail / Par avion",
  "Return to sender", the legend on a stamp). Typed labels are sentence case.

## Templates

`index`, `_default/{baseof,single,list,terms}`, `about/list`, `authors/{list,single}` (with the full
`secure_contact` block and the icon row on the cards), `blog/{list,single}`, `client-security-guides/{list,single}`,
`contact/list` (form disabled when `contact_form_action` is empty; Turnstile markup kept, its script only loaded
when the form is live), `404`, pagination, the call-to-action section (`partials/reply.html`), and the shortcodes
accordion, button, gallery, image, notice, slider, tab, tabs, toc, video, youtube.

`partials/u.html` strips the base path so Hugo's `relativeURLs` pass produces links that work under `/f/`
(`relURL` and `.RelPermalink` would double it); `partials/dir.html` adds the trailing slash for menu links;
render hooks do the same for Markdown links and images. Photos go through `partials/img.html` (Hugo `Fill` /
`Resize` to webp with `srcset`). Koa's stamp is cut from the truck photograph with two anchored crops.

## Notes

- Light and dark follow `prefers-color-scheme`; the "Dark / Light" button in the header overrides and remembers.
- Tags print as the content writes them (`.Data.Term`), so "iOS" is not turned into "Ios".
- Koa has no photograph of his own in `assets/`; his stamp is the tightest usable crop of the truck photograph.
- axe (wcag2a, wcag2aa, wcag22aa) on twelve pages, light and dark: 0 violations. Home is about 73 KB of HTML, CSS
  and JS plus 178 KB of fonts if all eight load, photographs excluded.
- Hawaiian place names are written as the content writes them ("Hawaii"); Courier Prime has no ʻokina, so the
  typed address lines avoid it rather than fall back to another font.
- Preview with `hugo server --renderToMemory` (or a static build in a scratch folder) when several directions are
  being worked on at once: plain `hugo server` renders to disk in the shared `./public`, so two preview servers
  overwrite each other's pages.
