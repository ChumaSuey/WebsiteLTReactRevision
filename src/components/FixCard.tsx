import type { Fix } from '../data/fixes'
import { AreaBadge, PageBadge, SeverityBadge } from './Badges'
import { CodeBlock } from './CodeBlock'
import { Tabs, type TabItem } from './Tabs'
import { HeroFixed } from './demos/HeroFixed'
import { SocialProofDemo } from './demos/SocialProofDemo'
import { PricingDemo } from './demos/PricingDemo'
import { ContactDemo } from './demos/ContactDemo'
import type { Demo } from '../data/fixes'

const previewLinks: Record<string, { page: string; to?: string }> = {
  'hero-h1': { page: 'home', to: 'hero' },
  'social-proof': { page: 'home', to: 'proof' },
  'pricing-anchor': { page: 'websites', to: 'tiers' },
  'inline-capture': { page: 'websites', to: 'capture' },
  analytics: { page: 'websites', to: 'capture' },
  'word-highlight-contrast': { page: 'home', to: 'owner' },
  'sticky-cta-focusable': { page: 'home', to: 'final' },
  'mobile-preview-frame': { page: 'home', to: 'preview-steps' },
  'es-broken-links': { page: 'home' },
  'no-calls-copy': { page: 'home', to: 'hero' },
}

function DemoView({ demo }: { demo: Demo }) {
  if (demo === 'hero') return <HeroFixed />
  if (demo === 'proof') return <SocialProofDemo />
  if (demo === 'pricing') return <PricingDemo />
  return <ContactDemo />
}

export function FixCard({ fix }: { fix: Fix }) {
  const tabs: TabItem[] = []

  if (fix.before) {
    tabs.push({
      key: 'before',
      label: 'Before',
      content: <CodeBlock code={fix.before} lang="html" title="Current code" />,
    })
  }

  if (fix.after) {
    tabs.push({
      key: 'after',
      label: 'After',
      content: <CodeBlock code={fix.after} lang="html" title="Corrected code" />,
    })
  }

  if (fix.snippet) {
    tabs.push({
      key: 'snippet',
      label: 'Paste-ready',
      content: (
        <CodeBlock
          code={fix.snippet.code}
          lang={fix.snippet.lang}
          title={fix.snippet.title}
          label="Copy snippet"
        />
      ),
    })
  }

  return (
    <article className="fix" id={fix.id} tabIndex={-1}>
      <header className="fix__head">
        <div className="fix__tags">
          <SeverityBadge severity={fix.severity} />
          <AreaBadge area={fix.area} />
          <PageBadge page={fix.page} />
          <span className="fix__id">#{fix.id}</span>
        </div>
        <h3>{fix.title}</h3>
        {previewLinks[fix.id] && (
          <p className="mt-14">
            <a
              className="link"
              href={`#/preview?page=${previewLinks[fix.id].page}${
                previewLinks[fix.id].to ? `&to=${previewLinks[fix.id].to}` : ''
              }`}
            >
              See it applied in the corrected site →
            </a>
          </p>
        )}
      </header>

      <div className="fix__body">
        <div className="note note--evidence">
          <div className="note__label">Evidence</div>
          <p>{fix.evidence}</p>
        </div>

        <div className="note note--why">
          <div className="note__label">Why it matters</div>
          <p>{fix.why}</p>
        </div>

        {fix.demo && <DemoView demo={fix.demo} />}

        {tabs.length === 1 ? (
          tabs[0].content
        ) : tabs.length > 1 ? (
          <Tabs items={tabs} />
        ) : null}

        <div className="fix__meta">
          <span>
            Owner <b>{fix.owner}</b>
          </span>
          <span>
            Effort <b>{fix.effort}</b>
          </span>
          <span>
            Risk <b>{fix.risk}</b>
          </span>
        </div>

        <div className="note note--verify">
          <div className="note__label">How to verify</div>
          <p>{fix.verify}</p>
        </div>
      </div>
    </article>
  )
}
