import type { ReactNode } from 'react'
import { openAtTop } from './scrollToReveal.ts'

/** The title of a boss's result, at the top of the page, with the boss's portrait: in colour once beaten, grey on a defeat. */
export default function ResultTitle({ picture, name, beaten, children }: { picture?: string | null; name?: string; beaten: boolean; children: ReactNode }) {
  if (!picture) return <h1 ref={openAtTop}>{children}</h1>
  return (
    <div className="result-title">
      <span className={`round-photo big ${beaten ? '' : 'grey'}`} style={{ backgroundImage: `url(${picture})` }} role="img" aria-label={`Retrato de ${name ?? 'seu adversário'}`} />
      <h1 ref={openAtTop}>{children}</h1>
    </div>
  )
}
