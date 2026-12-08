import { useState } from 'react'
import { barLegend } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

// A bar split by traffic-light color: green, then yellow, then red. Tapping it (or hovering with
// the mouse) shows the share of each color below it; tapping again hides it.

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

export default function StackedBar({ counts, total }: { counts: Record<Light, number>; total: number }) {
  const [pinned, setPinned] = useState(false)
  const [hover, setHover] = useState(false)
  const legend = barLegend(counts, total)
  return (
    <>
      <button
        type="button"
        className="trail-bar stacked bar-button"
        aria-label={`Ver o percentual de cada cor: ${legend}`}
        aria-expanded={pinned || hover}
        onClick={() => setPinned((p) => !p)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <span className="learned" style={{ width: `${pct(counts.learned, total)}%` }} />
        <span className="learning" style={{ width: `${pct(counts.learning, total)}%` }} />
        <span className="discovering" style={{ width: `${pct(counts.discovering, total)}%` }} />
      </button>
      {(pinned || hover) && <p className="bar-legend muted">{legend}</p>}
    </>
  )
}
