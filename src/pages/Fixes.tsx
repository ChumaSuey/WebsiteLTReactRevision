import { useEffect, useMemo, useState } from 'react'
import { fixes, type Area, type PageName, type Severity } from '../data/fixes'
import { FixCard } from '../components/FixCard'

const severities: Severity[] = ['P0', 'P1', 'P2', 'P3']
const areas: Area[] = ['Conversion', 'UX', 'Accessibility', 'SEO', 'Performance', 'Code health']
const pages: PageName[] = ['Home', 'Websites', 'Work', 'Sitewide']

function FilterRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T | 'All'
  onChange: (next: T | 'All') => void
}) {
  return (
    <div className="filters">
      <span className="filters__label">{label}</span>
      <button
        type="button"
        className="chip"
        aria-pressed={value === 'All'}
        onClick={() => onChange('All')}
      >
        All
      </button>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="chip"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export function Fixes({ focus }: { focus: string | null }) {
  const [severity, setSeverity] = useState<Severity | 'All'>('All')
  const [area, setArea] = useState<Area | 'All'>('All')
  const [page, setPage] = useState<PageName | 'All'>('All')

  useEffect(() => {
    if (!focus) return
    setSeverity('All')
    setArea('All')
    setPage('All')
    const timer = window.setTimeout(() => {
      const el = document.getElementById(focus)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        el.focus({ preventScroll: true })
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [focus])

  const visible = useMemo(
    () =>
      fixes.filter(
        (fix) =>
          (severity === 'All' || fix.severity === severity) &&
          (area === 'All' || fix.area === area) &&
          (page === 'All' || fix.page === page),
      ),
    [severity, area, page],
  )

  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec__head">
          <span className="eyebrow">Fix catalog</span>
          <h2>{fixes.length} changes, sorted by what it costs to skip them.</h2>
          <p>
            Filter by priority, discipline or page. Every card ends with a verification step —
            if it cannot be verified, it is not done.
          </p>
        </div>

        <FilterRow label="Priority" options={severities} value={severity} onChange={setSeverity} />
        <FilterRow label="Area" options={areas} value={area} onChange={setArea} />
        <FilterRow label="Page" options={pages} value={page} onChange={setPage} />

        <p className="muted" style={{ fontSize: 13, marginBottom: 22 }}>
          Showing <b>{visible.length}</b> of {fixes.length} fixes.
        </p>

        {visible.length === 0 ? (
          <div className="callout callout--warn">
            Nothing matches that combination. Reset one of the filters.
          </div>
        ) : (
          visible.map((fix) => <FixCard key={fix.id} fix={fix} />)
        )}
      </div>
    </section>
  )
}
