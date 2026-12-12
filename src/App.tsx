import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Overview } from './pages/Overview'
import { Fixes } from './pages/Fixes'
import { Pages } from './pages/Pages'
import { Snippets } from './pages/Snippets'
import { QA } from './pages/QA'
import { Preview } from './pages/Preview'
import { useHashRoute } from './lib/useHashRoute'

export default function App() {
  const { route, focus, page, to, go } = useHashRoute()

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main">
        {route === 'overview' && <Overview go={go} />}
        {route === 'fixes' && <Fixes focus={focus} />}
        {route === 'pages' && <Pages />}
        {route === 'snippets' && <Snippets />}
        {route === 'qa' && <QA />}
        {route === 'preview' && <Preview page={page} to={to} />}
      </main>
      {route !== 'preview' && <Footer />}
    </>
  )
}
