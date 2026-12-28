import { Bookmark, Clock3, Coins, Check, X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { price, duration } from '../domain/format'
import type { Technique, Family } from '../domain/technique'

export interface Actions {
  saved: string[]
  comparing: string[]
  save: (id: string) => void
  compare: (id: string) => void
}

export function SaveButton({
  technique,
  actions,
  label = false,
}: {
  technique: Technique
  actions: Actions
  label?: boolean
}) {
  const saved = actions.saved.includes(technique.id)
  const name = saved ? 'Remove ' + technique.name + ' from saved' : 'Save ' + technique.name
  return (
    <button
      className={label ? 'button secondary save' : 'icon-button save'}
      aria-label={name}
      aria-pressed={saved}
      title={name}
      onClick={() => actions.save(technique.id)}
    >
      <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
      {label && (saved ? 'Saved' : 'Save')}
    </button>
  )
}

export function CompareButton({ technique, actions }: { technique: Technique; actions: Actions }) {
  const checked = actions.comparing.includes(technique.id)
  return (
    <button
      className="compare-toggle"
      aria-pressed={checked}
      onClick={() => actions.compare(technique.id)}
      aria-label={
        (checked ? 'Remove ' : 'Add ') + technique.name + (checked ? ' from comparison' : ' to comparison')
      }
    >
      <span>{checked && <Check size={14} strokeWidth={3} />}</span>Compare
    </button>
  )
}

export function Stats({ technique }: { technique: Technique }) {
  const { difficulty, minutes, gear } = technique
  return (
    <div className="stats">
      <span className={'level ' + difficulty.toLowerCase()}>
        <i aria-hidden="true" />
        {difficulty}
      </span>
      <span title="Hands-on time">
        <Clock3 />
        {duration(minutes)}
      </span>
      <span title="Estimated starter tools in USD">
        <Coins />
        {price(gear.basic.cost)}
      </span>
    </div>
  )
}

export function FamilyIcon({ family }: { family: Family }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {family === 'Sewn' && (
        <>
          <path d="M5 18 17 3q3-3 5-1 1 2-1 4L5 18ZM18.5 5.5l1-1" />
          <path d="M18 6C9 12 9 4 5 5S3 9 5 10c4 3-7 9-1 11 4 1 8-4 13 0" />
        </>
      )}
      {family === 'Glued' && (
        <>
          <path d="M9 7h6v3l3 3v7q0 2-2 2H8q-2 0-2-2v-7l3-3zM10 7l1-5h2l1 5M6 14h12M6 19h12" />
        </>
      )}
      {family === 'Folded' && (
        <path d="M2 6 9 3l6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15" />
      )}
      {family === 'Mechanical' && (
        <>
          <rect x="6" y="3" width="14" height="18" rx="2" />
          <path d="M3 7h6M3 12h6M3 17h6M12 3v18" />
        </>
      )}
    </svg>
  )
}

export function Dialog({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-labelledby="dialog-title"
    >
      <div className="dialog-content">
        <div className="between">
          <h2 id="dialog-title">{title}</h2>
          <button onClick={onClose} className="icon-button" aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
