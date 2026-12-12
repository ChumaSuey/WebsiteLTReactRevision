# Worklog — CH mobile

**Corrected Home / preview site — mobile audit, defects and patch**

|  |  |
| --- | --- |
| **Date** | 2026-12-12 |
| **Status** | **Audited and patched** 2026-12-12. |
| **Scope** | `public/after/index.html`, `websites.html`, `work.html`, `assets/site.css`, `assets/site.js` |
| **Out of scope** | Spanish pages (not in the preview), GHL snippets, the React report outside the Preview tab |
| **Goal** | Confirm the corrected site works on phones, including the annotations summary, and fix what does not |
| **Method** | Playwright (installed Chrome), viewports 320×568, 360×800, 390×844, 414×896; measured DOM geometry, not screenshots alone |

> "CH" = **Corrected Home**, carried over from the content-reduction worklog. The checks cover all three preview pages.

---

## 1. What "mobile" covers here

Two different things, tested separately:

1. **The corrected site** (`/after/*`) — the actual pages. Breakpoints, sticky bar, form, drawer, menu.
2. **The review shell** (the report's `#/preview` tab) — the iframe host, the Before/After switch and the page tabs.

Both were measured. The report shell only had one mobile issue (the six-tab nav clipping at 390px), which was fixed when the Preview tab landed.

---

## 2. The responsive system as built

Breakpoints are mobile-first in intent but written as max-width queries, matching the GoHighLevel source block.

| Query | What changes |
| --- | --- |
| `≤1024px` | Hero, owner, capture and FAQ grids go 1 column. `grid4` → 2 columns. Works and tiers → 2 columns. Footer → 2 columns. |
| `≤860px` | Menu becomes a dropdown + burger. Quotes and pillars → 1 column. |
| `≤640px` | Base type 16px, wrap padding 20px, section padding 68px. All grids 1 column. Buttons full width. Proof bar stacks. Form rows stack. Footer 1 column. **Sticky CTA enabled.** Annotation drawer offset above it. |
| `≤380px` | Hero compaction: padding 26px, copy gap 20px, hook 40px, sub 16px. |
| `861–1024px` | Three-pillar grid: last card spans both columns. Menu spacing tightened (16px gap, 14px text). |
| `prefers-reduced-motion` | All transitions/animations reduced to 0.01ms, smooth scroll off. |

Mobile-only behaviour in `site.js`:

- **Sticky CTA** — appears after the hero, hides over the final section, and is `visibility:hidden` + `pointer-events:none` while off so it cannot be focused off-screen.
- **Annotations** — pins are hidden below 1200px; the drawer button only appears after the hero.
- **Menu** — `aria-expanded`, focus trap, `inert` on `main` and footer, Escape to close, closes on link click.
- **Drawer** — opens/closes, Escape closes and returns focus, max height 50vh with internal scrolling.
- **Form** — native validation, then a demo success state; no backend.

---

## 3. Audit results — what was already fine

Measured on the applied build, before any patch:

| Check | Result |
| --- | --- |
| Horizontal overflow, 320 / 360 / 390 / 414 × 3 pages | **0px** everywhere |
| JS errors | none |
| Form fields | 46px high, submit 52px |
| Drawer at 390×844 | opens, 286→708px, fits, scrolls, 6 items |
| Drawer at 320×568 | opens, 148→432px, fits, scrolls |
| Report `#/preview` at 390px | iframe present, 0 overflow |
| Report overview at 320px | stats 1 column, priority table scrolls in place |
| Content-reduction pass | no dead anchors, no layout collapse at any width |

The simplification therefore did **not** break the mobile layout. The defects below were older than it.

---

## 4. Defects found

| # | Severity | Defect | Evidence |
| --- | --- | --- | --- |
| 1 | **P0** | Sticky Call / Free-preview bar never appears on Websites and Work | at 50% scroll: `stickyOn: false`, `visibility: hidden` on both |
| 2 | **P0** | Annotations button invisible and unusable on Websites and Work at ≤640 | `annoReady: false`, `opacity: 0`, `pointer-events: none` |
| 3 | P1 | `?anno=off` is lost when navigating inside the Preview iframe | markers return on page 2 because the query string is dropped |
| 4 | P1 | Hidden Annotations button still reachable by keyboard | `opacity:0` does not remove an element from the tab order |
| 5 | P2 | Footer links are 17px tall | below the WCAG 2.5.8 24×24 minimum |
| 6 | P2 | On 320×568 the primary CTA starts at y=617, below the first screen | hero 1,601px tall |
| 7 | P3 | Orphan third pillar at 861–1024px | implicit column measured 250 / 446 / 712px |
| 8 | P3 | Tablet nav wrapped "Free preview" onto two lines | 28px menu gaps at ≤1024 |

### Root cause of 1 and 2

`site.js` keyed the scroll observer to `.lz-hero`:

```js
var hero = document.querySelector('.lz-hero');
```

Only `index.html` has that class. Websites and Work use `<section class="lz-sec" id="hero">`, so `hero` was `null`, the observer never attached, `pastHero` stayed `false`, and both `stickyUpdate()` and the `is-ready` class on `.lz-anno` were never called. Desktop looked fine because the annotation button has no visibility gate above 640px, which is why the defect survived the first visual pass.

---

## 5. Patch

### 5.1 Observer target

```diff
- var hero = document.querySelector('.lz-hero');
+ /* #hero exists on every page; .lz-hero only on the home page. */
+ var hero = document.getElementById('hero') || document.querySelector('.lz-hero');
```

Plus a no-observer fallback so the controls are never permanently hidden:

```js
} else {
  stickyUpdate();
}
```

### 5.2 Persist `anno=off` across the iframe

```js
var FORCE_KEY = 'lz-anno-force-off';
var forceOff = false;
try {
  var annoParam = new URLSearchParams(window.location.search).get('anno');
  if (annoParam === 'off') {
    forceOff = true;
    sessionStorage.setItem(FORCE_KEY, '1');
  } else if (annoParam === 'on') {
    forceOff = false;
    sessionStorage.removeItem(FORCE_KEY);
  } else {
    forceOff = sessionStorage.getItem(FORCE_KEY) === '1';
  }
} catch (e) {}
```

An explicit "Markers" toggle clears the flag, so a reviewer's choice wins over the URL.

### 5.3 Ghost focus target

```css
@media (max-width: 640px) {
  .lz-anno { opacity: 0; visibility: hidden; pointer-events: none; }
  .lz-anno.is-ready { opacity: 1; visibility: visible; pointer-events: auto; }
}

body.at-footer .lz-anno {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
```

### 5.4 Tap targets

```css
.lz-foot ul a { display: inline-flex; align-items: center; min-height: 32px; }
.lz-banner__x { width: 34px; height: 34px; }
```

### 5.5 Small-phone hero

```css
@media (max-width: 380px) {
  .lz-hero { padding-top: 26px; }
  .lz-hero__copy { gap: 20px; }
  .lz-hook { font-size: 40px; }
  .lz-hero__sub { font-size: 16px; }
}
```

### 5.6 Tablet fixes

```css
/* only 861–1024px is actually two columns */
@media (min-width: 861px) and (max-width: 1024px) {
  .lz-pillars--3 > article:nth-child(3) { grid-column: span 2; }
}

@media (min-width: 861px) and (max-width: 1024px) {
  .lz-menu { gap: 16px; font-size: 14px; }
  .lz-nav .lz-btn { padding: 0 16px; }
}
```

The first tablet attempt used `min-width: 641px` and collided with the existing `≤860px` single-column rule, producing one explicit column plus one implicit 446px column. The range was corrected to 861–1024.

---

## 6. Before / after

| Measurement | Before | After |
| --- | --- | --- |
| Sticky CTA, Websites at 50% scroll | hidden | **visible** |
| Sticky CTA, Work at 50% scroll | hidden | **visible** |
| Annotations drawer, Websites / Work at ≤640 | unreachable | **opens, fits, scrolls** |
| `?anno=off` after in-iframe navigation | markers back on | **stays off** |
| Keyboard reaches hidden Annotations button | yes | **no** |
| Footer link height | 17px | **32px** |
| Banner close button | 30px | **34px** |
| CTA position, 320×568 | y=617 (below fold) | **y=525** |
| Hero height, 320×568 | 1,601px | **1,501px** |
| Hero height, 390×844 | 1,494px | 1,494px (unchanged) |
| Pillar widths, 900px | 250 / 446 / 712 | **414 / 414 / 844** |
| Tablet nav | "Free preview" on two lines | **one line** |
| Horizontal overflow, all widths | 0px | **0px** |

---

## 7. Verification matrix

| Width × page | Overflow | `h1` count | Sticky | Annotations |
| --- | --- | --- | --- | --- |
| 320 × home / websites / work | 0 | 1 | visible | visible |
| 360 × home / websites / work | 0 | 1 | visible | visible |
| 390 × home / websites / work | 0 | 1 | visible | visible |
| 414 × home / websites / work | 0 | 1 | visible | visible |

Interaction checks:

- Drawer opens at 390 and 320, stays inside the viewport, scrolls, lists every annotation.
- `?anno=off` → off on load, off after navigation; ticking Markers → on, and still on after navigation.
- Keyboard tab order at the top of the page never lands on the hidden drawer button.
- Report `#/preview` at 390px: iframe loads `?anno=off`, 0 overflow.
- Sticky bar hides over the final section and at the footer.
- Form validates and shows the demo success state.

---

## 8. Accepted limitations

| Item | Why it is acceptable |
| --- | --- |
| Three controls under 24px: two brand links (21–23px) and the "Español" link (15px) | Inline text links; WCAG 2.5.8 has a spacing exception. The brand link is also duplicated in the footer at 32px. |
| The sample banner takes 5 lines at 320px | Dismissible, and it disappears once real content lands. |
| `tel:` / `sms:` not tested on a physical device | Needs a phone; links are correct and one-tap on both platforms. |
| Spanish pages absent from the preview | Deliberate; the switcher is disabled rather than pointing at a 404. |
| Hero still ~1.5k px on phones | It contains headline, sub, CTA, trust row, mockup, proof bar and trade strip. Cutting further would remove proof. |

---

## 9. Changelog

| Version | Date | Change |
| --- | --- | --- |
| v0.1 | 2026-12-12 | Audit of the applied build at 320 / 360 / 390 / 414; eight defects recorded |
| v0.2 | 2026-12-12 | Observer, persistence, visibility, tap-target, small-phone and tablet patches applied |
| v1.0 | 2026-12-12 | Full re-verification; before/after table; accepted limitations |

---

## 10. Files changed

| File | Change |
| --- | --- |
| `public/after/assets/site.js` | `#hero` observer target + fallback; `sessionStorage` flag for `?anno=off`; explicit toggle clears the flag |
| `public/after/assets/site.css` | `visibility` on the drawer states; footer link `min-height`; banner close 34px; ≤380px hero compaction; 861–1024px pillar span and menu spacing |
| `proposal/worklogCHsimplified.md` | v1.1 section pointing here |
| `proposal/worklogCHmobile.md` | This document |

No HTML, copy or content-model changes. Build verified with `npm run build` after each step.

---

## 11. Summary (plain English)

The mobile layout was already solid: nothing overflowed at any width, the form was thumb-sized, and the annotations summary fit on screen even at 320×568. The bug was that the phone-only controls were wired to an element that only exists on the home page, so the sticky call bar and the annotation drawer silently disappeared on Websites and Work.

The fix is one selector, plus a session flag so the "markers off" state survives navigation inside the preview, plus `visibility` so the hidden button is not a keyboard trap. The remaining changes are hygiene: 32px footer targets, a 320px hero that puts the CTA back above the fold, and a tablet grid that no longer leaves a card stranded.
