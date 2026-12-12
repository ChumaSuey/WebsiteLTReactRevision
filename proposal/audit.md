# Lezama Team — Correction Proposal

**Site reviewed:** https://lezamateam.com
**Captured:** 2026-12-11
**Scope:** Home, Websites, Work, Preview — EN and ES
**Platform:** GoHighLevel / LeadConnector funnel, one custom-code block (HTML + scoped `.lz` CSS + vanilla JS)

---

## Verdict

The design is not the problem. The typography system, the narrative order and the writing are
better than most local agency sites, and the code is more careful than it needs to be: semantic
sections, `aria-labelledby`, `focus-visible`, `prefers-reduced-motion`, native `<details>` FAQ,
WebP images with dimensions set, and a hero image with `fetchpriority="high"`.

What is missing is **proof, price and a phone number** — plus the measurement to know whether any
change worked. The nineteen fixes below are ordered by what it costs to skip them.

---

## The six P0 blockers

### 1. “No calls” contradicts “Book a Free Call”

The trust badge appears four times and says **No calls**, while the button next to it says **Book a
Free Call**. A visitor reads that as “this company does not want to talk to me”. The intent is “no
cold calls”. Say that.

| EN | ES |
| --- | --- |
| ~~No calls~~ → **No pressure** | ~~Sin llamadas~~ → **Sin presión** |

### 2. Three Spanish links return 404

Crawled all 16 internal links. The English tree is clean; the Spanish tree is not:

| Link | Where | Status |
| --- | --- | --- |
| `/es/portafolio` | Spanish main nav | **404** |
| `/es/privacidad` | Spanish footer (legal) | **404** |
| `/es/terminos` | Spanish footer (legal) | **404** |

The four Spanish pages that do exist use different slugs (`/es/sitios-web`, `/es/servicios`,
`/es/vista-previa`, `/es/contacto`), so this looks like a rename that was only half applied.

Ship the quick version today — point those three links at the English pages — then create the
Spanish pages at the expected slugs. Legal pages missing in the language you advertise is a
compliance problem, not just a UX one.

### 3. The pricing page has no prices

`/en/websites` sells **Basic / Growth / Scale** with the headline “Three levels. One goal: more
clients.” and contains **zero** dollar amounts. It forces the call the site promises to avoid.

Add a `from $X` anchor to every tier. A range is enough; it filters bad leads and pre-frames the
conversation.

### 4. There is no proof

- 0 testimonials
- 0 review counts
- no photo of the owner
- 2 of the 3 portfolio items are labelled **Concept**

The page’s strongest claim is “No middlemen. Just the owner.” — and the owner is invisible. Add:

1. Two real quotes with name, trade, city and photo.
2. A Google review count and rating strip.
3. A photo of Sergio in the owner section, with his name.

Do not publish placeholder names. The component is built; the content is the blocker.

### 5. No way to call

Both high-intent pages (`/websites`, `/work`) contain **0 forms**, and the whole site contains
**0 `tel:` links**. On a phone, a visitor who wants to call cannot.

Add an inline form that posts to a GHL inbound webhook (so the CRM workflow keeps working) and a
`tel:` + `sms:` pair in the header.

### 6. Nothing is measured

No GA4, no GTM, no Meta pixel, no heatmap tool on any of the six URLs. No event fires on form
submit. Without that, none of these fixes can be evaluated.

---

## What is already good — keep it

- Barlow Condensed / Inter pairing, used consistently.
- Section rhythm and the problem → offer → proof → process → owner → FAQ → CTA order.
- Native `<details>` FAQ that still works without JavaScript.
- Image discipline: WebP, width/height, `loading="lazy"` below the fold.
- FAQ and LocalBusiness JSON-LD already exist; they only need the local fields.
- `prefers-reduced-motion` handling, `:focus-visible` rings, `aria-expanded` on the menu button.

---

## Measured issues

| Check | Result |
| --- | --- |
| `robots.txt` | **0 bytes** (HTTP 200, empty) |
| `sitemap.xml` | Valid XML, **0 URLs** |
| `hreflang` link tags | **0** on every page |
| Broken internal links | **3 of 16**, all in Spanish |
| Canonical | Present on `/`, `/en`, `/es`, `/en/websites`; **missing** on `/en/preview` |
| `og:url`, `og:locale` | Missing |
| Analytics vendors | **0** |
| Font weights | **8** across 2 families; 5 are enough |
| Testimonials / reviews | **0 / 0** |
| Phone links | **0** |
| HTML weight | 185–267 KB per page (≈85% is GHL builder CSS) |

---

## Order of work

1. **Fix the dead Spanish links** — three 404s, one of them the main nav. (5 min)
2. **Kill the contradiction** — “No calls” → “No pressure” / “Sin presión”. (2 min)
3. **Make the headline the `<h1>`** — wrap kicker + hook in one `<h1>`, swap the CSS selector.
4. **Add the proof block** — needs content from Sergio first.
5. **Put a number on each tier** — `/en/websites` and `/es/sitios-web`.
6. **Add capture + one-tap call** — form → GHL inbound webhook, `tel:`, `sms:`.
7. **Turn measurement on** — GA4 + `generate_lead`.
8. **Fix the plumbing** — robots, sitemap, hreflang, canonical, schema.

Steps 1–3 are risk-free and build confidence. Steps 4–6 change conversion. Step 7 proves it
worked. Step 8 is crawl hygiene that only matters once the content exists.

---

## Content Sergio must supply

| Item | Used by |
| --- | --- |
| 2 real testimonials (name, trade, city, photo) | proof module |
| Google review count and rating | proof strip |
| One real photo of Sergio | owner section |
| Real prices or ranges for Basic / Growth / Scale | pricing cards |
| A phone number that accepts calls and texts | header CTA + schema |
| City in the business address | LocalBusiness schema |

---

## Release gate

No P0 ships until:

- a form submit creates a contact in the GHL pipeline, and
- one `generate_lead` event appears in GA4 DebugView, and
- `tel:` and `sms:` open the native apps on a real phone, and
- every tier on `/websites` shows a number or a range.

The full checklist is on the **QA** tab of the report.

---

## Technical notes

- Every fix targets the existing `.lz` namespace, so snippets drop into the same GHL custom-code
  block without touching the rest of the page.
- The `body *:has(.lz){…!important}` reset and the JS loop that mirrors it are a ceiling on
  maintainability. They work today; they will break silently when GHL changes its wrapper. Replace
  with a scoped reset when there is room.
- The React app in this repo is a **reference**, not a replacement. Production stays vanilla inside
  GoHighLevel. A future migration (Astro or Next static + Cloudflare Pages) would be a separate
  decision, and would need the form rewired to a GHL webhook or Worker.
