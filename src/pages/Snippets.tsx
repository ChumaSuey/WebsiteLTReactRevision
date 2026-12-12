import { fixes } from '../data/fixes'
import { CodeBlock } from '../components/CodeBlock'

function snippet(id: string) {
  return fixes.find((fix) => fix.id === id)?.snippet
}

const steps = [
  {
    id: 'no-calls-copy',
    title: 'Kill the contradiction',
    body: 'Replace the four “No calls” trust items with “No pressure”. Two minutes, zero risk, immediately removes the reason a visitor distrusts the CTA.',
  },
  {
    id: 'hero-h1',
    title: 'Make the headline the h1',
    body: 'Wrap the kicker and the big line in one h1, then swap the CSS selector. Same pixels, correct document outline.',
  },
  {
    id: 'social-proof',
    title: 'Add the proof block',
    body: 'Needs content from Sergio first: two real quotes, a review count and a photo. Publish nothing with placeholder names on it.',
  },
  {
    id: 'pricing-anchor',
    title: 'Put a number on each tier',
    body: 'Keep his three tiers and layout; add a “from $X” line to each card. This is the highest-value content change on the site.',
  },
  {
    id: 'inline-capture',
    title: 'Add capture and one-tap call',
    body: 'Form posts to a GHL inbound webhook, so the CRM workflow keeps working. Add tel: and sms: links in the header and near the CTA.',
  },
  {
    id: 'analytics',
    title: 'Turn measurement on',
    body: 'GA4 plus one generate_lead event. Without this, nobody can tell whether any of the other fixes helped.',
  },
  {
    id: 'robots-sitemap',
    title: 'Fix the plumbing',
    body: 'Real robots.txt, a populated sitemap, reciprocal hreflang links and the missing local fields in the schema. All paste-in head/root changes.',
  },
]

export function Snippets() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec__head">
          <span className="eyebrow">Handover</span>
          <h2>Paste order, in the order it should ship.</h2>
          <p>
            Everything here targets the existing <code className="inline-code">.lz</code>{' '}
            namespace, so it drops into the same GoHighLevel custom code block without touching
            the rest of the page.
          </p>
        </div>

        <div className="callout callout--warn" style={{ marginBottom: 28 }}>
          <b>Before pasting:</b> duplicate the page in GoHighLevel and work on the copy first.
          Every snippet is reversible, but a duplicate turns a mistake into a two-click rollback.
          Keep a full-page screenshot at 1440 / 768 / 390 as the regression baseline.
        </div>

        <div className="callout callout--warn" style={{ marginBottom: 28 }}>
          <b>Step zero, before anything else:</b> the Spanish nav and both Spanish legal links
          point at pages that do not exist — <code className="inline-code">/es/portafolio</code>,{' '}
          <code className="inline-code">/es/privacidad</code> and{' '}
          <code className="inline-code">/es/terminos</code> all return 404.{' '}
          <a className="link" href="#/fixes?focus=es-broken-links">
            Open the fix →
          </a>
        </div>

        <div className="steps">
          {steps.map((step, index) => {
            const data = snippet(step.id)
            return (
              <div className="step" key={step.id}>
                <span className="step__n">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {data && (
                    <div className="mt-14">
                      <CodeBlock
                        code={data.code}
                        lang={data.lang}
                        title={data.title}
                        label="Copy snippet"
                      />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="callout mt-24">
          <b>Why this order:</b> steps 1–2 are cosmetic and risk-free, so they build confidence.
          Steps 3–5 change conversion. Step 6 is what proves 3–5 worked. Step 7 is crawl hygiene
          that only matters once the content exists.
        </div>
      </div>
    </section>
  )
}
