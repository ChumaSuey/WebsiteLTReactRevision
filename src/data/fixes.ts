export type Severity = 'P0' | 'P1' | 'P2' | 'P3'
export type Area = 'Conversion' | 'UX' | 'Accessibility' | 'SEO' | 'Performance' | 'Code health'
export type PageName = 'Home' | 'Websites' | 'Work' | 'Sitewide'
export type Demo = 'hero' | 'proof' | 'pricing' | 'contact'

export type Fix = {
  id: string
  title: string
  severity: Severity
  area: Area
  page: PageName
  owner: 'Dev' | 'Content' | 'Both'
  evidence: string
  why: string
  before?: string
  after?: string
  demo?: Demo
  snippet?: { title: string; lang: string; code: string }
  effort: 'S' | 'M' | 'L'
  risk: 'Low' | 'Medium' | 'High'
  verify: string
}

export const severityMeta: Record<Severity, { label: string; blurb: string }> = {
  P0: { label: 'P0', blurb: 'Blocks conversion or trust. Ship this week.' },
  P1: { label: 'P1', blurb: 'Hurts mobile and accessibility. Ship this sprint.' },
  P2: { label: 'P2', blurb: 'Search visibility. Ship this month.' },
  P3: { label: 'P3', blurb: 'Performance and maintainability. Plan it.' },
}

export const fixes: Fix[] = [
  {
    id: 'no-calls-copy',
    title: '“No calls” contradicts “Book a Free Call”',
    severity: 'P0',
    area: 'Conversion',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'The trust badge li>No calls appears 4 times on the home page, while the secondary CTA on the same screen is “Book a Free Call”. The hero pairs both within ~80px of each other.',
    why:
      'A visitor reads “No calls” as “this company does not want to talk to me”, then sees a button to book a call. That is a trust break at the exact moment you are asking for the lead. The intent is clearly “no cold calls”, so say that instead.',
    before: `<ul class="lz-trust lz-in">
  <li><svg …>…</svg>No calls</li>
  <li><svg …>…</svg>No contracts</li>
  <li><svg …>…</svg>No credit card</li>
</ul>`,
    after: `<ul class="lz-trust lz-in">
  <li><svg …>…</svg>No pressure</li>
  <li><svg …>…</svg>No contracts</li>
  <li><svg …>…</svg>No credit card</li>
</ul>`,
    snippet: {
      title: 'Replace every occurrence (hero, preview, final CTA)',
      lang: 'html',
      code: `<!-- EN -->
<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"
  stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>No pressure</li>

<!-- ES -->
<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"
  stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>Sin presi&oacute;n</li>`,
    },
    effort: 'S',
    risk: 'Low',
    verify: 'Grep the block for “No calls” / “Sin llamadas” and confirm 0 results.',
  },
  {
    id: 'es-broken-links',
    title: 'Three Spanish links return 404, including the main nav',
    severity: 'P0',
    area: 'UX',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'Crawled all 16 internal links. /es/portafolio, /es/privacidad and /es/terminos return 404, while the other Spanish pages live at different slugs (/es/sitios-web, /es/servicios, /es/vista-previa, /es/contacto). The broken ones are the “Portafolio” nav item and both legal links in the footer.',
    why:
      'The site advertises Spanish as a differentiator, and the Spanish navigation is broken on the one page that exists. Beyond the dead end for the visitor, shipping Privacy and Terms in English only while marketing a bilingual service is a compliance problem, not just a UX one.',
    before: `<a href="/es/portafolio">Portafolio</a>   <!-- 404 -->
<a href="/es/privacidad">Privacidad</a>   <!-- 404 -->
<a href="/es/terminos">Términos</a>       <!-- 404 -->

<!-- the four that DO exist use different slugs -->
/es/sitios-web   /es/servicios   /es/vista-previa   /es/contacto`,
    after: `<!-- Option A — stop the bleeding today: point at the EN pages -->
<a href="/en/work">Portafolio</a>
<a href="/en/privacy">Privacidad</a>
<a href="/en/terms">Términos</a>

<!-- Option B — the real fix: create the ES pages at the expected slugs
     /es/portafolio   mirror of /en/work
     /es/privacidad   mirror of /en/privacy
     /es/terminos     mirror of /en/terms
     then keep the original hrefs -->`,
    effort: 'S',
    risk: 'Low',
    verify:
      'Re-crawl every internal link and require 200 on all of them, then click the Spanish nav and both legal links on a phone.',
  },
  {
    id: 'pricing-anchor',
    title: 'Three tiers, zero prices',
    severity: 'P0',
    area: 'Conversion',
    page: 'Websites',
    owner: 'Content',
    evidence:
      'The /en/websites page has H3s “Basic”, “Growth” and “Scale” and the H2 “Three levels. One goal: more clients.” … but the rendered page contains 0 matches for a $ amount.',
    why:
      'A pricing page without prices forces a call just to learn the budget, which is exactly what the site promises not to require (“no calls”). Local trades self-select on price. Publishing a “from $X” anchor filters bad leads and pre-frames the call.',
    demo: 'pricing',
    snippet: {
      title: 'Tier card with a price anchor (repeat ×3)',
      lang: 'html',
      code: `<article class="lz-tier lz-tier--featured">
  <p class="lz-tier__name">Growth</p>
  <p class="lz-tier__price"><span>from</span> $2,900</p>
  <p class="lz-tier__note">Most popular for 1–10 person crews</p>
  <ul class="lz-tier__list">
    <li>5-page custom website</li>
    <li>Booking + SMS follow-up</li>
    <li>CRM pipeline + review requests</li>
  </ul>
  <a href="/en/preview" class="lz-btn lz-btn--primary">Get a free preview</a>
</article>

<style>
.lz-tier{background:#fff;border:1px solid #E3E8EF;border-radius:20px;padding:32px;display:flex;flex-direction:column;gap:14px}
.lz-tier--featured{border-color:#024CAA;box-shadow:0 30px 60px -40px rgba(2,76,170,.55)}
.lz-tier__name{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:26px;text-transform:uppercase}
.lz-tier__price{font-family:'Barlow Condensed',sans-serif;font-weight:900;font-size:48px;line-height:1;color:#0B1A2E}
.lz-tier__price span{font-size:16px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5B6B82}
.lz-tier__list li{padding:8px 0;border-top:1px solid #EEF1F5}
</style>`,
    },
    effort: 'M',
    risk: 'Low',
    verify: 'Confirm every tier shows a number or an explicit range, and that the FAQ answer no longer says “every project is quoted”.',
  },
  {
    id: 'social-proof',
    title: 'No testimonials, no reviews, no owner photo',
    severity: 'P0',
    area: 'Conversion',
    page: 'Home',
    owner: 'Both',
    evidence:
      'The page sells trust (“No middlemen. Just the owner.”) but contains 0 testimonials, 0 review counts and no photo of the owner. 2 of the 3 portfolio items are labelled “Concept”.',
    why:
      'For a $2–5k local service, proof beats copy. Anonymous claims are discounted; named clients, a review count and a face are not. The “just the owner” promise is also the perfect place for the owner photo — right now the strongest differentiator is invisible.',
    demo: 'proof',
    snippet: {
      title: 'Proof module: review strip + 2 quotes + owner card',
      lang: 'html',
      code: `<section class="lz-sec lz-proof" aria-labelledby="lz-proof-h">
  <div class="lz-wrap">
    <div class="lz-head">
      <span class="lz-eyebrow">Proof</span>
      <h2 class="lz-h2" id="lz-proof-h">Local businesses, <em>real results.</em></h2>
    </div>

    <div class="lz-proof__rating">
      <strong>4.9</strong>
      <span class="lz-proof__stars" aria-hidden="true">★★★★★</span>
      <span>from 27 Google reviews</span>
    </div>

    <div class="lz-proof__grid">
      <figure class="lz-quote">
        <blockquote>He rebuilt our site in two weeks and we started getting calls the same month.</blockquote>
        <figcaption>
          <img src="/reviews/maria.webp" width="48" height="48" alt="" loading="lazy">
          <span><b>María G.</b><small>Cleaning · Noblesville</small></span>
        </figcaption>
      </figure>

      <figure class="lz-quote">
        <blockquote>First contractor site I have had that actually books jobs instead of just sitting there.</blockquote>
        <figcaption>
          <img src="/reviews/dan.webp" width="48" height="48" alt="" loading="lazy">
          <span><b>Dan R.</b><small>Roofing · Carmel</small></span>
        </figcaption>
      </figure>
    </div>
  </div>
</section>`,
    },
    effort: 'M',
    risk: 'Low',
    verify: 'Sergio supplies 2 real quotes + review count before this ships. Do not publish placeholder names.',
  },
  {
    id: 'inline-capture',
    title: 'No form outside the funnel, no phone number at all',
    severity: 'P0',
    area: 'Conversion',
    page: 'Websites',
    owner: 'Dev',
    evidence:
      '/en/websites and /en/work contain 0 <form> elements. Sitewide there are 0 tel: links, so a visitor on a phone cannot call in one tap.',
    why:
      'Both pages are high-intent and both dead-end into a link to /preview. Local service buyers overwhelmingly call or text. One inline form plus a tel:/sms: pair converts the traffic already arriving.',
    demo: 'contact',
    snippet: {
      title: 'Inline capture card (post to a GHL inbound webhook)',
      lang: 'html',
      code: `<form class="lz-capture" action="https://YOUR-GHL-INBOUND-WEBHOOK-URL" method="post">
  <p class="lz-capture__title">Get a free preview in 48 hours</p>
  <label>Name <input name="name" autocomplete="name" required></label>
  <label>Phone <input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
  <label>Business <input name="business" autocomplete="organization" required></label>
  <label>Trade
    <select name="trade" required>
      <option value="">Select one</option>
      <option>Roofing</option><option>Cleaning</option><option>Remodeling</option>
      <option>Flooring</option><option>Fencing</option><option>Concrete</option>
      <option>Beauty salon</option><option>Other</option>
    </select>
  </label>
  <button class="lz-btn lz-btn--primary" type="submit">Send my details</button>
  <p class="lz-capture__fine">No calls, no contracts, no credit card.</p>
</form>

<style>
.lz-capture{display:grid;gap:12px;background:#fff;border:1px solid #E3E8EF;border-radius:20px;padding:28px;max-width:460px}
.lz-capture label{display:grid;gap:6px;font-size:14px;font-weight:600;color:#0B1A2E}
.lz-capture input,.lz-capture select{height:48px;border:1.5px solid #D3DAE4;border-radius:10px;padding:0 14px;font:inherit}
.lz-capture input:focus,.lz-capture select:focus{outline:3px solid #2F80FF;outline-offset:2px;border-color:#024CAA}
.lz-capture__fine{font-size:13px;color:#5B6B82}
</style>`,
    },
    effort: 'M',
    risk: 'Medium',
    verify:
      'Submit the form on a phone and confirm the contact lands in the GHL pipeline with a workflow trigger. Then confirm the tel: link opens the dialer.',
  },
  {
    id: 'analytics',
    title: 'Zero analytics and zero conversion tracking',
    severity: 'P0',
    area: 'Conversion',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'No GA4, GTM, Meta pixel, Clarity or Hotjar tag on /, /en, /es, /en/websites or /en/preview. Nothing measures a form submit.',
    why:
      'The whole offer is “get found, get booked, get paid”, and there is no data to prove it or improve it. Without an event on submit, a redesign cannot be evaluated — you would be guessing whether a change helped.',
    snippet: {
      title: 'GA4 + generate_lead event (paste before </body>)',
      lang: 'html',
      code: `<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');

  // Fires for the GHL form and for any custom .lz form
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !form.closest) return;
    gtag('event', 'generate_lead', {
      form_id: form.id || form.getAttribute('name') || 'lead_form',
      page_location: location.href
    });
  }, true);
</script>`,
    },
    effort: 'S',
    risk: 'Low',
    verify:
      'Use GA4 DebugView: submit the form on preview and on the live page, confirm one generate_lead event each, then check Realtime.',
  },

  {
    id: 'hero-h1',
    title: 'The visual headline is a <p>, the <h1> is a 17px label',
    severity: 'P1',
    area: 'Accessibility',
    page: 'Home',
    owner: 'Dev',
    evidence:
      '.lz-hero h1 renders at font-size:17px and holds the SEO line; the 56–92px headline “See your new website before you pay a dollar” is a <p class="lz-display">.',
    why:
      'Screen reader users navigate by heading. The page announces a small keyword line as its only heading and then reads the actual headline as body copy. It also weakens the document outline for search engines.',
    before: `<h1 class="lz-in">Web Design &amp; AI Automation for Local Businesses in&nbsp;Indianapolis</h1>
<p class="lz-display lz-hero__hook lz-in">See your new website <span>before you pay&nbsp;a&nbsp;dollar.</span></p>`,
    after: `<h1 class="lz-hero__h lz-in">
  <span class="lz-hero__kicker">Web Design &amp; AI Automation for Local Businesses in&nbsp;Indianapolis</span>
  <span class="lz-hero__hook lz-display">See your new website <span>before you pay&nbsp;a&nbsp;dollar.</span></span>
</h1>`,
    demo: 'hero',
    snippet: {
      title: 'CSS to keep the current look',
      lang: 'css',
      code: `/* was: .lz-hero h1 { … font-size:17px … } */
.lz-hero__h{display:flex;flex-direction:column;align-items:flex-start;gap:18px}
.lz-hero__kicker{display:inline-flex;align-items:flex-start;gap:12px;max-width:440px;
  font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:17px;
  letter-spacing:.14em;text-transform:uppercase;color:#024CAA;line-height:1.35}
.lz-hero__kicker::before{content:'';width:24px;height:2px;margin-top:11px;border-radius:2px;
  background:currentColor;flex:none}
.lz-hero__hook{font-size:clamp(56px,6.2vw,92px);line-height:.9;text-transform:uppercase;
  color:#0B1A2E;display:block}
.lz-hero__hook span{color:#024CAA}`,
    },
    effort: 'S',
    risk: 'Low',
    verify: 'Headings Map or VoiceOver rotor should show one h1 whose text starts with the big headline.',
  },
  {
    id: 'mobile-preview-frame',
    title: 'The best visual is deleted on mobile',
    severity: 'P1',
    area: 'UX',
    page: 'Home',
    owner: 'Dev',
    evidence:
      'Inside @media (max-width:640px): `.lz-pv__frame{display:none}`. The pinned-scroll demo only runs at min-width:1025px, so on mobile the “See it first” section is a plain text list with no picture.',
    why:
      'Most local-service traffic is mobile. The section that shows what a preview looks like — the core of the offer — is removed on the device most visitors use.',
    before: `@media (max-width:640px){
  /* … */
  .lz-pv__frame{display:none}
  /* … */
}`,
    after: `@media (max-width:640px){
  .lz-pv__frame{display:block;max-width:100%;margin-top:36px}
  .lz-pv__screen{aspect-ratio:4/3}
  /* no scroll choreography on mobile: show a finished screen instead */
  .lz-pv__state{position:absolute}
  .lz-pv__s2{opacity:1;transform:none;filter:none}
  .lz-pv__s2 img{clip-path:inset(0 0 46% 0)}
  .lz-pv__s1,.lz-pv__s3{display:none}
}`,
    effort: 'S',
    risk: 'Low',
    verify: 'Load at 390×844 and confirm the browser mockup renders with a screenshot inside, and that no horizontal scroll appears.',
  },
  {
    id: 'word-highlight-contrast',
    title: 'The “Just the owner” statement starts at 28% opacity',
    severity: 'P1',
    area: 'Accessibility',
    page: 'Home',
    owner: 'Dev',
    evidence:
      '.lz-wh .lz-w{color:rgba(11,26,46,.28)} — the highlight-on-scroll effect leaves most words at 28% ink until the user scrolls far enough. Reduced-motion users get the final state, everyone else reads through the effect.',
    why:
      'Contrast at 28% is roughly 1.9:1 against white, far below WCAG AA (4.5:1). Anyone who pauses, scrolls slowly, or has low vision reads a deliberately faded statement. The effect is nice; the resting state should still be legible.',
    before: `.lz-wh .lz-w{color:rgba(11,26,46,.28)}
.lz-wh em .lz-w{color:rgba(2,76,170,.3)}`,
    after: `.lz-wh .lz-w{color:rgba(11,26,46,.58)}
.lz-wh em .lz-w{color:rgba(2,76,170,.55)}`,
    effort: 'S',
    risk: 'Low',
    verify: 'Contrast checker on the resting state, or axe DevTools; aim for ≥4.5:1 for the body-size words.',
  },
  {
    id: 'menu-focus-trap',
    title: 'Mobile menu has no focus trap and no inert background',
    severity: 'P1',
    area: 'Accessibility',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'The burger toggles `.is-open` and Escape closes it (good), but focus is never moved into the panel and `<main>`/footer are never marked inert, so Tab walks into content behind the overlay.',
    why:
      'Keyboard and switch users can tab into a visually hidden page while the menu is open. It is also a WCAG 2.4.3 focus-order issue that a quick audit will flag.',
    snippet: {
      title: 'Add to the existing menu script',
      lang: 'js',
      code: `var menu = document.getElementById('lz-menu');
var page = document.querySelector('main');
var foot = document.querySelector('.lz-foot');

function focusables(){
  return [].filter.call(menu.querySelectorAll('a,button'), function (el) {
    return el.offsetParent !== null;
  });
}

function setMenu(open){
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  // NEW: trap focus + inert the page
  if (page) page.inert = open;
  if (foot) foot.inert = open;
  if (open) { var f = focusables(); if (f[0]) f[0].focus(); }
  else burger.focus();
}

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Tab' || !nav.classList.contains('is-open')) return;
  var f = focusables(); if (!f.length) return;
  var first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});`,
    },
    effort: 'S',
    risk: 'Low',
    verify: 'Open the menu at 390px and press Tab repeatedly: focus must cycle inside the panel, never behind it.',
  },
  {
    id: 'sticky-cta-focusable',
    title: 'The hidden mobile CTA is still keyboard-focusable',
    severity: 'P1',
    area: 'Accessibility',
    page: 'Home',
    owner: 'Dev',
    evidence:
      '.lz-sticky is translated off-screen with transform:translateY(140%) but never sets visibility, display or inert, so its link stays in the tab order on mobile before the user has scrolled.',
    why:
      'A focus ring lands on an invisible button below the viewport. Keyboard users lose their place, and screen readers announce a CTA that is not on screen.',
    before: `.lz-sticky{display:block;position:fixed;…;transform:translateY(140%);transition:…}
.lz-sticky.is-on{transform:none}`,
    after: `.lz-sticky{display:block;position:fixed;…;transform:translateY(140%);
  visibility:hidden;pointer-events:none;transition:…}
.lz-sticky.is-on{transform:none;visibility:visible;pointer-events:auto}`,
    effort: 'S',
    risk: 'Low',
    verify: 'At 390px, Tab from the top of the page: focus must never land on the sticky CTA until it slides in.',
  },

  {
    id: 'robots-sitemap',
    title: 'robots.txt is empty and sitemap.xml lists zero URLs',
    severity: 'P2',
    area: 'SEO',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'GET /robots.txt → 200, 0 bytes. GET /sitemap.xml → 200 with a valid but empty <urlset></urlset>.',
    why:
      'Crawlers get no sitemap and no explicit permission signal. With six pages the site will still be found via links, but the empty files look broken and block fast, reliable indexing of new pages such as the city landing pages.',
    snippet: {
      title: 'public/robots.txt',
      lang: 'text',
      code: `User-agent: *
Allow: /

Sitemap: https://lezamateam.com/sitemap.xml`,
    },
    effort: 'S',
    risk: 'Low',
    verify: 'Re-fetch both URLs, then submit the sitemap in Google Search Console and confirm “Success”.',
  },
  {
    id: 'hreflang',
    title: 'Bilingual site with zero hreflang link tags',
    severity: 'P2',
    area: 'SEO',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'The <head> of /en and /es contains no <link rel="alternate" hreflang>. The only hreflang attributes are on the visible EN/ES anchors, which crawlers ignore for pairing.',
    why:
      'Without the link tags, Google has to guess that /en and /es are translations rather than duplicates. Spanish-speaking searchers in Indianapolis are exactly the audience the bilingual positioning targets.',
    snippet: {
      title: 'Add to <head> of each real page pair',
      lang: 'html',
      code: `<!-- on /en -->
<link rel="alternate" hreflang="en" href="https://lezamateam.com/en">
<link rel="alternate" hreflang="es" href="https://lezamateam.com/es">
<link rel="alternate" hreflang="x-default" href="https://lezamateam.com/en">

<!-- the Spanish slugs are NOT literal translations, so use the real URLs -->
/en/websites   <->  /es/sitios-web
/en/services   <->  /es/servicios
/en/preview    <->  /es/vista-previa
/en/contact    <->  /es/contacto
/en/work       <->  /es/portafolio   (404 today — see the broken-links fix)
/en/privacy    <->  /es/privacidad   (404 today)
/en/terms      <->  /es/terminos     (404 today)

<!-- every pair must be reciprocal on both sides, plus x-default -->`,
    },
    effort: 'S',
    risk: 'Low',
    verify: 'Run a hreflang validator and confirm every pair is reciprocal, including x-default.',
  },
  {
    id: 'canonical-og',
    title: '/preview has no canonical; og:url and og:locale missing',
    severity: 'P2',
    area: 'SEO',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'Canonical is present on /, /en, /es and /en/websites, absent on /en/preview. No og:url or og:locale on any page, and meta keywords is still present (ignored by Google).',
    why:
      'A funnel page without a canonical can be indexed in several variants (with UTM parameters, for example). Missing og:url makes shares ambiguous, and og:locale is what tells Facebook/LinkedIn which language the card is in.',
    snippet: {
      title: 'Per-page head block',
      lang: 'html',
      code: `<link rel="canonical" href="https://lezamateam.com/en/preview">
<meta property="og:url" content="https://lezamateam.com/en/preview">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="es_US">

<!-- drop this line, it does nothing for Google -->
<meta name="keywords" content="…">`,
    },
    effort: 'S',
    risk: 'Low',
    verify: 'Fetch each URL with a Facebook/Twitter card debugger and confirm the URL and locale resolve, not just the title.',
  },
  {
    id: 'schema-gaps',
    title: 'LocalBusiness schema is missing the local part',
    severity: 'P2',
    area: 'SEO',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'The ProfessionalService JSON-LD has name, url, email, areaServed, knowsLanguage and makesOffer, but no address, telephone, priceRange, openingHours or aggregateRating.',
    why:
      'Local rich results rely on NAP (name, address, phone). Without an address and phone, the entity is weaker for “web design near me” style queries and cannot show a rating in results.',
    before: `{
  "@type": "ProfessionalService",
  "@id": "https://lezamateam.com/#business",
  "name": "Lezama Team",
  "url": "https://lezamateam.com/en",
  "email": "info@lezamateam.com"
  // no address, no telephone, no priceRange, no rating
}`,
    after: `{
  "@type": "ProfessionalService",
  "@id": "https://lezamateam.com/#business",
  "name": "Lezama Team",
  "url": "https://lezamateam.com/en",
  "email": "info@lezamateam.com",
  "telephone": "+1-317-000-0000",
  "priceRange": "$$",
  "image": "https://lezamateam.com/og/team.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Noblesville",
    "addressRegion": "IN",
    "addressCountry": "US"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "09:00", "closes": "18:00"
  }],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "27"
  }
}`,
    effort: 'M',
    risk: 'Low',
    verify: 'Rich Results Test must show LocalBusiness with no errors or warnings, and the rating must match the real review count.',
  },
  {
    id: 'city-pages',
    title: 'Keywords target five cities, only one page exists',
    severity: 'P2',
    area: 'SEO',
    page: 'Sitewide',
    owner: 'Content',
    evidence:
      'The meta keywords list Noblesville, Carmel, Fishers, Westfield and Hamilton County, but the site has six pages total and none of them is city-specific.',
    why:
      '“Web design Carmel” is a separate query from “web design Indianapolis” and far less competitive. Each city page is a real ranking surface, and it gives the “local” positioning something to link to.',
    snippet: {
      title: 'Proposed URL and content outline',
      lang: 'text',
      code: `/en/web-design-carmel
/en/web-design-fishers
/en/web-design-noblesville
/en/web-design-westfield
/es/diseno-web-carmel   (etc.)

H1   Web Design in {City}, Indiana
H2   Local businesses we build for in {City}
H2   What a website costs in {City}
H2   Recent work near {City}
H2   Questions from {City} business owners
CTA  Get a free preview in 48 hours

Each page needs: one real local proof point, the city in the
title/description/canonical/hreflang, and a link from /en/websites.`,
    },
    effort: 'L',
    risk: 'Medium',
    verify: 'No doorway pages: each city page must have unique copy and at least one genuine local signal, or Google may discount all of them.',
  },

  {
    id: 'fonts',
    title: 'Eight font weights across two families',
    severity: 'P3',
    area: 'Performance',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'The Google Fonts request loads Barlow Condensed 600/700/800/900 and Inter 400/500/600/700 — 8 weights, each a separate woff2 file per Unicode range.',
    why:
      'Only a few weights are actually used in the CSS. Trimming to the used set cuts render-blocking font bytes and removes a third-party request from the critical path.',
    before: `family=Barlow+Condensed:wght@600;700;800;900
family=Inter:wght@400;500;600;700`,
    after: `family=Barlow+Condensed:wght@800;900
family=Inter:wght@400;600`,
    snippet: {
      title: 'Step 2: self-host a subset (optional but faster)',
      lang: 'css',
      code: `@font-face{
  font-family:'Barlow Condensed';
  font-style:normal;
  font-weight:800 900;
  font-display:swap;
  src:url('/fonts/barlow-condensed-latin.woff2') format('woff2');
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC;
}
@font-face{
  font-family:'Inter';
  font-style:normal;
  font-weight:400 600;
  font-display:swap;
  src:url('/fonts/inter-latin.woff2') format('woff2');
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC;
}`,
    },
    effort: 'S',
    risk: 'Low',
    verify: 'Search the stylesheet for every font-weight used, then compare the Network panel font transfer before/after.',
  },
  {
    id: 'srcset-preconnect',
    title: 'Oversized portfolio images and a missing preconnect',
    severity: 'P3',
    area: 'Performance',
    page: 'Home',
    owner: 'Dev',
    evidence:
      'The portfolio <img> tags serve 838px-wide WebP files (75KB and 112KB) into a ~350px mobile slot, with no srcset. The head preconnects images.leadconnectorhq.com, but every asset comes from files.leadconnectorhq.com.',
    why:
      'Roughly 100KB of avoidable mobile download, plus one extra connection setup on the critical path. Both are one-line fixes with no visual change.',
    before: `<link rel="preconnect" href="https://images.leadconnectorhq.com">
<img src="…/work-copperline-roofing.webp" width="838" height="524" alt="" loading="lazy" decoding="async">`,
    after: `<link rel="preconnect" href="https://files.leadconnectorhq.com" crossorigin>
<img
  src="…/work-copperline-roofing.webp"
  srcset="…/work-copperline-roofing-480.webp 480w,
          …/work-copperline-roofing-838.webp 838w"
  sizes="(max-width: 860px) 90vw, 380px"
  width="838" height="524" alt="" loading="lazy" decoding="async">`,
    effort: 'S',
    risk: 'Low',
    verify: 'At 390px, confirm the browser picks the 480w candidate in DevTools → Network → Img.',
  },
  {
    id: 'ghl-reset-hack',
    title: 'The layout depends on an !important sledgehammer',
    severity: 'P3',
    area: 'Code health',
    page: 'Sitewide',
    owner: 'Dev',
    evidence:
      'The block opens with body *:has(.lz){padding:0!important;margin:0!important;width:100%!important;…} — an !important reset applied to every ancestor of the module, plus a JS loop that sets the same properties inline on the parent chain.',
    why:
      'It works today, but it will silently break the moment the section is nested differently or GHL changes its wrapper. Debugging that later will cost hours, because the layout no longer has a normal cascade.',
    before: `body *:has(.lz){
  padding:0!important;margin:0!important;max-width:none!important;
  width:100%!important;min-width:0!important;border:0!important;
  box-shadow:none!important;border-radius:0!important;
  overflow:visible!important;gap:0!important
}`,
    after: `/* reset only the two wrappers GHL actually injects */
.lz-section, .lz-row, .lz-col{
  padding:0;margin:0;max-width:none;width:100%;
  min-width:0;border:0;box-shadow:none;border-radius:0;gap:0
}`,
    effort: 'M',
    risk: 'Medium',
    verify: 'Compare full-page screenshots at 1440 / 768 / 390 before and after; the diff should be pixel-identical.',
  },
]

export const bySeverity = (s: Severity) => fixes.filter((f) => f.severity === s)
