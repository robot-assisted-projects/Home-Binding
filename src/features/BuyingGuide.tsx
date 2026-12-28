import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, Ruler } from 'lucide-react'
import { buyingGuides, priceReview } from '../data/buying'
import type { BuyingGuide, EquipmentModel } from '../domain/buying'
import type { Technique } from '../domain/technique'
import { BookArt, tint } from '../ui/BookArt'
import './Reading.css'
import './BuyingGuide.css'

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const cents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function BuyingDirectory({ catalog }: { catalog: readonly Technique[] }) {
  return (
    <section>
      <h2>Compare equipment by technique</h2>
      <p>
        Find specific machines, presses and punches. Each guide explains what the extra money buys and when to
        stick with simpler tools.
      </p>
      <div className="buying-directory">
        {catalog
          .filter((t) => buyingGuides[t.id])
          .map((t) => (
            <a key={t.id} href={'#/equipment/' + t.id}>
              <span style={{ backgroundColor: tint(t.id) }}>
                <BookArt id={t.id} />
              </span>
              {t.name}
              <ArrowRight size={17} />
            </a>
          ))}
      </div>
    </section>
  )
}

function UnitCost({ models }: { models: EquipmentModel[] }) {
  const [quantity, setQuantity] = useState('20')
  const count = Number(quantity)
  const valid = Number.isSafeInteger(count) && count > 0
  return (
    <section className="unit-cost">
      <h2>Equipment cost per book</h2>
      <p>
        How many books will you make with this tool? This divides the listed equipment or bundle price by the
        number of books. Allow extra for supplies you buy separately and for your time.
      </p>
      <label>
        Number of books
        <input
          type="number"
          inputMode="numeric"
          min="1"
          step="1"
          required
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          aria-invalid={!valid}
        />
      </label>
      <div aria-live="polite">
        {valid ? (
          <dl>
            {models.map((model) => (
              <div key={model.name}>
                <dt>{model.name}</dt>
                <dd>{model.price / count < 0.005 ? 'Under $0.01' : cents.format(model.price / count)}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>Enter a whole number of books, starting at 1.</p>
        )}
      </div>
    </section>
  )
}

export function EquipmentPage({ technique: t, guide }: { technique: Technique; guide: BuyingGuide }) {
  return (
    <div className="container reading shopping">
      <nav className="reading-nav between" aria-label="Equipment guide">
        <a href={'#/technique/' + t.id}>
          <ArrowLeft size={17} />
          Technique guide
        </a>
        <a href="#/tools">
          Tools &amp; materials
          <ArrowRight size={17} />
        </a>
      </nav>
      <header className="buying-intro" style={{ backgroundColor: tint(t.id) }}>
        <div>
          <div className="eyebrow">Equipment buying guide</div>
          <h1 className="page-heading">{t.name}</h1>
          <p>{guide.advice}</p>
        </div>
        <BookArt id={t.id} />
      </header>
      <div className="article">
        <section>
          <h2>What does spending more get you?</h2>
          <p className="pricing-note">
            Approximate prices in US dollars, checked in {priceReview}.{' '}
            {guide.priceNote ?? 'Shipping and tax are extra.'} Check each listing for the current price and
            included accessories.
          </p>
          <div className="models">
            {guide.models.map((model, i) => (
              <article key={model.name}>
                <div className="model-price">
                  <strong>{dollars.format(model.price)}</strong>
                  {i > 0 && (
                    <span>
                      {dollars.format(model.price - guide.models[i - 1].price)} more
                      <span className="sr-only"> than {guide.models[i - 1].name}</span>
                    </span>
                  )}
                </div>
                <div className="model-specs">
                  <h3>{model.name}</h3>
                  <p>{model.capability}</p>
                  <p>{model.verdict}</p>
                  <a
                    className="text-button"
                    href={model.url}
                    aria-label={'Price and specifications for ' + model.name}
                  >
                    Price and specifications <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <aside className="tip">
            <Ruler />
            <div>
              <strong>Check the fit before buying</strong> {guide.compatibility}
            </div>
          </aside>
        </section>
        <UnitCost models={guide.models} />
        <a className="text-button" href={'#/technique/' + t.id}>
          <ArrowLeft size={17} />
          Back to {t.name}
        </a>
      </div>
    </div>
  )
}
