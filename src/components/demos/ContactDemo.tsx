import { Canvas } from './Canvas'

export function ContactDemo() {
  return (
    <Canvas label="After — inline capture + one-tap call">
      <div className="demo demo-contact">
        <form
          className="demo-form"
          onSubmit={(event) => event.preventDefault()}
          aria-label="Preview capture form (demo only)"
        >
          <label>
            Name
            <input name="name" autoComplete="name" placeholder="Maria Gonzalez" />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(317) 555-0142" />
          </label>
          <label>
            Trade
            <select name="trade" defaultValue="">
              <option value="" disabled>
                Select one
              </option>
              <option>Roofing</option>
              <option>Cleaning</option>
              <option>Remodeling</option>
              <option>Flooring</option>
              <option>Fencing</option>
              <option>Concrete</option>
              <option>Beauty salon</option>
            </select>
          </label>
          <button className="demo-btn demo-btn--primary" type="submit">
            Send my details
          </button>
          <p className="demo-form__fine">
            Demo only — in production this posts to a GHL inbound webhook.
          </p>
        </form>

        <div className="demo-direct">
          <a className="demo-direct__item" href="#/fixes">
            <span className="demo-direct__ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" />
              </svg>
            </span>
            <span>
              <b>Call (317) 555-0142</b>
              <small>Opens the dialer in one tap</small>
            </span>
          </a>

          <a className="demo-direct__item" href="#/fixes">
            <span className="demo-direct__ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.9 9.9 0 0 1-4-.8L3 21l1.9-4.9A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z" />
              </svg>
            </span>
            <span>
              <b>Text us instead</b>
              <small>sms: link — the preferred channel for trades</small>
            </span>
          </a>

          <p className="muted" style={{ fontSize: 12.5 }}>
            Neither link exists anywhere on the current site: 0 <code className="inline-code">tel:</code>{' '}
            and 0 <code className="inline-code">sms:</code> links in the markup.
          </p>
        </div>
      </div>
    </Canvas>
  )
}
