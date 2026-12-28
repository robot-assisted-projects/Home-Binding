import { useState } from 'react'
import { Bookmark, Columns2, Menu, X } from 'lucide-react'

const links = [
  ['/', 'Techniques'],
  ['/guide', 'Beginner’s guide'],
  ['/tools', 'Tools & materials'],
]

export function Header({ route, saved, comparing }: { route: string; saved: number; comparing: number }) {
  const [open, setOpen] = useState(false)
  const current = route.startsWith('/technique/') ? '/' : route.startsWith('/equipment/') ? '/tools' : route
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div
        className="container"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) {
            setOpen(false)
            if ((e.target as Element).closest('a')?.hash === '#' + route) window.scrollTo(0, 0)
          }
        }}
      >
        <a className="brand" href="#/">
          <img src="./book.svg" alt="" />
          Home Binding
        </a>
        <nav className={open ? 'navigation open' : 'navigation'} aria-label="Main" id="navigation">
          {links.map(([link, label]) => (
            <a key={link} href={'#' + link} aria-current={current === link ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="utilities">
          <a
            className="saved-link"
            href="#/saved"
            aria-current={route === '/saved' ? 'page' : undefined}
            aria-label={'Saved techniques, ' + saved}
          >
            <Bookmark size={19} fill={route === '/saved' ? 'currentColor' : 'none'} />
            <span>Saved{saved ? ' (' + saved + ')' : ''}</span>
          </a>
          <a
            className="button secondary compare-link-nav"
            href="#/compare"
            aria-current={route === '/compare' ? 'page' : undefined}
          >
            <Columns2 size={18} />
            Compare<span>{comparing}</span>
          </a>
          <button
            className="icon-button menu"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
