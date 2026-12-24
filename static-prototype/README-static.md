# DITI – Dhaka Institute of Technology & Innovation · Website

Static, single-page marketing site built from *DITI Business Plan and 5-Year Forecast (Draft 1.0)*.
No build step. Open `index.html` in a browser, or serve the folder with any static host.

```
index.html          page content (all sections)
css/styles.css      brand styles + responsive layout
js/main.js          mobile nav, scroll effects, programme filter, FAQ, form validation
assets/             logo mark + favicon (SVG)
```

## Sections
Hero (2+1 pathway card) · Why DITI + Vision/Mission · 2+1 Pathway & Routes A/B/C · Programmes (filterable) + top-up targets ·
Fees & payment plan · Student experience · Who it's for · Campus · Quality & governance · Admissions & events · FAQ · Enquiry form.

## Before launch: to do
- [ ] **Logo:** replace `assets/logo-mark.svg` and `assets/favicon.svg` with the official logo files (current ones are approximations).
- [ ] **Contact details:** phone/WhatsApp, email and campus address in the `#apply` section (marked `TODO`).
- [ ] **Enquiry form:** connect to the CRM or an email endpoint (see `TODO` in `js/main.js`). It currently only validates and shows a thank-you message.
- [ ] **Partners:** once UK university agreements are signed, name them in the hero, pathway and FAQ.
- [ ] **Policies:** link the Admissions, Fees/Refund, Privacy and Student Protection policies once published.
- [ ] **Photos:** add campus and student photography when available.
- [ ] Confirm the top-up fee (£4,950) and payment schedule with the partner university.

## Content notes
Confidential business-plan data (revenue, costs, profit, break-even, risk register) is intentionally **not** on the site.
Brand colours: navy `#0B1F4D`, blue `#1565C0`, gold `#E0960F`. Fonts: Sora (headings) and Inter (body) from Google Fonts.
