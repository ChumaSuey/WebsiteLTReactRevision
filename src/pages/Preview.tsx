import { useEffect, useState } from 'react'

type PageKey = 'home' | 'websites' | 'work'

const pageMeta: Record<PageKey, { label: string; file: string; shot: string }> = {
  home: { label: 'Home', file: 'index.html', shot: 'home-en-1440.jpg' },
  websites: { label: 'Websites', file: 'websites.html', shot: 'websites-en-1440.jpg' },
  work: { label: 'Work', file: 'work.html', shot: 'work-en-1440.jpg' },
}

function asPage(value: string | null): PageKey {
  return value === 'websites' || value === 'work' ? value : 'home'
}

export function Preview({ page, to }: { page: string | null; to: string | null }) {
  const [mode, setMode] = useState<'before' | 'after'>('after')
  const [current, setCurrent] = useState<PageKey>(asPage(page))

  useEffect(() => {
    setCurrent(asPage(page))
  }, [page])

  const meta = pageMeta[current]
  const base = import.meta.env.BASE_URL

  if (mode === 'before') {
    return (
      <>
        <PreviewBar
          mode={mode}
          setMode={setMode}
          current={current}
          setCurrent={setCurrent}
          standalone={null}
        />
        <div className="preview__stage">
          <div className="preview__shot">
            <img
              src={`${base}before/${meta.shot}`}
              alt={`Captured live ${meta.label} page at 1440 pixels wide, before corrections`}
              loading="lazy"
            />
            <span className="preview__tag">Before · live capture at 1440px</span>
          </div>
        </div>
      </>
    )
  }

  const src = `${base}after/${meta.file}?anno=off${to ? `#${to}` : ''}`

  return (
    <>
      <PreviewBar
        mode={mode}
        setMode={setMode}
        current={current}
        setCurrent={setCurrent}
        standalone={`${base}after/${meta.file}`}
      />
      <div className="preview__stage">
        <iframe
          key={src}
          src={src}
          title={`Corrected ${meta.label} page`}
          loading="eager"
        />
      </div>
      <p className="preview__hint">
        Annotations are off here so you judge the page itself. The Annotations button in the page
        corner turns the numbered markers back on.
      </p>
    </>
  )
}

function PreviewBar({
  mode,
  setMode,
  current,
  setCurrent,
  standalone,
}: {
  mode: 'before' | 'after'
  setMode: (next: 'before' | 'after') => void
  current: PageKey
  setCurrent: (next: PageKey) => void
  standalone: string | null
}) {
  return (
    <div className="preview__bar">
      <div className="preview__seg" role="group" aria-label="View mode">
        <button type="button" aria-pressed={mode === 'before'} onClick={() => setMode('before')}>
          Before
        </button>
        <button type="button" aria-pressed={mode === 'after'} onClick={() => setMode('after')}>
          After
        </button>
      </div>

      <div className="preview__pages" role="group" aria-label="Page">
        {(['home', 'websites', 'work'] as PageKey[]).map((key) => (
          <button
            key={key}
            type="button"
            className="preview__page"
            aria-pressed={current === key}
            onClick={() => setCurrent(key)}
          >
            {pageMeta[key].label}
          </button>
        ))}
      </div>

      {standalone && (
        <a className="preview__open" href={standalone} target="_blank" rel="noreferrer">
          Open standalone ↗
        </a>
      )}
    </div>
  )
}
