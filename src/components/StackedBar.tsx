import { useState } from 'react'
import { barLegend, toneLegend, type FirmCounts } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

// A bar split by traffic-light color, in the order of the traffic light: red, then yellow, then
// green. Tapping it (or hovering with the mouse) shows the share of each color below it; tapping
// again hides it. With `firm` (firm words of each color, see toneOf), opening it also zooms in:
// yellow and green split into two tones each, fragile (light) before firm (dark), and the legend
// gets one line per tone. Closed, the bar shows only the three colors.

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

export default function StackedBar({ counts, total, firm }: { counts: Record<Light, number>; total: number; firm?: FirmCounts }) {
  const [pinned, setPinned] = useState(false)
  const [hover, setHover] = useState(false)
  const legend = barLegend(counts, total)
  const open = pinned || hover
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
        {firm && open ? (
          <>
            <span className="fragile" style={{ width: `${pct(counts.learning - firm.learning, total)}%` }} />
            <span className="learning" style={{ width: `${pct(firm.learning, total)}%` }} />
            <span className="fragile-learned" style={{ width: `${pct(counts.learned - firm.learned, total)}%` }} />
            <span className="learned" style={{ width: `${pct(firm.learned, total)}%` }} />
          </>
        ) : (
          <>
            <span className="learning" style={{ width: `${pct(counts.learning, total)}%` }} />
            <span className="learned" style={{ width: `${pct(counts.learned, total)}%` }} />
          </>
        )}
      </button>
      {open && (
        <div className="bar-legend muted">
          {legend}
          {firm && (
            <ul className="tone-legend">
              {toneLegend(counts, firm).map((row) => (
                <li key={row.tone}><i className={`tone-swatch ${row.tone}`} aria-hidden="true" />{row.text}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  )
}
