import { BuyingDirectory } from './BuyingGuide'
import { ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react'
import { families, glossary, tools, spineExamples } from '../data/learning'
import type { Family, Technique } from '../domain/technique'
import { spineComparison } from '../domain/comparison'
import { BookArt, tint } from '../ui/BookArt'
import { Anatomy } from '../ui/Anatomy'
import { FamilyIcon } from '../ui/Controls'
import './Reading.css'

function BackLink() {
  return (
    <div className="reading-nav">
      <a href="#/">
        <ArrowLeft size={17} />
        All techniques
      </a>
    </div>
  )
}

export function Guide({
  catalog,
  onFamily,
}: {
  catalog: readonly Technique[]
  onFamily: (family: Family) => void
}) {
  return (
    <div className="container reading">
      <BackLink />
      <header className="feature-header guide-header">
        <div>
          <h1 className="page-heading">Beginner’s guide</h1>
          <p>
            Start with the book you want to use. A pocket notebook, a stack of printed recipes and a sketchbook
            that stays open on your desk each call for a different binding.
          </p>
        </div>
        <Anatomy />
      </header>
      <div className="article">
        <section>
          <h2>Start with your pages</h2>
          <p>
            <strong>Only have a sheet of paper?</strong> Try an{' '}
            <a href="#/technique/accordion">accordion book</a> for a story that unfolds in a single line. With
            scissors you can also turn one sheet into an <a href="#/technique/zine">eight-page zine</a>.
          </p>
          <p>
            <strong>Folding a stack?</strong> Fold one sheet in half and you get four pages, counting both
            sides. Nest six folded sheets together for a 24-page booklet. That group of sheets is called a{' '}
            <strong>signature</strong>. You can sew or staple through its fold.
          </p>
          <p>
            <strong>Already have loose pages?</strong> Each sheet gives you two pages. Stack them in reading
            order, leave a blank margin along the bound edge and plan to punch holes there or glue the edges
            together.
          </p>
          <p>
            <strong>Want to draw across the middle?</strong> Look for a binding that opens flat, like Coptic
            stitch. For taking notes on the go, a spiral book can fold back on itself.
          </p>
        </section>
        <section>
          <h2>Wire, comb or coil?</h2>
          <p>
            Look at the spine of a notebook you like. The shape of the fastener tells you which equipment to
            look for.
          </p>
          <div className="spine-examples">
            {spineExamples.map(({ id, title, text }) => (
              <a key={id} href={'#/technique/' + id}>
                <div style={{ backgroundColor: tint(id) }}>
                  <BookArt id={id} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </a>
            ))}
          </div>
          <a className="text-button" href={spineComparison}>
            Compare these three bindings <ArrowRight size={17} />
          </a>
        </section>
        <section>
          <h2>Binding families</h2>
          <p>
            Each family describes what holds the book together. Some methods mix them. For example, case binding
            uses thread for the pages and glue to attach the hard covers.
          </p>
          {(Object.keys(families) as Family[]).map((family) => (
            <div key={family} className="family-overview">
              <h3>
                <FamilyIcon family={family} />
                {family}
              </h3>
              <p>{families[family].method}</p>
              <p>{families[family].tradeoff}</p>
              <div className="examples">
                {catalog
                  .filter((t) => t.family === family)
                  .map((t) => (
                    <a href={'#/technique/' + t.id} key={t.id}>
                      {t.name}
                    </a>
                  ))}
              </div>
              <a className="text-button" href="#/" onClick={() => onFamily(family)}>
                Browse {family.toLowerCase()} techniques <ArrowRight size={17} />
              </a>
            </div>
          ))}
        </section>
        <section>
          <h2>Make a first book before buying a kit</h2>
          <p>
            Try <a href="#/technique/pamphlet">Pamphlet Stitch</a> with a sewing needle, strong thread and a few
            sheets of paper. Use a spoon to press the fold. If you have a stapler that opens flat,{' '}
            <a href="#/technique/saddle">Saddle Stitch</a> is a quick alternative.
          </p>
          <aside className="tip">
            <Lightbulb />
            Notice what slowed you down. Uneven folds point to a bone folder. Hard-to-pierce paper points to an
            awl. If you enjoyed the process as it was, keep your money for paper.
          </aside>
          <a href="#/tools" className="text-button">
            Explore tools &amp; materials <ArrowRight size={17} />
          </a>
        </section>
        <a className="button" href="#/compare">
          Compare techniques <ArrowRight size={17} />
        </a>
      </div>
    </div>
  )
}

export function Tools({ catalog }: { catalog: readonly Technique[] }) {
  return (
    <div className="container reading">
      <BackLink />
      <div className="article">
        <h1 className="page-heading">Tools &amp; materials</h1>
        <p className="lede">
          Build a kit around the jobs you do often. For a first book, a few items from a sewing box, a kitchen
          drawer and a desk may be enough.
        </p>
        <BuyingDirectory catalog={catalog} />
        <section>
          <h2>When is a machine worth it?</h2>
          <p>
            <strong>For a single book,</strong> ask a copy shop about punching a stack or try a kit with
            pre-punched sheets. A <a href="#/technique/slide">slide bar</a> can hold a short report without any
            holes.
          </p>
          <p>
            <strong>For a planner you change often,</strong> start with a{' '}
            <a href="#/technique/discbound">disc punch</a> or <a href="#/technique/snap">snap spine punch</a>.
            Confirm you can get matching refills locally.
          </p>
          <p>
            <strong>For batches of notebooks,</strong> a manual machine can pay off. Divide the machine price by
            what you save per book after supplies. If a machine costs $120 and saves $4 a book, it takes 30
            books to break even.
          </p>
          <p>
            <strong>For a smooth spine,</strong> a <a href="#/technique/thermal">thermal binder</a> uses covers
            with built-in glue. A <a href="#/technique/channel">metal channel press</a> or{' '}
            <a href="#/technique/strip">heated strip binder</a> takes more space and can cost hundreds or
            thousands of dollars. Compare shop prices first.
          </p>
          <aside className="tip">
            <Lightbulb />
            Check the paper size, hole spacing and shape, maximum book thickness, and clearance for the handle.
            A machine that punches twenty sheets per stroke can bind a much thicker book in batches.
          </aside>
          <a className="text-button" href={spineComparison}>
            Compare wire, comb and coil equipment <ArrowRight size={17} />
          </a>
        </section>
        <section>
          <h2>What to use and when to upgrade</h2>
          <div className="tool-list">
            {tools.map(([job, start, upgrade]) => (
              <div key={job}>
                <h3>{job}</h3>
                <p>
                  <strong>Start small</strong> {start}
                </p>
                <p>
                  <strong>Upgrade</strong> {upgrade}
                </p>
              </div>
            ))}
          </div>
          <aside className="tip">
            <Lightbulb />
            Work on a stable surface. Punch into a thick pad with your fingers clear of the point. Keep blades
            moving away from your hands and follow the label on your adhesive.
          </aside>
        </section>
        <section>
          <h2>What the prices cover</h2>
          <p>
            Each technique lists two estimated US dollar totals for reusable tools. The basic setup assumes you
            have everyday supplies like scissors and a ruler. The upgraded setup gives a total for that kit, so
            you don’t need to add the two prices together.
          </p>
          <p>
            The equipment guides compare individual machines and bundles. A model can fall outside the project’s
            setup ranges, especially if it’s built for larger batches. Check which accessories are included.
          </p>
          <p>
            A $0 starting price means you may already have all the tools. Each project estimates the cost of
            paper, card, thread, glue and fasteners used in one book. Full packs and shop services may cost
            more. Local prices vary, so use these ranges for planning.
          </p>
          <a href="#/compare" className="text-button">
            Compare tool costs <ArrowRight size={17} />
          </a>
        </section>
        <section>
          <h2>Paper and materials glossary</h2>
          <p>
            Try ordinary uncoated writing paper and light card first. Thick or textured paper makes a bulkier
            fold, so test one section before cutting the full batch.
          </p>
          {glossary.map(([name, explanation]) => (
            <details key={name}>
              <summary>{name}</summary>
              <p>{explanation}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  )
}
