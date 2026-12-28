import { useEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { EquipmentPage } from './features/BuyingGuide'
import { buyingGuides } from './data/buying'
import { catalog } from './data/catalog'
import { comparisonLimit } from './domain/comparison'
import { selectByIds, type Filters } from './domain/discovery'
import { Compare } from './features/Compare'
import { Explore, Introduction, Saved } from './features/Explore'
import { TechniquePage } from './features/TechniquePage'
import { Guide, Tools } from './features/Learn'
import { Dialog } from './ui/Controls'
import { Header } from './ui/Header'
import { useStoredList, toggle } from './ui/useStoredList'

const techniqueIds = catalog.map((t) => t.id)
const path = () => window.location.hash.slice(1) || '/'

function useLocation() {
  const [route, setRoute] = useState(path)
  useEffect(() => {
    const handleChange = () => setRoute(path())
    window.addEventListener('hashchange', handleChange)
    return () => window.removeEventListener('hashchange', handleChange)
  }, [])
  return route
}

export function App() {
  const location = useLocation()
  const preset = location.startsWith('/compare/') ? location.slice('/compare/'.length).split(',') : null
  const route = preset ? '/compare' : location
  const [saved, setSaved] = useStoredList('home-binding.saved', techniqueIds)
  const [comparing, setComparing] = useStoredList('home-binding.comparing', techniqueIds, comparisonLimit)
  // Keep the catalog context on reload without applying it to a shared link in another tab.
  const [filters, setFilters] = useState<Filters>(() => window.history.state?.catalogFilters ?? {})
  useEffect(() => {
    try {
      window.history.replaceState({ ...window.history.state, catalogFilters: filters }, '')
    } catch {
      // Some embedded and offline viewers restrict changes to history.
    }
  }, [location, filters])
  const [limit, setLimit] = useState(false)
  const actions = {
    saved,
    comparing,
    save: (id: string) => setSaved(toggle(saved, id)),
    compare: (id: string) => {
      const next = toggle(comparing, id)
      if (next.length > comparisonLimit) setLimit(true)
      else setComparing(next)
    },
  }
  const technique = catalog.find((t) => route === '/technique/' + t.id)
  // Viewing a shared comparison leaves any personal selections intact until the visitor edits it.
  const selected = selectByIds(catalog, preset ?? comparing).slice(0, comparisonLimit)
  function updateComparison(ids: string[]) {
    setComparing(ids)
    if (preset) window.location.replace('#/compare')
  }

  useEffect(() => {
    const title = document.querySelector('main h1')?.textContent
    document.title = title + (location.startsWith('/equipment/') ? ' equipment' : '') + ' · Home Binding'
    setLimit(false)
    document.querySelector('main')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [location])

  function page() {
    if (route.startsWith('/equipment/')) {
      const project = catalog.find((t) => route === '/equipment/' + t.id)
      const guide = project && buyingGuides[project.id]
      if (project && guide) return <EquipmentPage key={project.id} technique={project} guide={guide} />
    }
    switch (route) {
      case '/':
        return (
          <>
            <Introduction count={catalog.length} />
            <Explore techniques={catalog} actions={actions} filters={filters} setFilters={setFilters} />
          </>
        )
      case '/guide':
        return <Guide catalog={catalog} onFamily={(family) => setFilters({ family })} />
      case '/tools':
        return <Tools catalog={catalog} />
      case '/saved':
        return <Saved actions={actions} techniques={selectByIds(catalog, saved)} />
      case '/compare':
        return <Compare catalog={catalog} selected={selected} onChange={updateComparison} />
      default:
        return technique ? (
          <TechniquePage key={technique.id} technique={technique} actions={actions} />
        ) : (
          <div className="empty">
            <h1>Guide not found</h1>
            <a className="button" href="#/">
              Browse techniques
            </a>
          </div>
        )
    }
  }
  const tray = comparing.length > 0 && (route === '/' || route === '/saved' || technique)

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header route={route} saved={saved.length} comparing={selected.length} />
      <main tabIndex={-1} id="main">
        {page()}
      </main>
      <footer className={tray ? 'has-tray' : ''}>
        <div className="container between">
          <a className="brand" href="#/">
            <img src="./book.svg" alt="" />
            Home Binding
          </a>
          <a href="#/guide">Beginner’s guide</a>
          <a href="#/tools">Tools &amp; materials</a>
        </div>
      </footer>
      {tray && (
        <aside aria-label="Selected techniques" className="tray">
          <div className="container">
            <strong aria-live="polite">
              {comparing.length} of {comparisonLimit} selected
            </strong>
            {selected.map((t) => (
              <button key={t.id} aria-label={'Remove ' + t.name} onClick={() => actions.compare(t.id)}>
                {t.name}
                <X size={15} />
              </button>
            ))}
            <button className="clear" onClick={() => setComparing([])}>
              Clear
            </button>
            <a className="button" href="#/compare">
              Compare <ArrowRight size={17} />
            </a>
          </div>
        </aside>
      )}
      {limit && (
        <Dialog title="Three techniques selected" onClose={() => setLimit(false)}>
          <p>Remove a technique from your comparison to make room for another.</p>
          <a className="button" href="#/compare">
            Review comparison <ArrowRight size={17} />
          </a>
        </Dialog>
      )}
    </>
  )
}
