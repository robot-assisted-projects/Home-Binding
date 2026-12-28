import { useRef, useState } from 'react'
import { ArrowRight, Check, Plus, X } from 'lucide-react'
import { buyingGuides } from '../data/buying'
import { comparisonLimit, comparisonSections } from '../domain/comparison.ts'
import type { Technique } from '../domain/technique.ts'
import { BookArt } from '../ui/BookArt'
import './Compare.css'

type CompareProps = {
  catalog: readonly Technique[]
  selected: Technique[]
  onChange: (ids: string[]) => void
}

export function Compare({ catalog, selected, onChange }: CompareProps) {
  const [adding, setAdding] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const ids = selected.map((t) => t.id)
  const picking = selected.length < 2 || adding

  function showPicker(open: boolean) {
    setAdding(open)
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }

  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id]
    if (next.length > comparisonLimit) return
    onChange(next)
    if (adding || picking !== next.length < 2) showPicker(false)
  }

  return (
    <div className="container page">
      <div className="compare-intro">
        <div>
          <h1 className="page-heading" tabIndex={-1} ref={heading}>
            Compare techniques
          </h1>
          <p className="lede" aria-live="polite">
            {adding
              ? 'Pick a third technique to add to your comparison.'
              : !picking
                ? 'Estimated costs in US dollars. Reusable tools and supplies for one book are listed separately.'
                : selected.length
                  ? 'One selected. Pick another to see them side by side.'
                  : 'Choose two or three techniques to compare their tools, costs and tradeoffs.'}
          </p>
        </div>
        <div className="compare-actions">
          {adding ? (
            <button className="button secondary" onClick={() => showPicker(false)}>
              Cancel
            </button>
          ) : (
            <>
              {selected.length > 0 && (
                <button
                  className="compare-clear"
                  onClick={() => {
                    onChange([])
                    showPicker(false)
                  }}
                >
                  Clear all
                </button>
              )}
              {!picking && selected.length < comparisonLimit && (
                <button className="button secondary" onClick={() => showPicker(true)}>
                  <Plus size={18} /> Add technique
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {picking ? (
        <div className="compare-picker">
          {catalog.map((t) => {
            const chosen = ids.includes(t.id)
            if (adding && chosen) return null
            return (
              <button key={t.id} aria-pressed={chosen} onClick={() => toggle(t.id)}>
                <span className="compare-art">
                  <BookArt id={t.id} />
                </span>
                <span>
                  {t.name}
                  <small>
                    {t.family} · {t.difficulty}
                  </small>
                </span>
                {chosen ? <Check size={20} /> : <Plus size={20} />}
              </button>
            )
          })}
        </div>
      ) : (
        <ComparisonTable selected={selected} remove={toggle} />
      )}
    </div>
  )
}

function ComparisonTable({ selected, remove }: { selected: Technique[]; remove: (id: string) => void }) {
  return (
    <table className="compare-table" aria-label="Binding technique comparison">
      <thead>
        <tr>
          <th scope="col">Technique</th>
          {selected.map((t) => (
            <th key={t.id} scope="col">
              <button className="icon-button" aria-label={`Remove ${t.name}`} onClick={() => remove(t.id)}>
                <X size={18} />
              </button>
              <a href={`#/technique/${t.id}`}>
                <span className="compare-art">
                  <BookArt id={t.id} />
                </span>
                {t.name}
                <span className="compare-link">
                  View guide <ArrowRight size={15} />
                </span>
              </a>
            </th>
          ))}
        </tr>
      </thead>
      {comparisonSections.map((section) => (
        <tbody key={section.title}>
          <tr>
            <th scope="rowgroup" colSpan={selected.length + 1}>
              {section.title}
            </th>
          </tr>
          {section.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {selected.map((t) => {
                const value = row.value(t)
                return (
                  <td key={t.id}>
                    {Array.isArray(value) ? (
                      <ul>
                        {value.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      value
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      ))}
      {selected.some((t) => buyingGuides[t.id]) && (
        <tbody>
          <tr>
            <th scope="row">Equipment buying guides</th>
            {selected.map((t) => (
              <td key={t.id}>
                {buyingGuides[t.id] ? (
                  <a href={'#/equipment/' + t.id} aria-label={'Models and prices for ' + t.name}>
                    Models and prices
                  </a>
                ) : (
                  '—'
                )}
              </td>
            ))}
          </tr>
        </tbody>
      )}
    </table>
  )
}
