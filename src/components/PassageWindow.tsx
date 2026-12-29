import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { canSpeak } from '../study/speech.ts'
import type { Passage } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { spokenReference } from '../study/spokenReference.ts'
import AudioPair from './AudioPair.tsx'
import { OneLine } from './OneLine.tsx'

// The height the learner chose, kept on this device for the next texts of the same kind.
const HEIGHT_KEY = 'wordtrip.passageHeight'
/** The window never closes: about three lines of text always show. */
const MIN_HEIGHT = 96
const maxHeight = () => Math.max(MIN_HEIGHT, Math.round(window.innerHeight * 0.7))
const fit = (height: number) => Math.min(maxHeight(), Math.max(MIN_HEIGHT, Math.round(height)))

function savedHeight(key: string): number | null {
  const saved = Number(localStorage.getItem(key))
  return saved > 0 ? fit(saved) : null
}

/**
 * The text of a Bible passage in a window that scrolls inside, so a long text never stretches the
 * page. A short text takes only the room it needs; when the text is longer than the smallest window,
 * the handle at the bottom changes the height (dragging, or ↑ ↓ on a keyboard).
 * "Siga o caminho" uses the same window for the directions, with a height of its own.
 */
export default function PassageWindow({ children, label = 'Texto da passagem', heightKey = HEIGHT_KEY }: { children: ReactNode; label?: string; heightKey?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; height: number } | null>(null)
  const [height, setHeight] = useState(() => savedHeight(heightKey))
  const [resizable, setResizable] = useState(false)
  useLayoutEffect(() => { setResizable((box.current?.scrollHeight ?? 0) > MIN_HEIGHT) }, [children])

  const change = (next: number) => { setHeight(fit(next)); localStorage.setItem(heightKey, String(fit(next))) }
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { y: e.clientY, height: box.current?.clientHeight ?? MIN_HEIGHT }
  }
  const onMove = (e: PointerEvent) => { if (drag.current) change(drag.current.height + e.clientY - drag.current.y) }
  const onEnd = () => { drag.current = null }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    change((box.current?.clientHeight ?? MIN_HEIGHT) + (e.key === 'ArrowDown' ? 24 : -24))
  }
  return (
    <div className="passage-window">
      <div className="passage-scroll" ref={box} tabIndex={0} role="group" aria-label={label} style={height ? { maxHeight: height } : undefined}>
        {children}
      </div>
      {resizable && (
        <div className="passage-grip" role="separator" aria-orientation="horizontal" aria-label="Ajustar a altura do texto" tabIndex={0}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onEnd} onPointerCancel={onEnd} onKeyDown={onKey}><span /></div>
      )}
    </div>
  )
}

/** "🔊 🐆 📖 Psalm 23:1-4 · Salmos 23:1-4": the voices first, the English in the text's colour, the Portuguese in grey. The voice reads the text and then the reference. A long reference shrinks to stay on one line. */
export function PassageReference({ passage, text, accent }: { passage: Passage; text: string; accent: Accent }) {
  return (
    <OneLine className="passage-ref">
      {canSpeak() && <AudioPair text={`${text} ${spokenReference(passage.reference)}`} accent={accent} label="Ouvir a passagem e a referência" />}
      <span><strong>📖 {passage.reference}</strong> <span className="muted">· {passage.referencePt}</span></span>
    </OneLine>
  )
}
