type Item = { b: string; how: string; tool: string }
type Group = { title: string; intro: string; items: Item[] }

const groups: Group[] = [
  {
    title: 'Conversion',
    intro: 'A fix is not done until the lead actually lands somewhere.',
    items: [
      {
        b: 'A form submit creates a contact in the GHL pipeline',
        how: 'Submit from a phone, then check Contacts → the new record, plus the workflow log.',
        tool: 'Manual',
      },
      {
        b: 'generate_lead fires once per submit',
        how: 'GA4 → Admin → DebugView, submit the form, confirm a single event with form_id.',
        tool: 'GA4',
      },
      {
        b: 'tel: and sms: open the native dialer and messages app',
        how: 'Tap both on iOS and Android. The dialer must prefill the number.',
        tool: 'Device',
      },
      {
        b: 'Every pricing tier shows a number or an explicit range',
        how: 'Read /en/websites and /es/websites end to end. “Contact us” is not a price.',
        tool: 'Manual',
      },
    ],
  },
  {
    title: 'Accessibility',
    intro: 'Everything below is keyboard-testable in ten minutes.',
    items: [
      {
        b: 'Full keyboard pass with no mouse',
        how: 'Tab from the top: every link, button and form field is reachable with a visible focus ring.',
        tool: 'Keyboard',
      },
      {
        b: 'Mobile menu traps focus',
        how: 'Open the menu at 390px, press Tab repeatedly: focus cycles inside the panel and never reaches the page behind.',
        tool: 'Keyboard',
      },
      {
        b: 'Contrast is at least 4.5:1 for body text',
        how: 'Run axe; then check the word-highlight resting state specifically.',
        tool: 'axe',
      },
      {
        b: 'Exactly one h1, and it is the headline',
        how: 'Headings Map extension or the VoiceOver rotor: the h1 must read the big line first.',
        tool: 'Headings',
      },
      {
        b: 'Reduced motion never hides content',
        how: 'Enable “reduce motion” in the OS: the owner statement must be fully readable without scrolling.',
        tool: 'OS setting',
      },
      {
        b: 'No horizontal scroll at 320px',
        how: 'Set the viewport to 320×640 and scroll to the bottom. Watch for the floating preview chip.',
        tool: 'DevTools',
      },
    ],
  },
  {
    title: 'SEO',
    intro: 'Fetch, validate, then re-fetch after deploy.',
    items: [
      {
        b: 'robots.txt and sitemap.xml return real content',
        how: 'Both URLs return 200 with the expected bytes and a non-empty urlset.',
        tool: 'curl',
      },
      {
        b: 'hreflang pairs are reciprocal',
        how: 'Every EN page points to its ES twin and back, including x-default.',
        tool: 'Validator',
      },
      {
        b: 'Every indexable page has a self-referencing canonical',
        how: 'View source on /en, /es, /en/websites, /en/work and /en/preview.',
        tool: 'View source',
      },
      {
        b: 'LocalBusiness schema passes with no warnings',
        how: 'Paste the URL into the Rich Results Test and confirm LocalBusiness is detected.',
        tool: 'Rich Results',
      },
      {
        b: 'Social cards resolve to the right page',
        how: 'Use the Facebook and X card debuggers; check og:url and og:locale, not just the image.',
        tool: 'Debugger',
      },
    ],
  },
  {
    title: 'Performance',
    intro: 'Measure on a throttled mobile profile, not on localhost.',
    items: [
      {
        b: 'LCP under 2.5s on mobile',
        how: 'PageSpeed Insights, mobile, field data if available, lab data as fallback.',
        tool: 'PageSpeed',
      },
      {
        b: 'No more than five font weights loaded',
        how: 'Network → filter Font. Count the woff2 files actually requested.',
        tool: 'DevTools',
      },
      {
        b: 'Portfolio images use srcset on mobile',
        how: 'At 390px, check that the 480w candidate is selected and the transfer drops.',
        tool: 'DevTools',
      },
      {
        b: 'CLS under 0.1 including the sticky CTA',
        how: 'Scroll the full page on mobile and watch the layout-shift overlay.',
        tool: 'Lighthouse',
      },
    ],
  },
  {
    title: 'Regression',
    intro: 'Prove the rest of the page did not move.',
    items: [
      {
        b: 'Full-page screenshots are identical at 1440 / 768 / 390',
        how: 'Compare against the /proposal/img/before baseline; only intended areas may differ.',
        tool: 'Playwright',
      },
      {
        b: 'No console errors or failed requests',
        how: 'Console must be clean on load, on menu open, on FAQ open and on scroll.',
        tool: 'DevTools',
      },
      {
        b: 'FAQ still works with JavaScript disabled',
        how: 'Disable JS and open every <details>: content must expand natively.',
        tool: 'DevTools',
      },
      {
        b: 'The ES version mirrors every change',
        how: 'Copy changes are pairs. Any string added in EN must exist in ES.',
        tool: 'Manual',
      },
    ],
  },
]

export function QA() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec__head">
          <span className="eyebrow">Definition of done</span>
          <h2>The checks I would run before calling any of this shipped.</h2>
          <p>
            Written for someone with a QA background: each item has an observable result and a
            tool. If a fix cannot be verified, it goes back to the developer.
          </p>
        </div>

        <div className="legend" style={{ marginBottom: 24 }}>
          <span>
            <b>Tool</b> = where to look
          </span>
          <span>
            <b>Manual</b> = human judgement, no tool
          </span>
          <span>
            <b>Device</b> = real phone, not an emulator
          </span>
        </div>

        {groups.map((group) => (
          <div key={group.title} style={{ marginBottom: 30 }}>
            <h3
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 800,
                textTransform: 'uppercase',
                fontSize: 26,
                lineHeight: 1,
                marginBottom: 4,
              }}
            >
              {group.title}
            </h3>
            <p className="muted" style={{ fontSize: 14, marginBottom: 12 }}>
              {group.intro}
            </p>
            <ul className="checklist">
              {group.items.map((item) => (
                <li className="check" key={item.b}>
                  <span className="check__box" aria-hidden="true" />
                  <span>
                    <b>{item.b}</b>
                    <span>{item.how}</span>
                  </span>
                  <span className="check__tool">{item.tool}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="callout">
          <b>Release gate:</b> no P0 ships without a form submit that lands in the CRM and a
          generate_lead event in GA4. Those two facts are the difference between a redesign and a
          guess.
        </div>
      </div>
    </section>
  )
}
