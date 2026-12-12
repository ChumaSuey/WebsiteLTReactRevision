# Worklog — CH simplified

**Corrected Home / corrected preview site — content reduction log**

|  |  |
| --- | --- |
| **Date** | 2026-12-12 |
| **Status** | **Applied** 2026-12-12. Copy, structure, `site.css`, `site.js` and the Preview tab updated. |
| **Scope** | `public/after/index.html`, `websites.html`, `work.html`, `assets/site.css`, `assets/site.js`, `src/pages/Preview.tsx` |
| **Out of scope** | Spanish pages (not in the preview), GHL snippets, the rest of the React report |
| **Goal** | Reduce perceived volume without removing proof, price or contact paths |

> “CH” = **Corrected Home**. The name is kept from the request; the cuts actually cover all three preview pages.

> “Before” numbers were measured from the original files by stripping tags from each `<section id>` and counting visible words (nav, footer, banner and scripts excluded). “After” numbers are measured from the applied result.

---

## 1. The principle applied

**Say it once, on the page where it decides the sale.**

The site did not have too much information — it had the *same* information two or three times. Proof, price and phone are the three things the audit says the site was missing, so the rule for this pass was: **cut repetition, never cut the P0 fixes.**

Three moves, in order of preference:

1. **Move** a block to the page where it belongs (process → Websites, portfolio → Work).
2. **Compress** a block into a line inside an existing block (free-preview steps, process).
3. **Delete** only when the content is a verbatim duplicate (the second testimonial block, the duplicate owner card).

---

## 2. Why the pages feel long

Repetition map from the current preview:

| Content | Where it appears | Times |
| --- | --- | --- |
| “No pressure / No contracts / No credit card” | Home hero, Home final, Websites hero, Websites final | 4 |
| 4-step “How it works” | Home `#process`, Websites `#process` (identical copy) | 2 |
| María + Dan testimonials | Home `#testimonials`, Work `#testimonials` (near-identical) | 2 |
| “Your next client is already searching…” final CTA | Home, Websites, Work | 3 |
| “Free preview in 48 hours” pitch | Hero, `#preview-steps`, FAQ ×2, capture ×2, final CTA | ~8 |
| Pricing | Home `#pricing`, Websites `#tiers`, both FAQs mention ranges | 4 |
| Slow replies / no follow-up story | Home `#problem` (4 cards), Websites “What usually goes wrong” (3 cards, no `id`) | 2 |
| “No middlemen. Just the owner.” | Home `#owner`, minimised again in the owner card inside `#testimonials`, echoed in Dan’s quote | 3 |
| Portfolio | Home `#work` (3 cards), Work page (same 3 projects) | 2 |
| Phone / text links | Home 7, Websites 9, Work 7 (nav, hero, FAQ, final, footer tel, footer sms, sticky) | 7–9 each |

That is the whole problem: 26 sections across three pages, with roughly a third of the words repeated somewhere else.

---

## 3. Measured baseline

| Page | Sections before | Words before | Sections after | Words after | Change |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home | 11 | 1,112 | 8 | 771 | −31% |
| Websites | 8 (one had no `id`) | ~728 | 6 | 518 | −29% |
| Work | 7 | 364 | 5 | 264 | −27% |
| **Total** | **26** | **~2,204** | **19** | **1,553** | **−30%** |

Roughly **30% less copy** and **27% fewer sections**, while keeping every P0 element.

---

## 4. Page-by-page decisions

### 4.1 Home — 11 → 8 sections

| Section now | Words | Decision | Why |
| --- | ---: | --- | --- |
| `#hero` (with proofbar + trades strip) | 133 | **Keep**, trim the sub | The strength of the page |
| `#problem` — 4 cards | 123 | **4 → 3 cards**, one sentence each | “Slow replies” and “No follow up” say the same thing |
| `#pillars` — 4 | 97 | **4 → 3**; Branding becomes a Websites add-on only | Branding is already priced as an add-on; it is not a core pillar |
| `#testimonials` | 118 | **Keep 2 quotes**, delete the mini owner card inside this block | That card repeats `#owner` 200 lines later |
| `#preview-steps` | 71 | **Cut the section**; fold into one line under the hero CTA | The offer is already in the hero, the FAQ and the form |
| `#work` | 39 | **Cut** (optional: 3 thumbnails, no text, inside Proof) | The Work page exists and is one nav click away |
| `#pricing` | 124 | **Keep as an anchor**: 3 prices + 3 features each | Full tier detail belongs on Websites |
| `#process` | 89 | **Cut** — lives on Websites only | Identical copy on two pages |
| `#owner` | 52 | **Keep**, and make it the only owner mention | This is where the required Sergio photo lives |
| `#faq` | 226 | **7 → 5 questions** | Overlaps the Websites FAQ |
| `#final` | 40 | **Keep**, trim the eyebrow and the repeated trust list | One closing CTA per page is enough |

**Home after:** Hero + proof → Problem (3) → What we build (3) → Proof (2 quotes) → Pricing anchor → Owner → FAQ (5) → Final CTA.

**Refinement to the first pass:** the earlier suggestion was to merge `#owner` into the testimonials block. Changed: `#owner` stays, and the small owner card inside `#testimonials` is removed instead. Reason: the dedicated section is the only place with the portrait placeholder that satisfies the “photo of Sergio” P0. Merging it away would weaken that fix.

### 4.2 Websites — 8 → 6 sections

| Section now | Words | Decision | Why |
| --- | ---: | --- | --- |
| `#hero` | 50 | Keep | Already short |
| “What usually goes wrong” (no `id`) | ~70 | **Cut** | Repeats Home `#problem` in three cards |
| `#tiers` | 155 | **Keep**, 5 → 4 features, notes ≤10 words | This is the authoritative pricing page |
| `#addons` | 63 | **Keep** — now the only place Branding appears | Home pillars link here |
| `#process` | 89 | **Fold into `#capture`** as a 4-step row (~25 words) | Saves a full section; the steps support the form |
| `#capture` | 96 | Keep | P0 |
| `#faq` | 165 | **5 → 4 questions**, buying questions only | Questions split by intent with Home |
| `#final` | 40 | Keep, trim | One closing CTA |

**Websites after:** Hero → Plans → Add-ons → Capture (with process row) → FAQ (4) → Final CTA.

**Tier edits applied:** Basic dropped “2 weeks to launch”; Growth dropped “Monthly performance report”; Scale dropped “Email marketing setup”, which conflicted with the $99/month add-on. Every tier now shows four features.

### 4.3 Work — 7 → 5 sections

| Section now | Words | Decision | Why |
| --- | ---: | --- | --- |
| `#hero` | 28 | Keep | |
| `#featured` (Cleancoat) | 50 | **Keep**, add one quote under it (~25 words) | Proof next to the only real client project |
| `#concepts` | 36 | Keep | Honest labelling is a P0 |
| `#included` — 4 cards | 60 | **Cut** | Repeats the pillars and add-ons |
| `#testimonials` | 70 | **Cut the block**, keep a single quote under the case study | Same two quotes as Home |
| `#capture` | 87 | Keep | P0 |
| `#final` | 33 | Keep | |

**Work after:** Hero → Featured case + 1 quote → Concepts → Capture → Final CTA.

---

## 5. Copy-level cuts

Structure changes alone do not fix long paragraphs. These are the caps used and the examples already applied:

| Element | Now | Target | Example |
| --- | --- | --- | --- |
| Hero sub | 38 words | ≤25 | “Websites that answer, book and follow up for you — so the lead you paid for doesn’t call the next company on Google.” (24) |
| Problem cards | 4 cards | 3 cards | “Slow replies” and “No follow up” merged into one: “If you answer tomorrow, they already hired someone today — and nobody reminds them to come back.” |
| Free-preview steps | 71 words in 3 cards | ~12 words in one line | “**Answer 6 questions → we build your preview in 48 hours → you decide. Free.**” |
| Testimonials | 23–25 words | keep as-is | Already within limits; no rewrite needed — only deduplicate |
| FAQ answers | 25–40 words | ≤2 sentences / ~30 words | Not rewritten in this pass; only the question set was cut |
| Tier note | 8–12 words | ≤10 | “One page that looks like the work you do.” |
| Tier features | 5 | 4 | Dropped “2 weeks to launch”, “Monthly performance report”, “Email marketing setup” |
| Final CTA | eyebrow + headline + line + 2 buttons + 3 trust items | headline + line + 2 buttons | Eyebrow and trust list removed on all three pages |
| Phone/text links per page | 7–9 | 6–8 | Dropped the FAQ call button; capture keeps the tel/sms pair |
| Repetition of “Get My Free Preview” | 5–6 per page | 3–4 | Hero, pricing/capture, final — same label everywhere |

---

## 6. FAQ re-split

Today both pages answer the same questions. Split by intent instead:

| Question | Home now | Websites now | New home | New Websites |
| --- | :-: | :-: | :-: | :-: |
| How much does a website cost? | ✓ | – | **✓** | – |
| Is the free preview really free? | ✓ | – | **✓** | – |
| How long does it take? | ✓ | ✓ | **✓** | – |
| Do you only work in Indianapolis? | ✓ | – | **✓** | – |
| Do you work in Spanish? | ✓ | – | **✓** | – |
| Do I need technical knowledge? | ✓ | ✓ | – | **✓** |
| Can I keep my domain? | ✓ | ✓ | – | **✓** |
| What is included in each plan? | – | ✓ | – | **✓** |
| Are there monthly fees? | – | ✓ | – | **✓** |
| **Total** | **7** | **5** | **5** | **4** |

Each question lives on exactly one page. No long-tail question is deleted, only relocated.

---

## 7. What was deliberately **not** cut

These are the audit’s P0s. They survive the simplification untouched:

- **Proof**: two named testimonials, Google rating strip, owner mention, labelled concepts.
- **Price**: `from $1,900 / $2,900 / $4,900` on Home and the detailed tiers on Websites.
- **Contact**: `tel:` and `sms:`, the inline capture form on Websites and Work, sticky mobile CTA.
- **Honesty**: concept labels, “sample content” banner, placeholder notices.
- **FAQ itself** — reduced, not removed. The questions are long-tail SEO and objection handling.
- **“No pressure”** replaces “No calls”, which fixes the contradiction in the audit.
- **One `h1` per page**, section `aria-labelledby`, native `<details>` FAQ — the accessibility work is not touched.

The release gate from `proposal/audit.md` (contact created, `generate_lead` event, tel/sms on a phone, prices visible) is unaffected.

---

## 8. Preview chrome (not site content)

Part of the “too much information” feeling comes from the review shell, not the site:

- **Sample-content banner** — required until real quotes/prices land. Keep.
- **Annotation pins on by default** — adds 3–6 numbered markers per page plus a drawer.
- **Sticky mobile bar** — a third CTA visible at all times.

Implemented: the report’s Preview tab loads the iframe with `?anno=off`, and `site.js` treats that as “markers off, without overwriting the stored preference”. Standalone `/after/index.html` still defaults to on, and the Annotations button stays available so a reviewer can turn the markers back on.

---

## 9. Implementation order (executed)

1. **Copy edits only** (no structure): hero sub, card sentences, quotes, FAQ answers, tier notes, final CTA.
2. **Fold, don’t delete yet**: add the one-line preview strip and the 4-step process row; verify they fit at 390 px.
3. **Remove sections**: Home `#preview-steps`, `#work`, `#process`; Websites “What usually goes wrong”; Work `#included`, `#testimonials`.
4. **Fix references**: annotations, anchors, nav/footer, README deep links.
5. **Re-measure**: word counts per section and 390 / 1440 screenshots.
6. **Review with Sergio** before anything is pasted into GHL.

Steps 1–5 are done. Step 6 is the next human step; the preview is ready to show.

---

## 10. Link and annotation integrity

Verified in the current files:

- No link anywhere points to `#work`, `#process`, `#testimonials`, `#included` or `#preview-steps`. The only cross-page anchors are `websites.html#addons` (three times from Home pillars), so structural cuts do **not** create dead links.
- Deep links documented in the README (`#/preview?page=websites&to=capture`) rely on `#capture` and `#hero`, both preserved.
- **Annotation behaviour:** `site.js` looks up `document.getElementById(item.target)`. If a target is missing, no pin is drawn, but the drawer row and the count are still rendered — a silent mismatch, not a crash.

Annotation updates applied:

| Page | Annotation target | Action |
| --- | --- | --- |
| Home | `hero`, `proof`, `pricing`, `owner`, `final` | Kept — all sections survive |
| Home | `hero` (sticky CTA entry) | Kept |
| Websites | `tiers`, `capture` ×2 | Kept |
| Work | `testimonials` | **Retargeted to `featured`**; title now “A named, located client quote beside the case study” |
| Work | `concepts`, `capture` | Kept |

The folded process row has no `id`, and there were no links to update.

---

## 11. Risks and trade-offs

| Risk | Likelihood | Mitigation |
| --- | --- | --- |
| Pages become thin for SEO | Low | Nothing unique is deleted; FAQ and proof remain, just deduplicated |
| Home is an ad landing page and needs the process | Medium | If Home receives paid traffic, keep a one-line process strip in the hero; process details stay on Websites |
| FAQ long-tail keywords lost | Low | Every question survives on one of the two pages |
| Work page looks emptier | Medium | Intentional: it is a visual portfolio. The featured case + one quote carry it |
| Owner proof weakens after removing the mini card | Low | `#owner` follows the testimonials; photo placeholder stays |
| “Too aggressive” for Sergio | Medium | Ship the copy edits first (step 1), review, then remove sections |

No conversion claim is made here. There is no analytics on the site (audit finding #6), so the target is comprehension and scroll length, not a measured lift.

---

## 12. QA checklist before calling it done

- [x] No `href="#…"` points at a removed `id` — grep clean.
- [x] Annotation targets all resolve (6 home / 3 websites / 3 work); markers hidden unless annotations are on.
- [x] One `h1` per page; heading order still logical.
- [x] Nav, footer and language switcher unchanged.
- [x] Home FAQ = 5, Websites FAQ = 4, no question duplicated.
- [x] Prices visible on Home and Websites without scrolling past the fold + one screen.
- [ ] `tel:` and `sms:` tested on a real phone — needs a device.
- [x] Form markup intact and JS validation unchanged.
- [x] 390 px: no horizontal overflow; capture form and final CTA reachable.
- [x] Meta titles/descriptions still accurate (“Plans from $1,900”, “Free preview in 48 hours”).
- [x] Sample banner and placeholder notices still present.
- [x] Word counts: Home 771, Websites 518, Work 264.
- [x] Visual pass with Playwright at 1440 and 390 on all three pages: 0 horizontal overflow.

---

## 13. Content still needed from Sergio (unchanged by these cuts)

| Item | Used by |
| --- | --- |
| 2 real testimonials (name, trade, city, photo) | Home proof, Work case |
| Google review count and rating | Home proofbar |
| One real photo of Sergio | `#owner` |
| Real prices or ranges | Home pricing, Websites tiers, add-ons |
| Phone number that takes calls and texts | Header, capture, final, footer, schema |
| City in the business address | LocalBusiness schema, footer |

Cutting words does not fix placeholders. The banner stays until these arrive.

---

## 14. Decisions taken

1. **Process** — Websites only, folded into the capture form as a one-line row.
2. **Home pricing** — short anchor: price + 3 features per tier; full detail on Websites.
3. **Branding** — add-on only; removed from the Home pillars.
4. **Portfolio** — removed from Home; all three projects live on Work.
5. **Work proof** — one named quote under the Cleancoat case; the full pair stays on Home.
6. **Still open** — the aggressive one-pager (merge problem into hero, drop Home pricing and the Work page) was **not** applied. It would cost crawlable pages and the “real portfolio” proof.

---

## 15. Summary (plain English)

The page does not have too much information: it has the same information repeated. The 4-step process, the testimonials, the prices, the final CTA and the “no pressure / no contracts” line each appeared two or three times. The change applied says each thing once, on the page where it sells:

- **Home:** 11 sections → 8. Removed the “free preview steps” section, the portfolio section and the process; went from 4 to 3 problem cards and from 4 to 3 pillars; the FAQ dropped from 7 to 5 questions. Words: 1,112 → 771.
- **Websites:** 8 → 6. Removed “what usually goes wrong” (it repeated Home), folded the process into the capture form, and cut the FAQ from 5 to 4. Words: ~728 → 518.
- **Work:** 7 → 5. Removed “what every site comes with” and the testimonials block; kept one quote next to the real case study. Words: 364 → 264.

Nothing P0 is touched: social proof, prices, phone/SMS, forms, and the “concept” labels all stay. Total copy drops ~30% (26 → 19 sections). Applied 2026-12-12 and checked visually at 1440 and 390 px.

---

## 16. Changelog

| Version | Date | Change |
| --- | --- | --- |
| v0.1 | 2026-12-12 | Initial proposal; audit of repetition; per-page cuts; copy caps; link/annotation checks |
| v0.2 | 2026-12-12 | Replaced the Spanish summary with an English summary; document is now English-only |
| v1.0 | 2026-12-12 | Applied to `public/after/` + Preview tab; actual word counts, tier edits, annotation retarget, QA results, decisions closed |

---

## 17. Files changed

| File | Change |
| --- | --- |
| `public/after/index.html` | Hero sub shortened; one-line preview steps; 3 problem cards; 3 pillars; owner mini-card removed; preview/work/process sections removed; pricing 3 features per tier; FAQ 7 → 5; final CTA trimmed |
| `public/after/websites.html` | “What usually goes wrong” removed; tiers 4 features; process folded into capture; FAQ 5 → 4; final CTA and FAQ button trimmed |
| `public/after/work.html` | “Included” and testimonials sections removed; one quote added under Cleancoat; annotation retargeted; final CTA trimmed |
| `public/after/assets/site.css` | `.lz-pillars--3`, `.lz-stepsline` (+ capture and nowrap variants), tablet rule |
| `public/after/assets/site.js` | `?anno=off` support; preference not overwritten on init |
| `src/pages/Preview.tsx` | Iframe loads `?anno=off`; hint text updated |

Build verified with `npm run build`.

---

## 18. Mobile patch (v1.1, 2026-12-12)

Found while auditing the applied simplification at 320 / 360 / 390 / 414 px.

| Issue | Cause | Fix |
| --- | --- | --- |
| Sticky CTA **and** Annotations button missing on Websites and Work at ≤640px | `site.js` gated the observer on `.lz-hero`, a class only the home page has | Trigger on `#hero`, present on all three pages; plus a no-observer fallback that calls `stickyUpdate()` |
| `?anno=off` lost when navigating inside the Preview iframe | query string is dropped on page change | `sessionStorage` flag; an explicit "Markers" toggle clears it, so a reviewer's choice still wins |
| Hidden Annotations button still keyboard-focusable | `opacity:0` does not remove an element from the tab order | `visibility:hidden` until `.is-ready`, and at the footer |
| Footer links 17px tall | no minimum height | `min-height:32px`; banner close button 30 → 34px |
| Primary CTA below the fold at 320×568 (y=617) | hero padding + 46px hook | ≤380px compaction: y=525 |
| Orphan third pillar at 861–1024px | 3 cards in a 2-column grid | last card spans both columns |
| Tablet nav wrapped "Free preview" | 28px menu gaps at 861–1024px | 16px gaps, 14px text |

**Verified after the patch:** 320/360/390/414 × 3 pages → 0 horizontal overflow, one `h1`, sticky bar visible, annotations visible; drawer opens, fits and scrolls; `anno=off` persists across navigation and yields to an explicit toggle; keyboard no longer reaches the hidden button.

### Changelog

| Version | Date | Change |
| --- | --- | --- |
| v1.1 | 2026-12-12 | Mobile patch: sticky CTA + annotation drawer restored on all pages, `anno=off` persistence, visibility/focus fix, tap-target and small-phone hero pass |
