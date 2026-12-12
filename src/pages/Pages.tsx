import site from '../data/site.json'
import { BeforeShot } from '../components/BeforeShot'

type PageRow = {
  path: string
  lang: string
  title: string
  canonical: string | null
  hreflangLinks: number
  htmlKb: number
  forms: number | string
  images: number
  analytics: string[]
  note?: string
  priceHits?: number
}

export function Pages() {
  const pages = site.pages as PageRow[]
  const m = site.measurements

  return (
    <>
      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <span className="eyebrow">Parsed inventory</span>
            <h2>What the crawl actually returned.</h2>
            <p>
              Extracted from the live HTML on {site.capturedAt}. Platform: {site.platform.stack} —
              implemented as {site.platform.implementation}.
            </p>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Lang</th>
                  <th>HTML</th>
                  <th>Canonical</th>
                  <th>hreflang</th>
                  <th>Forms</th>
                  <th>Analytics</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => (
                  <tr key={page.path}>
                    <td>
                      <code className="inline-code">{page.path}</code>
                      {typeof page.priceHits === 'number' && (
                        <div className="bad" style={{ fontSize: 12 }}>
                          {page.priceHits} price mentions
                        </div>
                      )}
                    </td>
                    <td>{page.lang}</td>
                    <td className="num">{page.htmlKb} KB</td>
                    <td>
                      {page.canonical ? <span className="ok">yes</span> : <span className="bad">missing</span>}
                    </td>
                    <td className="num">
                      <span className="bad">{page.hreflangLinks}</span>
                    </td>
                    <td>
                      {page.forms === 0 ? <span className="bad">0</span> : <span className="ok">{page.forms}</span>}
                    </td>
                    <td>
                      {page.analytics.length === 0 ? (
                        <span className="bad">none</span>
                      ) : (
                        page.analytics.join(', ')
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid-3 mt-24">
            <div className="card">
              <span className="badge badge--area">robots.txt</span>
              <h3 className="mt-14">Empty file</h3>
              <p>
                Returns HTTP 200 with <b>{m.robotsTxt.bytes} bytes</b>. No crawl rules and no
                sitemap reference.
              </p>
            </div>
            <div className="card">
              <span className="badge badge--area">sitemap.xml</span>
              <h3 className="mt-14">Zero URLs</h3>
              <p>
                Valid XML, empty <code className="inline-code">&lt;urlset&gt;</code>. Six live
                pages, none listed.
              </p>
            </div>
            <div className="card">
              <span className="badge badge--area">Analytics</span>
              <h3 className="mt-14">Nothing measured</h3>
              <p>
                No GA4, GTM, Meta pixel or heatmap tag on any of the six pages. Form submits are
                invisible.
              </p>
            </div>
          </div>

          <div className="mt-40">
            <h3
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 800,
                textTransform: 'uppercase',
                fontSize: 28,
                lineHeight: 1,
                marginBottom: 6,
              }}
            >
              Three dead links, all in Spanish
            </h3>
            <p className="muted" style={{ fontSize: 14, marginBottom: 14 }}>
              Every internal link was requested once. The English tree is clean; the Spanish tree
              has three 404s, and they are the main nav plus both legal pages.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Link</th>
                    <th>Where</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {m.brokenLinks.map((link) => (
                    <tr key={link.href}>
                      <td>
                        <code className="inline-code">{link.href}</code>
                      </td>
                      <td>{link.where}</td>
                      <td className="bad">{link.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <span className="eyebrow">Before</span>
            <h2>Captured at 1440 and 390.</h2>
            <p>
              Real screenshots of the live site, taken with Playwright. These are the baseline the
              React demos are measured against.
            </p>
          </div>

          <div className="grid-2">
            <BeforeShot
              file="home-en-1440.jpg"
              alt="Current lezamateam.com home page at 1440 pixels wide"
              caption="Home (EN) · desktop above the fold"
              href="https://lezamateam.com/en"
            />
            <BeforeShot
              file="home-en-390.jpg"
              alt="Current lezamateam.com home page at 390 pixels wide"
              caption="Home (EN) · mobile above the fold"
              href="https://lezamateam.com/en"
            />
            <BeforeShot
              file="websites-en-1440.jpg"
              alt="Current lezamateam.com websites page at 1440 pixels wide"
              caption="Websites · desktop above the fold"
              href="https://lezamateam.com/en/websites"
            />
            <BeforeShot
              file="work-en-1440.jpg"
              alt="Current lezamateam.com work page at 1440 pixels wide"
              caption="Work · desktop above the fold"
              href="https://lezamateam.com/en/work"
            />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <span className="eyebrow">Portfolio</span>
            <h2>Three projects, two labelled concept.</h2>
            <p>
              This is the entire proof surface of the site. The images are well optimized; the
              credibility is what is thin.
            </p>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Type</th>
                  <th>Image weight</th>
                </tr>
              </thead>
              <tbody>
                {m.portfolio.map((item) => (
                  <tr key={item.name}>
                    <td>{item.name}</td>
                    <td>
                      {item.type === 'Concept' ? (
                        <span className="warn">{item.type}</span>
                      ) : (
                        <span className="ok">{item.type}</span>
                      )}
                    </td>
                    <td className="num">{item.imageKb} KB</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
