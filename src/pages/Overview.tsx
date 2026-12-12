import { fixes, severityMeta, type Severity } from '../data/fixes'
import site from '../data/site.json'
import type { Route } from '../lib/useHashRoute'

const order: Severity[] = ['P0', 'P1', 'P2', 'P3']
const when: Record<Severity, string> = {
  P0: 'This week',
  P1: 'This sprint',
  P2: 'This month',
  P3: 'When there is room',
}

export function Overview({ go }: { go: (route: Route, focus?: string) => void }) {
  const m = site.measurements

  return (
    <>
      <section className="hero">
        <div className="wrap hero__in">
          <span className="eyebrow">Correction proposal · December 2026</span>
          <h1 className="display">
            A site that works harder <em>for the same brand.</em>
          </h1>
          <p className="hero__sub">
            I read the live HTML, CSS and JavaScript behind lezamateam.com. The design is better
            than most local agency sites — the typography, the section rhythm and the writing are
            genuinely good. These are the {fixes.length} changes that would make it convert, rank
            and hold up on a phone.
          </p>
          <div className="hero__meta">
            <span>
              <b>6 URLs</b> crawled
            </span>
            <span>
              <b>EN + ES</b> with hreflang gaps
            </span>
            <span>
              <b>GoHighLevel</b> custom code block
            </span>
            <span>
              Captured <b>{site.capturedAt}</b>
            </span>
          </div>
          <div className="row">
            <a className="btn btn--light" href="#/fixes" onClick={() => go('fixes')}>
              Read the fixes
            </a>
            <a className="btn btn--ghost" href="#/snippets" onClick={() => go('snippets')}>
              Paste order for Sergio
            </a>
          </div>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap">
          <div className="stats">
            <div className="stat">
              <b>{fixes.length}</b>
              <span>prioritized fixes, each with a paste-ready snippet</span>
            </div>
            <div className="stat stat--bad">
              <b>{fixes.filter((f) => f.severity === 'P0').length}</b>
              <span>P0 conversion blockers shipping this week</span>
            </div>
            <div className="stat stat--bad">
              <b>{m.analyticsVendors}</b>
              <span>analytics tags on any page — no form submit is measured</span>
            </div>
            <div className="stat stat--bad">
              <b>0</b>
              <span>prices shown on the page that sells three tiers</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <span className="eyebrow">The three that matter most</span>
            <h2>Proof, price and a phone number.</h2>
            <p>
              The visual design is not the bottleneck. The bottleneck is that a high-intent
              visitor cannot see evidence, cannot see a number, and cannot call.
            </p>
          </div>

          <div className="grid-3">
            <article className="card">
              <span className="badge badge--p0">P0</span>
              <h3 className="mt-14">No proof</h3>
              <p>
                Zero testimonials, zero review counts, no owner photo, and two of three portfolio
                items are labelled “Concept”. The page sells trust without showing any.
              </p>
              <p className="mt-14">
                <a className="link" href="#/fixes?focus=social-proof" onClick={() => go('fixes', 'social-proof')}>
                  Fix: proof module →
                </a>
              </p>
            </article>

            <article className="card">
              <span className="badge badge--p0">P0</span>
              <h3 className="mt-14">No price</h3>
              <p>
                “Three levels. One goal: more clients.” — Basic, Growth, Scale, and not a single
                dollar amount on the page. It forces the exact call the site promises to avoid.
              </p>
              <p className="mt-14">
                <a className="link" href="#/fixes?focus=pricing-anchor" onClick={() => go('fixes', 'pricing-anchor')}>
                  Fix: price anchor →
                </a>
              </p>
            </article>

            <article className="card">
              <span className="badge badge--p0">P0</span>
              <h3 className="mt-14">No way to call</h3>
              <p>
                Zero <code className="inline-code">tel:</code> links and zero forms outside the
                preview funnel. On a phone, a visitor who wants to call has to copy a number that
                is not there.
              </p>
              <p className="mt-14">
                <a className="link" href="#/fixes?focus=inline-capture" onClick={() => go('fixes', 'inline-capture')}>
                  Fix: inline capture + call →
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <span className="eyebrow">Priority</span>
            <h2>What ships in which order.</h2>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Priority</th>
                  <th>What it covers</th>
                  <th>Count</th>
                  <th>When</th>
                </tr>
              </thead>
              <tbody>
                {order.map((severity) => (
                  <tr key={severity}>
                    <td>
                      <span className={`badge badge--${severity.toLowerCase()}`}>{severity}</span>
                    </td>
                    <td>{severityMeta[severity].blurb}</td>
                    <td className="num">{fixes.filter((f) => f.severity === severity).length}</td>
                    <td>{when[severity]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="grid-2">
            <div>
              <div className="sec__head">
                <span className="eyebrow">Credit where it is due</span>
                <h2>What is already good.</h2>
              </div>
              <ul className="checklist">
                {[
                  'A real typographic system: Barlow Condensed display over Inter body, used consistently.',
                  'Clear narrative order: problem → offer → proof → process → owner → FAQ → CTA.',
                  'Semantic sections, aria-labelledby, focus-visible rings and prefers-reduced-motion.',
                  'Native <details> FAQ that still works without JavaScript.',
                  'Images are WebP with width/height set; the hero has fetchpriority="high".',
                  'FAQ and LocalBusiness JSON-LD already exist — they just need the local fields.',
                ].map((item) => (
                  <li className="check" key={item}>
                    <span className="check__box" aria-hidden="true" />
                    <span>{item}</span>
                    <span className="ok">Keep</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="sec__head">
                <span className="eyebrow">Measured, not guessed</span>
                <h2>The numbers behind this.</h2>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Check</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>robots.txt</td>
                      <td className="bad">{m.robotsTxt.bytes} bytes</td>
                    </tr>
                    <tr>
                      <td>sitemap.xml</td>
                      <td className="bad">{m.sitemapXml.urls} URLs</td>
                    </tr>
                    <tr>
                      <td>hreflang link tags</td>
                      <td className="bad">{m.hreflangLinkTags}</td>
                    </tr>
                    <tr>
                      <td>Analytics vendors</td>
                      <td className="bad">{m.analyticsVendors}</td>
                    </tr>
                    <tr>
                      <td>Font weights loaded</td>
                      <td className="warn">{m.fontWeights} — 5 are enough</td>
                    </tr>
                    <tr>
                      <td>Testimonials</td>
                      <td className="bad">{m.testimonials}</td>
                    </tr>
                    <tr>
                      <td>Phone links</td>
                      <td className="bad">{m.phoneLinks}</td>
                    </tr>
                    <tr>
                      <td>Broken internal links</td>
                      <td className="bad">
                        {m.brokenLinks.length} of {m.internalLinksChecked}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <span className="eyebrow">How to use this</span>
            <h2>Three lanes, one handover.</h2>
          </div>

          <div className="steps">
            <div className="step">
              <span className="step__n">1</span>
              <div>
                <h3>Read the fix, not the code</h3>
                <p>
                  Every fix has an evidence line (what I measured), a reason (why it costs
                  conversions or rankings), and a “how to verify” check. Start with the five P0s.
                </p>
              </div>
            </div>
            <div className="step">
              <span className="step__n">2</span>
              <div>
                <h3>Paste the snippet into the GHL custom code block</h3>
                <p>
                  All snippets use his existing <code className="inline-code">.lz</code> namespace
                  and are scoped, so they drop into the same block without touching the rest of
                  the page. The paste order lives on the Snippets page.
                </p>
              </div>
            </div>
            <div className="step">
              <span className="step__n">3</span>
              <div>
                <h3>Use the React demos as the target</h3>
                <p>
                  The live demos are the intended result, rendered with his own brand tokens. They
                  are a reference, not a replacement: the production site stays vanilla inside
                  GoHighLevel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
