import { useState } from 'react'
import { barLegend, yellowLegend } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

// A bar split by traffic-light color, in the order of the traffic light: red, then yellow, then
// green. Tapping it (or hovering with the mouse) shows the share of each color below it; tapping
// again hides it. With `firm` (yellow words that come back in 8 to 20 days), the yellow part comes
// in two tones: fragile (light) next to the red, firm (dark) next to the green.

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

export default function StackedBar({ counts, total, firm }: { counts: Record<Light, number>; total: number; firm?: number }) {
  const [pinned, setPinned] = useState(false)
  const [hover, setHover] = useState(false)
  const legend = barLegend(counts, total)
  const split = firm === undefined ? null : { fragile: counts.learning - firm, firm }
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
        <span className="discovering" style={{ width: `${pct(counts.discovering, total)}%` }} />
        {split ? (
          <>
            <span className="fragile" style={{ width: `${pct(split.fragile, total)}%` }} />
            <span className="learning" style={{ width: `${pct(split.firm, total)}%` }} />
          </>
        ) : <span className="learning" style={{ width: `${pct(counts.learning, total)}%` }} />}
        <span className="learned" style={{ width: `${pct(counts.learned, total)}%` }} />
      </button>
      {(pinned || hover) && (
        <p className="bar-legend muted">
          {legend}
          {split && <><br />{yellowLegend(split.fragile, split.firm, total)}</>}
        </p>
      )}
    </>
  )
}
