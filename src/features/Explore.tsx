import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Columns2,
  Grid2X2,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { spineComparison } from '../domain/comparison'
import { matches, type Filters } from '../domain/discovery'
import {
  difficulties,
  equipmentTypes,
  spaces,
  paperFormats,
  openings,
  type Family,
  type Technique,
} from '../domain/technique'
import { Anatomy } from '../ui/Anatomy'
import { BookArt, tint } from '../ui/BookArt'
import { CompareButton, Dialog, FamilyIcon, SaveButton, Stats, type Actions } from '../ui/Controls'
import './Explore.css'

export function Introduction({ count }: { count: number }) {
  return (
    <section className="intro">
      <div className="container">
        <div className="intro-copy">
          <h1>
            Bookbinding <span>at home</span>
          </h1>
          <p>
            Explore {count} ways to bind books and notebooks, from folding a single sheet to using desktop
            binding machines.
          </p>
          <div className="intro-actions">
            <a className="button" href="#/guide">
              <BookOpen size={20} />
              Beginner’s guide
              <ArrowRight size={18} />
            </a>
            <a className="button secondary" href={spineComparison}>
              <Columns2 size={18} /> Wire, comb or coil?
            </a>
          </div>
        </div>
        <Anatomy />
      </div>
    </section>
  )
}

const facets = [
  { key: 'difficulty', label: 'Skill level', options: difficulties },
  { key: 'equipment', label: 'Starter equipment', options: equipmentTypes },
  { key: 'paper', label: 'Paper format', options: paperFormats },
  { key: 'opening', label: 'How it opens', options: openings },
  { key: 'space', label: 'Work surface', options: spaces },
  { key: 'budget', label: 'Starter tools', options: [5, 10, 15, 20, 50, 100, 250, 500, 1000, 1500, 2500] },
  { key: 'minutes', label: 'Hands-on time', options: [15, 30, 60, 120] },
] as const

function filterLabel(key: string, value: number | string) {
  if (key === 'budget') return 'Up to $' + value.toLocaleString('en-US')
  if (key === 'minutes') return 'Up to ' + value + ' min'
  return value
}

type ExploreProps = {
  techniques: readonly Technique[]
  actions: Actions
  filters: Filters
  setFilters: (filters: Filters) => void
}

function FilterDialog({
  techniques,
  filters,
  onClose,
  setFilters,
}: Omit<ExploreProps, 'actions'> & { onClose: () => void }) {
  const [draft, setDraft] = useState(filters)
  const count = techniques.filter((t) => matches(t, draft)).length
  return (
    <Dialog title="Filter techniques" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setFilters(draft)
          onClose()
        }}
      >
        <div className="filter-fields">
          {facets.map(({ key, label, options }) => (
            <label key={key}>
              {label}
              <select
                value={draft[key] ?? ''}
                onChange={(event) => {
                  const value = options.find((o) => String(o) === event.target.value)
                  setDraft({ ...draft, [key]: value })
                }}
              >
                <option value="">Any</option>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {filterLabel(key, option)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p className="muted">
          Budget and time limits use the high end of each estimate. Drying time and supplies are separate.
        </p>
        <div className="between">
          <button
            type="button"
            className="text-button"
            onClick={() => setDraft({ family: filters.family, query: filters.query })}
          >
            Reset filters
          </button>
          <button className="button" type="submit">
            Show {count} {count === 1 ? 'technique' : 'techniques'}
          </button>
        </div>
      </form>
    </Dialog>
  )
}

export function Explore({ techniques, filters, setFilters, actions }: ExploreProps) {
  const [list, setList] = useState(false)
  const [open, setOpen] = useState(false)
  const active = facets.filter(({ key }) => filters[key] !== undefined)
  const results = techniques.filter((technique) => matches(technique, filters))
  const choose = (family?: Family) => setFilters({ ...filters, family })
  const families = Array.from(new Set(techniques.map((t) => t.family)))
  return (
    <section className="container collection" aria-label="Binding techniques">
      <div className="toolbar">
        <div className="families" role="group" aria-label="Binding family">
          <button aria-label="All techniques" aria-pressed={!filters.family} onClick={() => choose()}>
            All<span className="all-label"> techniques</span>
          </button>
          {families.map((family) => (
            <button key={family} aria-pressed={filters.family === family} onClick={() => choose(family)}>
              <FamilyIcon family={family} />
              {family}
            </button>
          ))}
        </div>
        <div className="find">
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              value={filters.query ?? ''}
              aria-label="Search techniques"
              placeholder="Search techniques"
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            />
          </label>
          <button className="button secondary filters" onClick={() => setOpen(true)}>
            <SlidersHorizontal size={17} />
            Filters{active.length ? ' (' + active.length + ')' : ''}
          </button>
          <div className="view-toggle" role="group" aria-label="View">
            <button
              className="icon-button"
              aria-label="Grid view"
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <Grid2X2 size={18} />
            </button>
            <button
              className="icon-button"
              aria-label="List view"
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>
      {open && (
        <FilterDialog
          techniques={techniques}
          filters={filters}
          setFilters={setFilters}
          onClose={() => setOpen(false)}
        />
      )}
      <span className="sr-only" aria-live="polite">
        {results.length} matching techniques
      </span>
      {(active.length > 0 || filters.query) && (
        <div className="filter-tags">
          {results.length} {results.length === 1 ? 'technique' : 'techniques'}
          {active.map(({ key }) => (
            <button key={key} onClick={() => setFilters({ ...filters, [key]: undefined })}>
              {filterLabel(key, filters[key]!)} <X size={15} />
            </button>
          ))}
          <button className="text-button" onClick={() => setFilters({})}>
            Clear all
          </button>
        </div>
      )}
      {results.length > 0 ? (
        <Cards techniques={results} list={list} actions={actions} />
      ) : (
        <div className="empty">
          <Search />
          <h2>No matching techniques</h2>
          <p>Try a different family or a wider time or budget range.</p>
          <button className="button secondary" onClick={() => setFilters({})}>
            Clear search and filters
          </button>
        </div>
      )}
      <p className="legend">
        Times show hands-on work. Costs are estimated starter tool prices in USD, excluding supplies.{' '}
        <a href="#/tools">What’s included?</a>
      </p>
    </section>
  )
}

export function Cards({
  techniques,
  actions,
  list = false,
}: Pick<ExploreProps, 'techniques' | 'actions'> & { list?: boolean }) {
  return (
    <div className={'cards' + (list ? ' list-view' : '')}>
      {techniques.map((technique) => (
        <article className="technique-card" key={technique.id}>
          <div className="card-art" style={{ backgroundColor: tint(technique.id) }}>
            <BookArt id={technique.id} />
          </div>
          <SaveButton technique={technique} actions={actions} />
          <div className="card-info">
            <div className="family-label">
              <FamilyIcon family={technique.family} />
              {technique.family}
            </div>
            <h2>
              <a href={'#/technique/' + technique.id}>{technique.name}</a>
            </h2>
            <Stats technique={technique} />
            <p>{technique.summary}</p>
            <div className="starter-equipment">
              Starter equipment <strong>{technique.equipment}</strong>
            </div>
            <div className="between card-actions">
              <CompareButton technique={technique} actions={actions} />
              <span className="text-button">
                View guide <ArrowRight size={17} />
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export function Saved({ techniques, actions }: Pick<ExploreProps, 'techniques' | 'actions'>) {
  return (
    <div className="container page">
      <h1 className="page-heading">Saved techniques</h1>
      <p className="lede">Keep your favorites handy on this device.</p>
      {techniques.length ? (
        <Cards techniques={techniques} actions={actions} />
      ) : (
        <div className="empty">
          <Bookmark />
          <h2>Your collection is empty</h2>
          <p>Select the bookmark on any technique to save it here.</p>
          <a href="#/" className="button">
            Browse techniques <ArrowRight size={18} />
          </a>
        </div>
      )}
    </div>
  )
}
