import type { Area, Severity } from '../data/fixes'

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <span className={`badge badge--${severity.toLowerCase()}`}>{severity}</span>
}

export function AreaBadge({ area }: { area: Area }) {
  return <span className="badge badge--area">{area}</span>
}

export function PageBadge({ page }: { page: string }) {
  return <span className="badge badge--area">{page}</span>
}

export function Placeholder({ children = 'Placeholder' }: { children?: string }) {
  return <span className="ph">{children}</span>
}
