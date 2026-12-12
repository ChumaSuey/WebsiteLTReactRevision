import { Canvas } from './Canvas'
import { Placeholder } from '../Badges'

const tiers = [
  {
    name: 'Basic',
    price: '$1,900',
    note: 'One page that looks like the work you do',
    featured: false,
    items: ['5-section landing page', 'Mobile-first build', 'Contact form + call button', 'Google-ready basics'],
  },
  {
    name: 'Growth',
    price: '$2,900',
    note: 'Most popular for 1–10 person crews',
    featured: true,
    items: ['5-page custom website', 'Booking + SMS follow-up', 'CRM pipeline + review requests', 'Monthly report'],
  },
  {
    name: 'Scale',
    price: '$4,900',
    note: 'For teams running paid ads',
    featured: false,
    items: ['Everything in Growth', 'Landing pages per service', 'Email marketing setup', 'Quarterly optimization'],
  },
]

export function PricingDemo() {
  return (
    <Canvas label="After — price anchor on every tier">
      <div className="demo">
        <div className="demo-tiers">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`demo-tier${tier.featured ? ' demo-tier--featured' : ''}`}
            >
              <p className="demo-tier__name">{tier.name}</p>
              <p className="demo-tier__price">
                <span>from</span>
                {tier.price}
              </p>
              <p className="demo-tier__note">{tier.note}</p>
              <ul>
                {tier.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="demo-btn demo-btn--primary" href="#/fixes">
                Get a free preview
              </a>
            </article>
          ))}
        </div>
        <p className="muted mt-14" style={{ fontSize: 12 }}>
          <Placeholder>Example numbers</Placeholder> Keep the shape, replace the values with
          Sergio&apos;s real pricing.
        </p>
      </div>
    </Canvas>
  )
}
