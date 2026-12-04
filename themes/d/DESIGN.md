# Direction D: Survey

## The idea

KilPen works from Honolulu, between the Koʻolau ridge and the sea, for clients thousands of miles away. Direction D
sets the site as **one survey sheet of the firm, read mauka to makai**: the home page starts on the ridge and every
page ends at the shore. Two drawn things carry it:

1. **The ridgeline.** The firm's own photograph (Christopher F., Elmer and Koa with the truck) has the Koʻolau
   behind it. `tools/skyline.py` reads the skyline out of that photograph and carries the line on past both edges
   of the frame, so on Home and About a single maroon line (2.25 px, with three fainter echo lines below it, like
   the contours under a crest) runs across the sheet and becomes the real ridge where it meets the photo. At every
   width the photograph is cut out along that ridge, so the sky is paper and the line is the top of the picture. This is the site's signature, and it is why the contours are *this* ridge and not a
   pattern.
2. **The relief.** One relief was drawn for the site (`tools/relief.py`: a fluted windward pali, a sinuous crest,
   knife ridges and valleys falling to a coastal plain with two tuff cones, then a reef shelf and open water).
   Each section of the site opens on a different landform from that one sheet: the crest (Home, People, 404),
   the knife ridges (service pages), the valley mouths (guides), the plain and its tuff cones (blog), the shore
   (contact). Long articles carry no relief at all, only the ticked edge of the sheet. The coastline is the top
   edge of the footer, the only place the water blue appears.

Photographs are the plates: large, unframed, running off the edge of the sheet.

What it is not: no mountain silhouette, no parallax, no gradient sky, no hiking-brand badge, no compass-rose logo,
and no relief used as wallpaper behind text.

**Honesty rule.** The relief is drawn, not surveyed, and the footer says so. The ridgeline is real inside the
photograph and drawn outside it. Nothing is labelled with invented precision: no spot heights, no contour values,
no grid numbers. The only figures on the site are true ones: Honolulu's position (21°18′N 157°51′W), Hawaiʻi
Standard Time (UTC−10, no daylight saving), and the distance to California (about 2,400 miles), which is what the
footer's scale bar measures. Nothing is invented about clients.

**The brand's own cue.** The KilPen wordmark is a stencil. The line work is cut the same way: index contours and
the ridgeline carry stencil bridges (short breaks at regular intervals), as do the legend's solid line sample and
the blocks of the scale bar. The truck's circuit traces are left to the photograph; they are direction B's motif.

## Type

| Role | Face | Why |
|---|---|---|
| Names and titles (h1, h2, standfirsts, captions, quotes) | **Old Standard TT** 400 roman and italic (Alexey Kryukov, OFL 1.1) | A Scotch "modern": the sharp, upright roman and the true italic of late-19th and early-20th-century survey reports and engraved sheet titles. Map lettering sets place names in roman and anything to do with water in italic; the site keeps that rule (see below). One weight only, so hierarchy comes from size and from roman against italic, never from bold. |
| Legend text (body, navigation, labels, forms) | **Libre Franklin** variable 100–900, roman and italic (Impallari Type, OFL 1.1) | Franklin and News Gothic are the American gothics of mid-century sheet margins: scale notes, legends, road classifications. Sturdy at 18 px for long security guides, with proper tabular figures for dates and coordinates. |
| Code | system monospace stack | Posts carry commands; a third webfont isn't worth the weight. |

Both families are self-hosted woff2 from Fontsource 5.3.0 (`static/fonts/`, licences alongside): 111 KB for the latin
files. The latin-ext files (kahakō vowels: ā ē ī ō ū) are declared with a `unicode-range`, so a browser only fetches
them on a page that uses those letters. Both latin files include the ʻokina (U+02BB), primes and the degree sign.
None of Inter, Roboto, Open Sans, Poppins, Montserrat, Space Grotesk, JetBrains Mono, IBM Plex, DM Sans or Fraunces
is used, and none of the faces from A, B or C.

**Lettering rules, taken from sheet lettering:**

- Names of things (page titles, section titles, people) are Old Standard roman, sentence case. Small headings
  (h3 and below in running text) are Libre Franklin semibold: one weight of Old Standard goes thin under 1.5rem.
- Sentence case is applied by the theme to everything the firm names itself: page titles, menu and footer links,
  and headings inside the firm's own pages (`_markup/render-heading.html`, `partials/sc.html`). Article titles
  and the headings inside blog posts and guides are left as their author wrote them, because they are full of
  product names a rule cannot tell from ordinary words.
- Anything said *about* a thing (standfirsts, plate captions, quotes) is Old Standard italic.
- Water is italic and blue: "Pacific Ocean" in the footer, and nothing else.
- Relief is leaning gothic capitals, widely spaced, set along the feature itself: "Koʻolau Range" follows the crest
  line of the drawing on the home sheet, inside the relief, not above the title. The map labels ("Koʻolau Range",
  "Pacific Ocean" and "Limit of survey" on the 404 page) are the only letter-spaced lettering on the site. There
  are no all-caps eyebrow labels.
- Everything in the margin (navigation, legend, dates, forms) is upright gothic, sentence case.

Scale (18 px base, ratio about 1.25): 0.8125 · 0.875 · 1 · 1.25 · 1.5 · 1.9 · 2.75 · 5.25 rem. The top three steps
are fluid. Body measure is capped at 66ch, line height 1.6. Display line height 1.02 to 1.15.

## Colour

Printed-sheet colours: white paper, a brown line plate, black lettering, one blue plate for water.

| Token | Light | Dark (the sheet at night) | Use |
|---|---|---|---|
| `--paper` | `#FCFCF8` | `#1A1513` | The sheet. White, not cream: A is grey newsprint, B drafting film, C warm paper. |
| `--paper-2` | `#F2F0E9` | `#241D1A` | Code, form fields, table heads |
| `--tint` | `#F5E8E4` | `#301A1C` | The "built-up area" tint of a topographic sheet: the one tinted panel per page |
| `--ink` | `#241C1A` | `#EFE8E1` | Lettering |
| `--ink-2` | `#5A4E4A` | `#B9ACA4` | Secondary lettering |
| `--maroon` | `#86202B` | `#A32A36` | Solid fills: buttons, station marks |
| `--maroon-ink` | `#86202B` | `#F2ABA4` | Maroon as type: titles (maroon in light, rose in dark; 9:1 on the dark paper), links |
| `--contour` | `#B98478` | `#6E4B43` | The line plate (index lines at full strength, intermediates at half) |
| `--contour-strong` | `#9A5548` | `#A06C60` | The ridgeline |
| `--rule` | `#DAD0C9` | `#3B302C` | Hairlines |
| `--water` | `#236382` | `#8CC3DA` | Water lettering, the coastline |
| `--sea` / `--sea-line` | `#DDEBF0` / `#8DB6C8` | `#10232C` / `#2C5568` | Footer only |

Maroon is the dominant ink: titles, links, buttons, the contour plate (a maroon-brown) and the station marks. Blue is
confined to the footer. There is no green. All text pairs meet WCAG AA in both modes (body 15:1, secondary 7.6:1,
maroon on paper 8.6:1, water on paper 6.3:1; dark: body 14:1, links 9:1, button text on maroon 6.9:1).

## Grid and spacing

- Sheet width 1312 px, side margin `clamp(20px, 4.5vw, 64px)`, 12 columns with a 32 px gutter.
- Text is left aligned everywhere. Asides (contents, station data, pointers) sit in a right-hand legend column,
  the way a sheet keeps its legend in the right margin. Nothing is centred.
- Photographs bleed. On desktop the home plate takes 60% of the width and runs off the right edge; the IT
  operations photograph runs off the left; the truck photograph runs off the left across two thirds of the sheet.
  Photo sizes are set by the layout, not by the current source files (owner decision: better images will follow). On a phone there is one rule: a photograph starts at the text margin and runs off
  the right edge. The truck photograph follows the same rule; its sky is clipped away along the traced ridge
  (`--sky`, a clip polygon written by `tools/skyline.py`).
- Spacing scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 112 px. Section rhythm varies on purpose: the home sheet runs
  hero (tall), legend (dense), remarks (quiet, narrow), plate with the closing note (wide), shore.
- Radius is 2 px on buttons and fields and nowhere else. Portraits are round because a survey mark is a round disc.
- No shadows.

## The motif and its furniture

- **Ridgeline** (`tools/skyline.py` → `layouts/partials/skyline.html`, an inline SVG of about 4.5 KB, which wraps the photograph).
  Inside the photograph's width it is the traced skyline; outside it is a calmer continuation with three echo
  lines at half strength and less. The home page's closing note sits directly under the line. It scales with the photo, so
  it registers at every width.
- **Relief** (`tools/relief.py` → `static/relief/*.svg`). A height field contoured with marching squares, cut into
  five bands (`crest`, `band-valleys`, `band-mouths`, `band-plain`, `band-coast`) plus the shore. The SVGs are CSS
  masks over a `--contour` fill, so the colour follows the theme. A band is always wider than the viewport, so it
  never stops short. No band sits behind text. The three low-ground bands are drawn with fine contours and
  heavier index lines so they read as terrain; the coast band is cropped so only whole coastline shows.
- **Neatline.** Section edges are a 1 px line with short ticks, like the edge of a sheet.
- **Station mark.** A triangle with a centre dot marks Honolulu: once on the home sheet, once on the contact page,
  once in the footer.
- **Survey disc.** Portraits sit in a ringed disc with four ticks.
- **Legend.** The three services are set as a map legend: three ruled rows, each led by a line sample drawn across
  its own column (a heavy kept line with one stencil bridge, a thin long-dashed route, a dotted line with a
  point), then name and remark, then the features in two columns. The rows run the full sheet width under one
  wide photograph that runs off the left edge, with the section title beside it.
- **Scale bar and north arrow.** Once each, in the footer. The bar measures the open water to California.
- **Unsurveyed.** The 404 page is the edge of the survey: the crest stops at a dashed limit, and the way back onto
  the sheet is listed on the far side.

## Pages

- **Home.** The crest across the top with its name on it; the title at the left; the team photograph as the one
  framed plate, 60% wide and off the right edge; the station and four facts on clean paper below. Then the legend
  (services), remarks (testimonials, only while `sections/testimonial.md` is enabled), recent writing, and the
  truck photograph with the ridgeline running out of it and the closing note set beside it on the sheet.
- **Service pages.** Title on the knife-ridge band, that service's own photograph large and off the right edge,
  then prose with a contents list in the legend column. The content ends with its own call to action, so no
  second closing block is added.
- **About.** No band: the ridgeline crosses the sheet above the title and runs into the truck photograph, which
  fills the right 60% of the first screen. The text follows at reading width with two pointers in the legend column.
- **People.** The two principals as survey discs at equal weight with their contact marks; partners as a ruled
  list. A person's page sets the secure-contact block as station data: a ruled table of label, value and QR code.
- **Blog and guides.** A gazetteer: dated, ruled rows; the newest post leads with its image. Articles open on a
  bare ticked edge, with no relief competing with a long read.
- **Contact.** The form (disabled on the preview) on the shore band, with station data beside it: position, time
  zone and the current time in Honolulu.
- **404.** The edge of the survey.

## How the banned patterns are avoided

- **Centred hero over a gradient or darkened photo:** the hero is left aligned on white paper; the photograph is a
  large plate at its natural colour, never a backdrop.
- **Gradients, glass, glow, mesh, noise:** none. The only gradient is a mask that thins the line work under text.
- **Three identical cards / alternating image and text:** the services are three ruled legend rows under one
  photograph. No cards, no icons, no alternation.
- **Emoji / generic line icons:** none as decoration. Notices carry a word ("Note", "Warning"), not a glyph. The
  only icons are the labelled secure-contact and social marks on the people pages.
- **Default fonts:** see Type.
- **Pills, big radius, shadows:** 2 px radius, no shadows, no pills.
- **Logo strips, fake stats, stock phrases:** none. Link text says where it goes ("About IT operations").
  Figures on the site are geographic facts only.
- **Everything centred / same rhythm / alternating blocks:** see Grid. Interior pages open six different ways
  (five landform bands and the bare article edge), and About opens on the ridgeline.
- **Scroll fade-ups:** there is no scroll-triggered motion at all. Motion is limited to menu and tab state changes.

## Notes

- Code blocks use class-based Chroma (`_markup/render-codeblock.html`) coloured from the tokens, so the inline
  Monokai in the shared `hugo.toml` never reaches the page.
- `partials/u.html` strips the site's base path from root-relative URLs so Hugo's `relativeURLs` pass can
  relativise them under `/d/`. The 404 page gets a path-only `<base>` so it works at any depth and on any host.
- `partials/sc.html` sets front-matter Title Case headings in sentence case, keeping proper nouns and acronyms.
- Analytics is not loaded while `params.noindex` is true.
- Words the theme sets itself (the four facts under the hero, captions, alt text, the pointers on About and
  Contact, the footer notes, the 404 text) are in `data/sheet.toml`, not in templates.
- One logo file is fetched per mode (`partials/logo.html`, a `<picture>` with a dark `<source>`; `site.js` keeps it
  in step with the Dark / Light switch).
- Accessibility: axe-core 4.12 reports no violations on home, about, people, a person, blog, a post, a service
  page, guides, contact and 404, in light and dark. Every aside is a named landmark; scrollable code blocks and
  tables are focusable and labelled; menus close on Escape and on focus leaving them. In the phone menu the
  "About" and "Services" groups are plain labels over labelled lists, not buttons. The About page's content
  starts its sections at `###`, so that layout promotes them to `h2` to keep the heading order unbroken.
- Weight: the home page without photographs is about 260 KB uncompressed in light mode (HTML 22, CSS 42, JS 4,
  four latin font files 111, crest and shore relief 25, logo 38, favicon 23). The crest SVG is 19 KB;
  the first round's ridge was 65 KB.
- Previews: `hugo server --renderToMemory`, or a static build into a private folder. Never into `public/`.
- Screenshots of every page type are in `screens/` (desktop 1440 and mobile 390, light and dark).
