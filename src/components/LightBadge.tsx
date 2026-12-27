import { useState } from 'react'
import { LIGHTS, TONE_LABEL, lightDetail, toneOf } from '../study/lights.ts'
import { lightOf, type Light, type TrackedCard } from '../study/scheduler.ts'

/**
 * Small pill (nothing for a card never answered) with the traffic-light color of a word.
 * `compact` shows only the dot (label on hover and for screen readers); `detail` shows the dot and
 * that text instead of the label ("🟡 frágil · volta em 5 dias").
 */
export default function LightBadge({ light, compact = false, detail }: { light?: Light; compact?: boolean; detail?: string }) {
  // A word never answered has no light yet.
  if (!light) return null
  const { icon, label } = LIGHTS[light]
  if (detail) {
    return (
      <span className={`light-badge light-${light}`} title={label}>
        <span className="light-dot" role="img" aria-label={label}>{icon}</span>
        {detail}
      </span>
    )
  }
  if (compact) {
    return (
      <span className={`light-badge light-compact light-${light}`} title={label} role="img" aria-label={label}>
        <span className="light-dot" aria-hidden="true">{icon}</span>
      </span>
    )
  }
  return (
    <span className={`light-badge light-${light}`}>
      <span className="light-dot" aria-hidden="true">{icon}</span>
      {label}
    </span>
  )
}

/**
 * The light of a card with its tone: "🟡 frágil" on the study card; with `comesBack`, also when it
 * comes back ("🟡 frágil · volta em 5 dias"), as in the Dictionary and the card view. `skipped`: a
 * word waiting in the placement line has no date.
 */
export function ToneBadge({ fsrs, comesBack = false, skipped = false }: { fsrs: TrackedCard; comesBack?: boolean; skipped?: boolean }) {
  const [now] = useState(() => new Date())
  const light = lightOf(fsrs)
  if (comesBack && skipped) return <LightBadge light={light} detail="pulada no nivelamento · volta aos poucos" />
  if (comesBack) return <LightBadge light={light} detail={lightDetail(light, fsrs.scheduled_days, new Date(fsrs.due), now)} />
  const tone = toneOf(light, fsrs.scheduled_days)
  return tone ? <LightBadge light={light} detail={TONE_LABEL[tone]} /> : <LightBadge light={light} compact />
}
