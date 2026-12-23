import { useState, type ReactNode } from 'react'

/** A filter card: folds open on its title, with an on/off switch beside it. */
export default function FilterFold({ title, on, summary, onToggle, children }: { title: string; on: boolean; summary: string; onToggle: (on: boolean) => void; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card filter-fold">
      <div className="filter-head">
        <button className="filter-title" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <h2>{title} <span className="muted">· {summary}</span></h2>
          <span className="muted" aria-hidden="true">{open ? '▴' : '▾'}</span>
        </button>
        <label className="filter-switch">
          <input type="checkbox" role="switch" checked={on} aria-label={`Filtro de ${title.toLowerCase()}`}
            onChange={(e) => { onToggle(e.target.checked); if (e.target.checked) setOpen(true) }} />
        </label>
      </div>
      {open && (
        <div className={on ? '' : 'filter-off'}>
          {!on && <p className="muted">Desligado: vale tudo. Ligue a chave para escolher.</p>}
          {children}
        </div>
      )}
    </div>
  )
}
