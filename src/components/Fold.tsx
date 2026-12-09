import type { ReactNode } from 'react'
import { InfoIcon } from './Info.tsx'

/**
 * A card that folds away to its title. `open` only sets how it starts: leaving the screen and
 * coming back shows it that way again. `info` puts a ⓘ next to the title with that explanation.
 */
export default function Fold({ title, info, children, open = false, className = '' }: { title: ReactNode; info?: ReactNode; children: ReactNode; open?: boolean; className?: string }) {
  return (
    <details className={`card settings-block ${className}`} open={open}>
      <summary><h2>{title}{info && <> <InfoIcon>{info}</InfoIcon></>}</h2></summary>
      {children}
    </details>
  )
}
