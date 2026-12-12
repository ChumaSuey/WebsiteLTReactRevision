import { useEffect, useState } from 'react'

export const routes = ['overview', 'fixes', 'pages', 'snippets', 'qa', 'preview'] as const
export type Route = (typeof routes)[number]

export type RouteState = {
  route: Route
  focus: string | null
  page: string | null
  to: string | null
}

function parse(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [path, query] = raw.split('?')
  const route = (routes as readonly string[]).includes(path) ? (path as Route) : 'overview'
  const params = new URLSearchParams(query ?? '')
  return {
    route,
    focus: params.get('focus'),
    page: params.get('page'),
    to: params.get('to'),
  }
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
