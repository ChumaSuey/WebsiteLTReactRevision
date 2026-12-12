# Lezama Team — Correction Proposal

A prioritized UI/UX, accessibility, SEO and performance review of `lezamateam.com`, shipped as a
React microsite with paste-ready snippets for the GoHighLevel custom-code block.

**Live report:** enable GitHub Pages (see below) and open the Pages URL.

---

## What this is (and is not)

Two lanes, deliberately separated:

| Lane | Artifact | Consumer |
| --- | --- | --- |
| **A — ship it** | `snippet/` equivalents inside the report, all scoped to the existing `.lz` namespace | Sergio, pasting into GHL |
| **B — reference** | this React app (`src/`) | Luis, as architecture and as the visual target |

React is the **reference and the presentation layer**. It is not the production site. Production
stays vanilla HTML/CSS/JS inside GoHighLevel, because a React SPA would erase the per-route
metadata, canonicals, hreflang and LCP that the proposal is asking him to improve.

No backend is required. The report is fully static.

---

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build into dist/
npm run preview   # serve dist/ locally
npm run shoot     # re-capture live-site screenshots into public/before/
```

Node 20+ required (built on Node 24).

---

## Structure

```
proposal/
  audit.md            the written handover (EN + ES copy variants)
  worklogCHsimplified.md  what was cut from the preview and why (applied log)
snippet/
  README.md           paste order + platform caveat for root files
  robots.txt          upload to the domain root
  sitemap.xml         real URLs, with hreflang alternates
index.html
src/
  data/site.json      parsed inventory: pages, metas, measurements
  data/fixes.ts       the 19 fixes: evidence, why, code, effort, risk, verification
  pages/              Overview, Fixes, Pages, Snippets, QA, Preview
  components/
    FixCard.tsx       fix renderer (before / after / paste-ready tabs)
    demos/            live "after" components rendered with the real brand tokens
  styles.css          design tokens borrowed from lezamateam.com
public/after/         the corrected site: vanilla HTML/CSS/JS, GHL-shaped
  index.html          corrected home
  websites.html       priced tiers + inline capture + tel/sms
  work.html           cases + testimonials + capture
  assets/site.css     scoped .lz design system
  assets/site.js      nav, FAQ, form demo, annotation pins
scripts/
  screenshots.mjs     Playwright baseline capture
public/before/        live-site screenshots (1440 / 390 / full page)
.github/workflows/
  deploy.yml          build + deploy to GitHub Pages
```

---

## Deploying the report to GitHub Pages

1. Push this repo to GitHub.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Push to `main` (or run the workflow manually).

The build uses `base: './'` and hash routing, so it works from any project subpath
(`https://<user>.github.io/<repo>/`) without a 404 fallback or SPA rewrite.

The report is marked `<meta name="robots" content="noindex">` on purpose — it is an internal
document, not a page for search engines.

---

## How the fixes map to the report

| Route | Contents |
| --- | --- |
| `#/overview` | verdict, the three blockers, priority table, measured baseline |
| `#/fixes` | 19 fixes, filterable by priority / area / page, each with a verification step |
| `#/pages` | parsed inventory + before screenshots + portfolio audit |
| `#/snippets` | paste order for GHL, in the order it should ship |
| `#/qa` | release checklist with observable results and tools |
| `#/preview` | the corrected site, live, with a Before/After switch |

Deep link to a single fix: `#/fixes?focus=pricing-anchor`.
Deep link to the corrected site: `#/preview?page=websites&to=capture`.

---

## The corrected site (`public/after/`)

A complete, navigable version of the site with every fix applied at once. It is **plain HTML, CSS
and JavaScript** — no build step — using the same `.lz-*` namespace as the GoHighLevel block, so a
section can be lifted into the custom-code field almost verbatim.

- **Sample content is labelled.** The banner at the top says so, and it dismisses. Prices, quotes
  and the review count are placeholders; nothing fake should ship.
- **Annotations are on by default standalone.** Numbered markers sit on each fixed section (desktop)
  and a drawer lists every fix on the page with a link back to the matching card. The report's
  Preview tab loads the iframe with `?anno=off` so the page itself is judged first; the drawer
  button still turns the markers back on.
- **The Spanish switcher is disabled, not fake.** The preview does not include ES pages, so the
  control is marked as unavailable instead of pointing at another 404.
- **The form is a UI demo.** It validates and shows a success state, then says it would create a
  contact in the GHL pipeline. There is no backend.

It opens standalone at `/after/index.html` and is embedded in the report's **Preview** tab.

---

## Re-capturing the baseline

`npm run shoot` opens the live site with the installed Chrome (falling back to bundled Chromium)
and writes JPEGs to `public/before/`:

- `{page}-1440.jpg` / `{page}-390.jpg` — above-the-fold at each width
- `home-en-full.jpg` — full-page desktop capture

Re-run it before a review if the live site has changed, then `npm run build` so the images land in
`dist/`.

---

## Constraints that shaped the snippets

- GoHighLevel renders the page inside its own section/row/column wrappers. Every snippet is
  scoped to `.lz` so it cannot leak into the rest of the funnel.
- The existing block already uses `.lz-*` class names — new snippets reuse that namespace rather
  than introducing a second system.
- Forms must post to a **GHL inbound webhook** or the CRM workflow stops receiving leads. Do not
  point them at a generic form service.
- Placeholder content is labelled in the UI. Nothing with a fake client name should ship.
