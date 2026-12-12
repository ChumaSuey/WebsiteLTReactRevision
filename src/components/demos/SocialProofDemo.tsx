import { Canvas } from './Canvas'
import { Placeholder } from '../Badges'

export function SocialProofDemo() {
  return (
    <Canvas label="After — proof module (content placeholder)">
      <div className="demo demo-proof">
        <div className="demo-proof__rating">
          <strong>4.9</strong>
          <span className="stars" aria-hidden="true">
            ★★★★★
          </span>
          <span>from 27 Google reviews</span>
          <Placeholder>Sample numbers</Placeholder>
        </div>

        <div className="demo-quotes">
          <figure className="demo-quote">
            <blockquote>
              “He rebuilt our site in two weeks and we started getting calls the same month.”
            </blockquote>
            <figcaption>
              <span className="demo-avatar" aria-hidden="true">
                MG
              </span>
              <span>
                <b>María G.</b>
                <small>Cleaning · Noblesville</small>
              </span>
            </figcaption>
          </figure>

          <figure className="demo-quote">
            <blockquote>
              “First contractor site I have had that actually books jobs instead of just sitting
              there.”
            </blockquote>
            <figcaption>
              <span className="demo-avatar" aria-hidden="true">
                DR
              </span>
              <span>
                <b>Dan R.</b>
                <small>Roofing · Carmel</small>
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="demo-owner">
          <span className="demo-owner__photo" aria-hidden="true">
            SL
          </span>
          <span>
            <b>Sergio Lezama — founder, and the only person on your project</b>
            <span>Replace initials with a real photo. This is the section that earns the promise.</span>
          </span>
        </div>
      </div>
    </Canvas>
  )
}
