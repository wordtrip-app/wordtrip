import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { canSpeak } from '../study/speech.ts'
import type { Passage } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import AudioPair from './AudioPair.tsx'
import { OneLine } from './OneLine.tsx'

/**
 * The text of a Bible passage in a window that scrolls inside, so a long text never stretches the
 * page. `roomy`: a short text already leaves room for the translation. When the translation (`pt`) is opened, the window keeps its size and scrolls to it.
 */
export default function PassageWindow({ children, pt, roomy = false }: { children: ReactNode; pt?: string; roomy?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const translation = useRef<HTMLParagraphElement>(null)
  const heightBefore = useRef<number | null>(null)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    if (!pt) {
      heightBefore.current = el.offsetHeight
    } else if (heightBefore.current !== null && translation.current) {
      el.style.height = `${heightBefore.current}px`
      // A line of the passage stays in view above the translation.
      el.scrollTo({ top: translation.current.offsetTop - 40, behavior: 'smooth' })
      heightBefore.current = null
    }
  })
  return (
    <div className={`passage-window ${roomy ? 'roomy' : ''}`} ref={box} tabIndex={0} role="group" aria-label="Texto da passagem">
      {children}
      {pt && <p className="pt-line" ref={translation}>{pt}</p>}
    </div>
  )
}

/** "🔊 🐆 📖 Psalm 23:1-4 · Salmos 23:1-4": the voices first, the English in the text's colour, the Portuguese in grey. A long reference shrinks to stay on one line. */
export function PassageReference({ passage, text, accent }: { passage: Passage; text: string; accent: Accent }) {
  return (
    <OneLine className="passage-ref">
      {canSpeak() && <AudioPair text={text} accent={accent} label="Ouvir a passagem" />}
      <span><strong>📖 {passage.reference}</strong> <span className="muted">· {passage.referencePt}</span></span>
    </OneLine>
  )
}
