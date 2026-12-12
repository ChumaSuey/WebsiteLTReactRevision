import { useState } from 'react'

type Props = {
  file: string
  alt: string
  caption?: string
  href?: string
}

export function BeforeShot({ file, alt, caption, href }: Props) {
  const [failed, setFailed] = useState(false)
  const src = `${import.meta.env.BASE_URL}before/${file}`

  return (
    <figure style={{ margin: 0, display: 'grid', gap: 8 }}>
      <div className="shot shot--fold">
        {failed ? (
          <div className="shot__fallback">
            <span>
              Screenshot missing.
              <br />
              Run <code className="inline-code">npm run shoot</code> to capture the live site.
            </span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {(caption || href) && (
        <figcaption className="muted" style={{ fontSize: 12.5 }}>
          {caption}
          {href && (
            <>
              {' '}
              <a href={href} style={{ color: 'var(--blue)', fontWeight: 600 }} target="_blank" rel="noreferrer">
                Open live page ↗
              </a>
            </>
          )}
        </figcaption>
      )}
    </figure>
  )
}
