import { useState, type ReactNode } from 'react'

export type TabItem = {
  key: string
  label: string
  content: ReactNode
}

export function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(items[0]?.key)
  const current = items.find((item) => item.key === active) ?? items[0]

  if (!current) return null

  return (
    <div className="tabs">
      <div className="tabs__bar" role="tablist" aria-label="Code view">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            className="tab"
            aria-selected={item.key === current.key}
            onClick={() => setActive(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="tabs__body" role="tabpanel">
        {current.content}
      </div>
    </div>
  )
}
