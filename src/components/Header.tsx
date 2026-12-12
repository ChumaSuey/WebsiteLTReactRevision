import type { Route } from '../lib/useHashRoute'
import { routes } from '../lib/useHashRoute'

const labels: Record<Route, string> = {
  overview: 'Overview',
  fixes: 'Fixes',
  pages: 'Audit',
  snippets: 'Snippets',
  qa: 'QA',
  preview: 'Preview',
}

export function Header({ route }: { route: Route }) {
  return (
    <header className="site-head">
      <div className="wrap site-head__in">
        <a className="brand" href="#/overview" aria-label="Lezama Team correction proposal, home">
          <span className="brand__mark" aria-hidden="true">
            LT
          </span>
          <span className="brand__txt">
            <b>Correction proposal</b>
            <span>lezamateam.com</span>
          </span>
        </a>

        <nav className="nav" aria-label="Proposal sections">
          {routes.map((item) => (
            <a
              key={item}
              href={`#/${item}`}
              aria-current={item === route ? 'page' : undefined}
            >
              {labels[item]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
