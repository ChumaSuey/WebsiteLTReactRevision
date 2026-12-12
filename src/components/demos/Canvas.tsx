import type { ReactNode } from 'react'

export function Canvas({ children, label = 'After — live component' }: { children: ReactNode; label?: string }) {
  return (
    <div className="canvas">
      <div className="canvas__bar">
        <span className="dot dot--live" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="canvas__body">{children}</div>
    </div>
  )
}

export function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}
