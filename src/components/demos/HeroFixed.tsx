import { Canvas, CheckIcon } from './Canvas'

export function HeroFixed() {
  return (
    <Canvas label="After — one h1, corrected trust line">
      <div className="demo">
        <div className="demo-hero">
          <h1>
            <span className="demo-hero__kicker">
              Web design &amp; AI automation for local businesses in&nbsp;Indianapolis
            </span>
            <span className="d-display demo-hero__hook">
              See your new website <span>before you pay a dollar.</span>
            </span>
          </h1>
          <p className="demo-hero__sub">
            Most local businesses lose customers to slow replies and zero follow up. We build
            websites that book clients for you. Get a free preview in 48 hours.
          </p>
          <div className="demo-btns">
            <a className="demo-btn demo-btn--primary" href="#/fixes">
              Get My Free Preview
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="demo-btn demo-btn--ghost" href="#/fixes">
              Book a Free Call
            </a>
          </div>
          <ul className="demo-trust">
            <li>
              <CheckIcon />
              No pressure
            </li>
            <li>
              <CheckIcon />
              No contracts
            </li>
            <li>
              <CheckIcon />
              No credit card
            </li>
          </ul>
        </div>
      </div>
    </Canvas>
  )
}
