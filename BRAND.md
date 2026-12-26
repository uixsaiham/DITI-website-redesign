# DITI brand system (website)

Every section of the site uses the same small set of colours, type sizes, spacing and components, so it reads as one brand from top to bottom. The approach follows large university sites such as UCL: a fixed system, not section-by-section styling.

All values are tokens in `src/app/globals.css` (`:root`). **Use the token. Never type a new hex value or font size in a section.**

> Visual direction (since 26 Dec 2026): led by SOAS and Stanford: elegant serif headings, gold editorial blocks, generous space, calm cards. Ideas also come from Ravensbourne (brand shapes), Hull (italic accent words) and Kaplan (accordion + visual).

## 1. Colour: each colour has one job

| Role | Token | Use for | Never use for |
|---|---|---|---|
| Brand navy | `--navy`, `--navy-deep` | Headings, dark sections, footer, primary text on light | — |
| Action gold | `--gold`, `--gold-2` | Primary CTA buttons (`.btn-gold`), key figures (£ totals), highlights on navy | Body text, decoration on light backgrounds |
| Link blue | `--blue`, `--blue-2` | Links, icons, section labels on light backgrounds, active states | Large background areas |
| Soft tints | `--soft`, `--blue-soft`, `--gold-soft` | Alternate section backgrounds, icon tiles, feature cards | Text |
| Text on light | `--ink` (strong), `--muted` (body), `--muted-2` (placeholder) | Copy | — |
| Text on navy | `--on-dark` (strong), `--on-dark-2` (body), `--on-dark-3` (labels) | Copy in dark sections | — |
| Lines | `--line`, `--line-strong` | Borders, dividers | — |
| Status | `--success`, `--danger` (+ `-soft`) | Form feedback only | Decoration |

**Rule of thumb:** on a light background, the label above a heading is blue. On navy, it's gold. Gold is kept for the primary action (apply, enquire, book), so the next step is always obvious. Secondary actions use navy or glass.

**Dark surface:** every navy section, panel and card uses `--surface-dark`, so they all match.

## 2. Typography

- **Canela Deck** (`--font-title`) for every title: h1–h4 (including the hero headline), the mission statement, mega-menu titles and the cookie banner title. It is a licensed Commercial Type web font: the files go in `public/fonts/` as `CanelaDeck-Regular-Web`, `CanelaDeck-Medium-Web` and `CanelaDeck-Bold-Web` (`.woff2`, optionally `.woff`). Until they are added, titles use **Newsreader** (Google Fonts serif, with italics).
- Titles are light: h1/h2 weight 400, h3/h4 weight 500. A heading may set **one phrase in italic** as its accent (`.u-line` or `<em>`): blue on light backgrounds, gold on navy. No gradients or marker underlines in titles.
- **Sora** (`--font-head`) for labels, numbers and buttons. **Inter** (`--font-body`) for reading text. **JetBrains Mono** (`--font-mono`) only for small technical labels (menu group titles, code).
- One scale for every section:
  - Section label (`.kicker`): `--label`, uppercase, wide tracking, with the short rule before it
  - Section heading (`h2`): `--h2`
  - Panel heading (`h3` in fee card, form, finder, stack cards): `--h3`
  - Small card heading (`h3` in programme, step and audience cards): `--h4`
  - Two display exceptions: the horizontal-journey step titles and the form's "Thank you" message
  - Section intro paragraph: `--intro`
- Headings are sentence case. Only labels are uppercase.

## 3. Section anatomy: the same header everywhere

Every section opens with the same three parts, in this order:

```
— LABEL            ← .kicker (one to three words)
Section heading    ← h2, one idea, may highlight one phrase
Intro sentence     ← optional, one or two lines
```

Use `<SectionHead kicker title text light? />` from `src/components/SectionHead.tsx`. A section with a two-column (split) layout may place the same three parts left-aligned in its copy column, with the same classes.

## 4. Layout and rhythm

- Content width: `.site-wrap` (`--container`, 1200px).
- Vertical padding: `--section-y` (110px desktop, 84px under 1000px). Gap between the section header and its content: `--head-gap`.
- Section backgrounds follow the sequence **white → soft → navy**. Two neighbouring sections never share a background.

Current order: Hero (navy, gold block) · Find your programme (navy-deep) · About (white) · Mission (soft) · Pathway (navy) · Programmes (white) · Fees (soft) · Experience (white) · Who it's for (soft) · Campus (white) · Quality (navy) · Admissions (white) · FAQ (soft) · Apply (navy) · Footer (navy-deep).

## 5. Components

- **Buttons:** `.btn-gold` (primary action), `.btn-navy` (secondary on light), `.btn-glass` (secondary on navy). Hover changes colour only: buttons never move or animate.
- **Cards:** white with rounded corners (`--radius`), a thin `--line` border and a soft shadow. Icon tiles are rounded squares in a soft tint with a blue icon.
- **Editorial colour block** (inspired by SOAS): a large gold panel with navy text. Used for the hero message and the mission block only. Text on gold is always navy, and the primary button inside a gold block is `.btn-navy`.
- **Find your programme band** (SOAS "Our courses"): centred serif title, a white pill search with live results, outlined subject pills, and a "Why choose DITI?" row of gold serif figures.
- **Picture-style card headers:** programme and event cards open with a coloured header (navy, gold, blue-soft or navy-2) carrying brand shapes and an icon, standing in for photography until real photos exist.
- **Navigation:** plain text links (no pill container); the open item is underlined.
- **Brand shapes:** circles, rings and dot grids in gold, blue or white at low opacity, used as decoration inside navy, gold or soft panels (mission, "Who it's for" panel, event cards). They never sit behind body text.
- **Accordion + stage** (inspired by Kaplan): a list on the left; a navy panel on the right redraws for the open item. Used for "Who it's for".
- **Event cards** (inspired by SOAS "What's on" and Ravensbourne): a coloured art header with brand shapes and an icon, then type pill, date line, title and a text link. Show real dates only once confirmed; until then "Dates announced soon".
- **Logo:** always top-left in the header and in the footer, on a white rounded tile so it stays visible on navy.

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
