# DITI brand system (website)

Every section of the site uses the same small set of colours, type sizes, spacing and components, so it reads as one brand from top to bottom. The approach follows large university sites such as UCL: a fixed system, not section-by-section styling.

All values are tokens in `src/app/globals.css` (`:root`). **Use the token. Never type a new hex value or font size in a section.**

> Visual direction (since 26 Dec 2026): led by SOAS and Stanford: elegant serif headings, crimson editorial blocks, generous space, calm cards. Ideas also come from Ravensbourne (brand shapes), Hull (italic accent words) and Kaplan (accordion + visual).

## 1. Colour: each colour has one job

| Role | Token | Use for | Never use for |
|---|---|---|---|
| Brand charcoal | `--charcoal`, `--charcoal-deep` | Headings, dark sections, footer, primary text on light | — |
| Action crimson | `--brand`, `--brand-light` | Primary CTA buttons (`.btn-gold`), key figures (£ totals), highlights on charcoal | Body text, decoration on light backgrounds |
| Link crimson | `--brand`, `--brand-light` | Links, icons, section labels on light backgrounds, active states | Large background areas |
| Soft tints | `--soft`, `--tint`, `--tint-2` | Alternate section backgrounds, icon tiles, feature cards | Text |
| Text on light | `--ink` (strong), `--muted` (body), `--muted-2` (placeholder) | Copy | — |
| Text on charcoal | `--on-dark` (strong), `--on-dark-2` (body), `--on-dark-3` (labels) | Copy in dark sections | — |
| Lines | `--line`, `--line-strong` | Borders, dividers | — |
| Status | `--success`, `--danger` (+ `-soft`) | Form feedback only | Decoration |

**Two brand colours only (since 27 Dec 2026):** charcoal `#1B1517` and crimson `#B0122E`. Everything else is white, neutral grey, or a lighter or darker step of these two: `--brand-light` `#FF8088` for accents on charcoal, `--brand-deep` `#8A0D23` for hover, `--tint` for pale panels. Do not add a third hue. Text on a crimson fill is always white.

**Flat colour:** no gradients between colours and no coloured glows. Dark shades over photos are allowed so text stays readable. The button classes keep their original names: `.btn-gold` is the crimson primary button and `.btn-navy` is the charcoal one.

**Rule of thumb:** the italic accent in a heading is crimson on light backgrounds and light crimson on charcoal. Solid crimson is kept for the primary action, so the next step is always obvious. Secondary actions use charcoal or glass.

**Dark surface:** every charcoal section, panel and card uses `--surface-dark`, so they all match.

## 2. Typography

- **Edict** (`--font-title`, bold) for every title, with no exceptions (client request, 29 Dec 2026): h1–h4 (including the hero headline), FAQ questions, the mission statement, mega-menu titles and the cookie banner title. It is a licensed Schick Toikka web font: the files go in `public/fonts/` as `Edict-Regular` and `Edict-Bold` (`.woff2`, optionally `.woff`). Until they are added, titles use **Newsreader** (Google Fonts serif, with italics).
- Titles are bold (weight 700) at every level. A heading may set **one phrase in italic** as its accent (`.u-line` or `<em>`): crimson on light backgrounds, light crimson on charcoal. No gradients or marker underlines in titles.
- **Manrope** (`--font-head`, `--font-body`, `--font-mono`) for everything that is not a title: reading text, labels, numbers, prices, menu and buttons (client request, 29 Dec 2026; it replaced Sora, Inter and JetBrains Mono). No monospace fonts, no spaced-out capitals and no outlined pill tags: they look like a template. Small labels are in sentence case. Manrope has no italic, so do not use italics outside titles.
- **Section titles take two lines at most**, at every screen size. Full-width sections use `--h2`; titles beside a photo, form or list use `--h2-col`. Put `<br className="h-br" />` where the meaning breaks (large screens only); smaller screens balance the lines.
- One scale for every section:
  - No section labels: sections never carry the small uppercase label (`.kicker`) above the heading (removed 27 Dec 2026 at the user's request)
  - Section heading (`h2`): `--h2`
  - Panel heading (`h3` in form, finder, stack cards): `--h3`
  - Small card heading (`h3` in programme, step and audience cards): `--h4`
  - Two display exceptions: the horizontal-journey step titles and the form's "Thank you" message
  - Section intro paragraph: `--intro`
- Headings are sentence case. Only labels are uppercase.

## 3. Section anatomy: the same header everywhere

Every section opens with the same two parts, in this order:

```
Section heading    ← h2, one idea, may highlight one phrase
Intro sentence     ← optional, one or two lines
```

Use `<SectionHead title text light? />` from `src/components/SectionHead.tsx`. A section with a two-column (split) layout may place the same two parts left-aligned in its copy column, with the same classes.

## 4. Layout and rhythm

- Content width: `.site-wrap` (`--container`, 1200px).
- Vertical padding: `--section-y` (110px desktop, 84px under 1000px). Gap between the section header and its content: `--head-gap`.
- Section backgrounds follow the sequence **white → soft → charcoal**. Two neighbouring sections never share a background.

Current order: Hero (full-bleed photo story) · Find your programme (charcoal-deep) · Why choose DITI? (soft) · About (white) · Mission (soft) · UK photo band (full-bleed photo, crimson block) · Pathway (charcoal, photo on each year card) · Programmes (white) · Fees (soft) · Experience (white) · Who it's for (soft) · Life at DITI (charcoal) · Campus (white) · Quality (charcoal) · Admissions (white) · FAQ (soft) · Snapshots photo ribbon (white) · Apply (charcoal) · Footer (charcoal-deep).

## 5. Components

- **Buttons:** `.btn-gold` (primary action), `.btn-navy` (secondary on light), `.btn-glass` (secondary on charcoal). Every button shares one hover effect (client request, 28 Dec 2026): a flat colour fills it from the bottom in five square steps and its arrow slides 5px. White fills on dark or crimson backgrounds, charcoal or crimson on light ones (`--fill`, `--fill-ink`). Text links draw a line under the words. The button itself never moves, lifts or glows.
- **Cards:** white with rounded corners (`--radius`), a thin `--line` border and a soft shadow. Icon tiles are rounded squares in a soft tint with a crimson icon.
- **Editorial colour block** (inspired by SOAS): a large crimson panel with white text. Used for the mission block and the UK photo band only. Text on crimson is always white, and the primary button inside a crimson block is `.btn-navy`.
- **Header search**: icon only, a 50px charcoal square. On hover white fills it from the bottom in five steps and the icon turns crimson, grows and tilts slightly.
- **Find your programme band** (SOAS "Our courses"): centred serif title, a white pill search with live results, and outlined subject pills.
- **Why choose DITI?** opens with the title beside a one-sentence answer, then the name spelled out: four joined tiles (crimson, white, charcoal, pink), each with a letter from the logo lettering, its word (Dhaka, Institute, Technology, Innovation) and one reason. Letters build upwards once. Below (layout from the Northumbria-style reference): three oversized statements in the title font that alternate left and right between thin charcoal rules, each with a pixel-edged photo on the other side. The key phrase is in crimson italic, like every other title. Use real DITI facts only: no rankings until DITI has them.
- **Photography** (as on SOAS, Stanford, Ravensbourne, Hull, Kaplan): photos lead the page. Files live in `public/images/` and are shown with `next/image` (`fill`, `object-fit: cover`), with a charcoal gradient shade wherever text or icons sit on a photo. They are free Unsplash stock photos for now; sources are listed in `brand/PHOTOS.md`. Swap in real DITI photos when you have them. Choose a photo by what the text next to it says: people in the Dhaka years look like DITI students (South Asian, women and men, some wearing hijab), UK photos show the UK, and each course shows its own subject. Do not use photos with another university or school's name, protests, or recognisable UK campuses (no partner is confirmed). **Never use the same photo twice on the page** (client request, 29 Dec 2026): every section, card, tile and ribbon item has its own. The menu may preview the photo of the section a link leads to, but no photo appears twice inside one menu panel. Any section showing stock photos of a campus or students carries a small "Illustrative" note.
  - Programme and event cards open with a photo header; the icon sits on it as a frosted-glass tile.
  - **UK photo band:** a full-width London photo with an overlapping crimson editorial block.
  - **Life at DITI:** one full-width photo standing on four charcoal blocks. The chosen block turns crimson and rises like a lift into the photo, which changes square by square from that block outwards. No pixel character here. All text is always visible. On phones the photo stays in view while the stories scroll.
  - **Quality framework** (`Quality.tsx`): three plain content cards (white, crimson, charcoal), no photos. Each has a stepped corner with one loose square, a small solid symbol in logo squares, a title and five points. The symbol has one part per point: columns of a building, panels of an umbrella, lines of a page. Pointing at a point fills its row and lights its part, and the other way round. The symbol builds once on arrival; nothing else moves by itself. Keep it uncluttered: background grids, extra details and shading were rejected as too busy (29 Dec 2026).
  - *Campus* (`Campus.tsx`): information first, nothing hidden. Title, text and planned areas beside one large photo with a stepped side; then four joined blocks (photo, name, large planned figure, one line); then the other planned facilities in a row. Figures are always shown as the planned range.
  - *Fee reveal* (Fees): a graduation photo behind a grid where one square is £50. Paying clears squares from left to right with a pixelated front, by slider or by choosing a payment. It plays once on entry. The figures come from `fees` and `instalments`; the total must stay a multiple of £50 and at most £11,000 (220 squares).
  - *Launchpad* (Experience): four photo columns that climb from left to right like the bars in the logo, running from tint to charcoal to solid crimson. The heading fills the space above the lower steps.
- **Hero** (redesigned 27 Dec 2026): a full-width photo story of the 3-year journey (Year 1 Dhaka, Year 2 Dhaka, Year 3 UK) under a charcoal shade, with the brand pixel canvas on top. Left: headline (white, "3 years." in crimson italic), subject rotator, lead, `.btn-gold` + `.btn-glass`, three count-up figures. Right: the DITI mark as a pixel window (`PixelWindow`): a solid D, two rising bars and loose squares, filled with a photo of that year's city. Hero photos show cities only, never people, because the loose squares would cover a face: modern Dhaka roads and buildings for Years 1 and 2, London landmarks for Year 3. The squares turn over in a wave when the year changes and part around the cursor. A square-edged plinth holds the fee for the year and the total. Bottom: three story tabs with progress bars that advance on their own every 7 seconds; they pause on hover, off-screen and for reduced motion. Photo and mark move apart slightly with the mouse for depth.
- **Photo interactions** (hover effects only change photos and colour; buttons follow the shared fill effect):
  - *Dhaka | UK stage* (Why DITI): two photos with a draggable diagonal divider that rests at two thirds, for two years in Dhaka and one with a UK university. The fee ticket below is drawn to scale; pointing at a year moves the divider to that place. The divider also works with the arrow keys.
  - *Programme finder* (Programmes): six photo tiles for what a student enjoys; a chosen tile turns crimson with a tick. The panel beside it shows the best match straight away, with the next matches as bars.
  - *Subject strips* (Why DITI, technology card): five photo strips, one per subject, leaning 10 degrees with thin (2px) white dividers between them (the photos themselves stay upright). The chosen strip opens, gets a brand-colour tag, and the link below names the matching course. Skyline pixel edge along the bottom.
  - *Three-year journey* (`Pathway`): three joined spreads that travel sideways as you scroll. Photo on the left, flat colour on the right, meeting in a stepped pixel edge down the side. White and soft pink are the Dhaka years, crimson is Year 3. Year and place, title, one sentence, three key points with square markers, fee. No tag pills or counters. A simple white plane symbol (✈) flies along the Dhaka to UK line as you scroll.
  - *Routes* (`Routes`, "Choose the route that suits you"): three full-width photo panels, no tabs. On hover the photo zooms gently (1.07) and its pixel edge rises one square. Each photo steps down in squares into one flat colour (crimson, white, dark charcoal). One plain headline says where you study, then who it suits, one figure and a link that picks that route in the enquiry form.
  - *5 steps* (`Admissions`): five flat cards from tint to charcoal to crimson with the stepped corner and one loose square. On scroll each card slides over the one before, which keeps its number and title showing as a strip, so the end state is a full list with the last step open. Five large bars, as in the logo, grow to the current step when a card arrives. No icons, borders or shadows. Short screens and reduced motion get a plain list.
  - *Ways to meet us* (`Admissions`): a full-width checkerboard, the logo squares at full size. Four photo squares alternate with four flat colour squares (crimson, tint, charcoal, tint); the second row is swapped. Each colour square holds a title, one sentence and a link, and bites into its photo with three small squares that grow on hover while the photo zooms. The whole pair is clickable. No icons or type tags.
  - *Enquiry* (`Apply`): two full-height halves. Left: a classroom photo stepping down into crimson, the closing line and plain contact details (no icon cards). Right: the form on white, with labels above single-line fields; a crimson line draws across the active one. A staircase of six squares beside the title fills by one square for each completed answer.
  - *Pixel edge* (signature photo style, `Pixels.tsx`): squares from the logo break up one edge of a photo. Use only the page colour, `--brand` and `--brand-light`, one version per section: even edge (Career-ready), staircase corner (UK-aligned quality), large skyline blocks (UK band), loose scatter (Experience, menu, FAQ), fine edge (course cards). Keep it off faces and away from text, and leave other photos plain so it stays special.
  - *Cursor preview* (Find your programme subject pills): a tilted photo follows the mouse; hidden on touch screens.
  - *Photo stage* (Who it's for): one clear photo per audience, cross-fading with a slow zoom. Nothing covers the photo (client choice, 29 Dec 2026): the title and round icon buttons sit in a charcoal bar below it.
  - *Photo fan* (Mission, vision card): three framed photos that spread out on hover.
  - *Photo ribbon* (Snapshots): two rows drifting in opposite directions; hover pauses the row, dims the others and shows a caption.
  - *Parallax* (UK band) where the browser supports scroll-driven animation.
  - Every moving effect stops for visitors who choose reduced motion.
- **Navigation bar:** always visible and never moves while scrolling. A charcoal bar held between two solid blocks: the logo on white at the left and "Apply now" in crimson at the right. Both blocks break into the bar in pixel steps (`Pixels` map `edge`). Items sit together in the centre in sentence case, not capitals. Hover changes the text colour only; the open item becomes a white tab that steps down into the panel; the current section has a small pixel pair under it. Search is a labelled button, icon only on smaller laptops.
- **Menu panel:** full width, in three parts. Left: a live photo stage with a pixel edge; its photo, title and text change to preview whichever link is pointed at. At its foot is a mini infographic for that menu (`track` in `content.ts`: study years, programme counts, fees to scale, campus figures, application steps). Right: three link columns with pixel markers. Bottom: a charcoal strip with quick links and contact details. On phones the panels are accordions with a small photo banner and the descriptions under each link.
  - *Menu motion:* a new photo wipes in from the links in ten rows of squares with a crimson edge in front (0.6s); the pointed-at link fills from the left and gains the pixel pair; the caption rises. The panel unrolls from under the bar in half a second. One white tab serves the whole menu: it rises under the first item, then glides to the next, and every panel plays the same full opening, unrolling over the one before it. On opening, the columns rise in turn and the photo's pixels pop in. Reduced motion turns all of it off.
- **Brand shapes:** circles, rings and dot grids in crimson or white at low opacity, used as decoration inside charcoal, crimson or soft panels (mission, event cards). They never sit behind body text.
- **Accordion + stage** (inspired by Kaplan): a list on the left; a photo panel on the right changes with the open item. Used for "Who it's for".
- **Event cards** (inspired by SOAS "What's on" and Ravensbourne): a coloured art header with brand shapes and an icon, then type pill, date line, title and a text link. Show real dates only once confirmed; until then "Dates announced soon".
- **Footer street** (`FooterScene.tsx`): the 2+1 pathway as a pixel scene. A rickshaw passes Dhaka landmarks, takes off as a plane, lands on Tower Bridge and drives on as a red bus. It plays by itself (about 18s) and does not react to the mouse. Wheels turn, the driver pedals, and one vehicle changes into the next through shrinking squares, as in the logo. Clouds, river and a faint back row of roofs move slowly for depth. Large clocks and the clock tower show the real time, and more windows light up in the evening. The year labels under the road light up in step. Buildings are white at low strength. Two landmarks are the only exceptions to the two-colour rule, shown in their real colours: the Shaheed Minar (white marble, Bangladesh flag red `#F42A41` and green `#006A4E`) and Tower Bridge (pale stone, blue `#4A9BD6` and `#24599C`, red `#C8102E`). Do not use these colours anywhere else. With reduced motion nothing moves and all three travellers are shown.
- **Logo:** the DITI mark drawn on a 13 by 12 grid of squares (`Logo.tsx`), matching the pixel window in the hero, with the matching `Wordmark` lettering beside it (stairs inside the D, a square dot on the last I) and the full name in Manrope semibold. The name always sits in two lines under the lettering; on small screens it is left out. Logo files for print and other uses are in `brand/logo/final-logo/`. Charcoal with crimson bars on white; white with light crimson bars on charcoal (`Brand light`, footer). On screen the mark is alive: a wave of shrinking squares crosses it from bottom left to top right, then it rests as a solid mark (off for reduced motion; the lettering never moves). Its height is a multiple of 12px so the squares stay sharp, and never rotate it or add a tile or shadow. The browser icon is the same mark on a charcoal square. Always top-left in the header, on the solid white block.

## 6. Voice

Plain, warm and specific. Lead with what the student gets ("A UK Bachelor's in 3 years"). Keep facts accurate:

- UK top-up is always "subject to partner university approval".
- No partner university is named until agreements are signed.
- Campus details are described as planned until confirmed.
- Internal business-plan figures (revenue, costs, profit, risks) never appear on the site.

## Adding a new section: checklist

1. Start with `SectionHead` (label, heading, optional intro).
2. Pick a background that differs from both neighbours.
3. Use only tokens for colour, size and spacing.
4. Use the button and card patterns above. Add no new button styles.
5. Check it at 1440px and 390px.
