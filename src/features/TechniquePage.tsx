import { buyingGuides } from '../data/buying'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Lightbulb, MinusCircle, Printer } from 'lucide-react'
import { useStoredList, toggle } from '../ui/useStoredList'
import { price } from '../domain/format'
import type { Technique } from '../domain/technique'
import { BookArt, tint } from '../ui/BookArt'
import { CompareButton, SaveButton, Stats, type Actions } from '../ui/Controls'
import './Reading.css'

function Instructions({ technique }: { technique: Technique }) {
  const [done, setDone] = useStoredList(
    'home-binding.steps.' + technique.id,
    technique.steps.map((step) => step.title),
  )
  return (
    <section className="instructions">
      <h2>How to make it</h2>
      <p className="step-hint">Select each step as you finish it.</p>
      <div className="between progress">
        <span aria-live="polite">
          {done.length === technique.steps.length
            ? 'All steps complete'
            : done.length + ' of ' + technique.steps.length + ' steps complete'}
        </span>
        {done.length > 0 && (
          <button className="text-button" onClick={() => setDone([])}>
            Reset steps
          </button>
        )}
      </div>
      <ol>
        {technique.steps.map((step, i) => {
          const checked = done.includes(step.title)
          return (
            <li key={step.title}>
              <button aria-pressed={checked} onClick={() => setDone(toggle(done, step.title))}>
                <span>{checked ? <Check size={21} /> : i + 1}</span>
                {step.title}
              </button>
              <p>{step.text}</p>
            </li>
          )
        })}
      </ol>
      <aside className="tip">
        <Lightbulb />
        {technique.tip}
      </aside>
    </section>
  )
}

function Equipment({ technique: t }: { technique: Technique }) {
  return (
    <section>
      <h2>Choose your tools</h2>
      <p>
        Both setups make the same book. Prices estimate the total cost of reusable tools in US dollars, assuming
        you already own common household items.
      </p>
      {buyingGuides[t.id] && (
        <a className="text-button" href={'#/equipment/' + t.id}>
          Compare equipment models and prices <ArrowRight size={17} />
        </a>
      )}
      <div className="pair">
        {[t.gear.basic, t.gear.upgraded].map((gear, idx) => (
          <div key={idx}>
            <h3>
              {idx === 0 ? 'Basic setup' : 'Upgraded setup'} <span>{price(gear.cost)}</span>
            </h3>
            <ul>
              {gear.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <p>{gear.note}</p>
          </div>
        ))}
      </div>
      <h3>Workspace</h3>
      <p>{t.workspace}</p>
      <h3>Supplies for one book · {price(t.suppliesCost)}</h3>
      <p>This estimate covers the supplies used in this project. Buying full packs may cost more.</p>
      <ul>
        {t.materials.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <a className="text-button" href="#/tools">
        See household substitutes and buying tips →
      </a>
    </section>
  )
}

export function TechniquePage({ technique: t, actions }: { technique: Technique; actions: Actions }) {
  return (
    <div className="container reading">
      <div className="between reading-nav">
        <a href="#/">
          <ArrowLeft size={17} />
          All techniques
        </a>
        <button onClick={() => window.print()}>
          <Printer size={17} /> Print guide
        </button>
      </div>
      <header className="feature-header">
        <div>
          <div className="eyebrow">
            {t.family} binding · {t.equipment}
          </div>
          <h1 className="page-heading">{t.name}</h1>
          <Stats technique={t} />
          <p>{t.overview}</p>
          <div className="guide-actions">
            <SaveButton technique={t} actions={actions} label />
            <CompareButton technique={t} actions={actions} />
          </div>
        </div>
        <div className="feature-art" style={{ backgroundColor: tint(t.id) }}>
          <BookArt id={t.id} />
        </div>
      </header>
      <div className="article">
        <dl className="facts">
          {[
            ['Paper', t.paper],
            ['Typical length', t.capacity],
            ['How it opens', t.opening],
            ['Extra wait', t.wait],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <section>
          <h2>Is it right for you?</h2>
          <p>Best for {new Intl.ListFormat('en').format(t.bestFor.map((s) => s.toLowerCase()))}.</p>
          <div className="pair">
            <div>
              <h3>
                <CheckCircle2 color="#188961" />
                Advantages
              </h3>
              <ul>
                {t.pros.map((pro) => (
                  <li key={pro}>{pro}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>
                <MinusCircle color="#c65538" />
                Drawbacks
              </h3>
              <ul>
                {t.cons.map((con) => (
                  <li key={con}>{con}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Equipment technique={t} />
        <Instructions technique={t} />
        {t.references && (
          <section className="spec-links">
            <h2>Further reading</h2>
            <ul>
              {t.references.map(({ name, url }) => (
                <li key={url}>
                  <a className="text-button" href={url}>
                    {name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <a href="#/" className="text-button">
          <ArrowLeft size={17} />
          Explore other techniques
        </a>
      </div>
    </div>
  )
}
