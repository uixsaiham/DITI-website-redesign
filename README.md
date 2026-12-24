# DITI – Dhaka Institute of Technology & Innovation · Website

Landing page built from the *DITI Business Plan & 5-Year Forecast (Draft 1.0)*.
**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3010
npm run build    # production build
npm start        # serve the production build
npm run lint     # type-check (tsc)
```

## Structure

```
src/
  app/
    layout.tsx        fonts (next/font: Sora, Inter, JetBrains Mono), metadata
    page.tsx          assembles the landing page sections
    globals.css       Tailwind import, @theme brand tokens, component styles + animations
    icon.svg          favicon
  components/
    Header.tsx        mega-menu header (data: `menu` in content.ts), ⌘K search, mobile accordion drawer   (client)
    Hero.tsx          hero: "UK Bachelor's Degree in just 3 years"
    HeroCanvas.tsx    interactive pixel-field canvas that reacts to the cursor           (client)
    HeroWidgets.tsx   rotating subject + Dhaka → UK flight-path visual
    WhyDiti.tsx       subject marquee + bento grid (cost bars, orbit graphic)
    Statement.tsx     mission in large type; words fill in as you scroll               (client)
    Pathway.tsx       horizontal scroll-driven 3-year journey + animated route tabs   (client)
    Programmes.tsx    Programme Finder (interest matching) + filter + top-up marquee  (client)
    Fees.tsx          tuition table + interactive payment planner                    (client)
    Experience.tsx    checklist + typing code card                                   (client)
    InfoSections.tsx  Audience, Campus (illustrative map), Quality, Admissions (stacking cards)
    Faq.tsx           accessible accordion with smooth height animation             (client)
    Apply.tsx         contact details + enquiry form (floating labels, validation, success state)
    Footer.tsx
    Effects.tsx       page-wide motion: scroll reveal, count-up, spotlight, 3D tilt,
                      magnetic buttons, scroll progress, back-to-top ring, active nav
    Icon.tsx          inline SVG icon set
  data/
    content.ts        ALL website copy, fees, programmes and FAQs: edit text here
public/
  logo-mark.svg
static-prototype/     the earlier plain HTML/CSS/JS version (reference only, safe to delete)
```

## Styling approach

**Brand rules live in [BRAND.md](BRAND.md)**: colour roles, type scale, section anatomy, background rhythm and component patterns. Read it before adding or restyling a section.
- **Tailwind v4** is loaded in `globals.css` (`@import "tailwindcss"`). Brand colours and fonts are defined in `@theme`,
  so utilities like `bg-navy`, `text-gold`, `bg-brand-blue-soft` and `font-head` are available everywhere.
- The bespoke design (glass cards, keyframe animations, bento grid, etc.) lives in `@layer components` in the same file,
  so Tailwind utility classes added in JSX still override it.
- All motion respects `prefers-reduced-motion`.

## Before launch: to do
- [ ] **Logo:** replace `public/logo-mark.svg` and `src/app/icon.svg` with the official files (current ones are approximations).
- [ ] **Contact details:** update `site.contact` in `src/data/content.ts` (currently placeholders).
- [ ] **Enquiry form:** connect to a CRM or email service. See the `TODO` in `src/components/Apply.tsx`
      (e.g. add `src/app/api/enquiry/route.ts`). It currently only validates and shows the success state.
- [ ] **Partners:** name UK university partners once agreements are signed (hero, pathway, FAQ).
- [ ] **Policies:** link the published Admissions, Fees/Refund, Privacy and Student Protection policies.
- [ ] **Photos:** add campus and student photography when available.
- [ ] Confirm the £4,950 top-up fee and the payment schedule with the partner university.

## Content notes
Confidential business-plan data (revenue, costs, profit, break-even, risk register) is intentionally **not** on the site.
Wherever top-up degrees are mentioned, the copy says they are subject to partner university approval.
