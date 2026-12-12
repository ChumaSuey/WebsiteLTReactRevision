import { useEffect, useState } from 'react'

export const routes = ['overview', 'fixes', 'pages', 'snippets', 'qa'] as const
export type Route = (typeof routes)[number]

type RouteState = { route: Route; focus: string | null }

function parse(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [path, query] = raw.split('?')
  const route = (routes as readonly string[]).includes(path) ? (path as Route) : 'overview'
  const focus = query ? new URLSearchParams(query).get('focus') : null
  return { route, focus }
}

export function useHashRoute(): RouteState & { go: (route: Route, focus?: string) => void } {
  const [state, setState] = useState<RouteState>(parse)

  useEffect(() => {
    const onChange = () => {
      const next = parse()
      setState(next)
      if (!next.focus) window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const go = (route: Route, focus?: string) => {
    const next = focus ? `#/${route}?focus=${focus}` : `#/${route}`
    if (window.location.hash === next) {
      if (!focus) window.scrollTo({ top: 0 })
      return
    }
    window.location.hash = next
  }

  return { ...state, go }
}
