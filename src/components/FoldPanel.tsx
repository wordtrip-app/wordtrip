import type { ReactNode } from 'react'
import { InfoIcon } from './Info.tsx'

/**
 * A closed panel of the Diário: its icon on a colour of its own, a title, one short line, how many
 * things wait inside (when any) and the ⓘ with the rest of the explanation.
 */
export default function FoldPanel({ icon, tone, title, line, count = 0, info, children }: {
  icon: string
  /** The colour behind the icon. */
  tone: 'sand' | 'sky' | 'rose' | 'mint' | 'lilac'
  title: string
  line: string
  count?: number
  info: ReactNode
  children: ReactNode
}) {
  return (
    <details className="card fold-panel">
      <summary>
        <span className={`fold-icon tone-${tone}`} aria-hidden="true">{icon}</span>
        <span className="fold-text"><strong>{title}</strong><span className="muted">{line}</span></span>
        {count > 0 && <span className="fold-count">{count}</span>}
        <InfoIcon label={`Sobre: ${title}`}>{info}</InfoIcon>
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}
