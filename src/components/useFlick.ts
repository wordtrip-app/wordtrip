import { useEffect, useRef, type MouseEvent, type PointerEvent, type RefObject } from 'react'
import { easeOut, flickOf, landingCard, SETTLE_MS } from './flick.ts'

/** Moving less than this is a tap. */
const SLOP = 6
/** The speed is measured over the last moments of the gesture only. */
const SPEED_WINDOW = 90

/**
 * Drags a row of cards with the finger (or the mouse) and lets it spin with the speed of the
 * gesture; a touch stops it at once. The row's own CSS snapping stays for the wheel and the arrows,
 * and is off while this moves it. The row needs `touch-action: pan-y`.
 */
export function useFlick(track: RefObject<HTMLElement | null>, count: number, cardWidth: () => number) {
  const drag = useRef<{ id: number; x: number; left: number; moved: boolean; trail: { x: number; t: number }[] } | null>(null)
  const frame = useRef(0)
  // The click that ends a drag, or the touch that stops a spin, is not a tap on a card.
  const swallow = useRef(false)

  const free = () => track.current?.style.setProperty('scroll-snap-type', 'none')
  const stop = () => {
    cancelAnimationFrame(frame.current)
    const spinning = frame.current !== 0
    frame.current = 0
    return spinning
  }
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function spin(distance: number, ms: number) {
    const el = track.current
    if (!el) return
    const from = el.scrollLeft
    const to = landingCard(from, distance, cardWidth(), count) * cardWidth()
    let begin = 0
    const step = (now: number) => {
      begin ||= now
      const t = Math.min(1, (now - begin) / ms)
      el.scrollTo(from + (to - from) * easeOut(t), 0)
      if (t < 1) frame.current = requestAnimationFrame(step)
      else {
        frame.current = 0
        el.style.removeProperty('scroll-snap-type')
      }
    }
    frame.current = requestAnimationFrame(step)
  }

  function end(e: PointerEvent) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.moved && !swallow.current) return
    const first = d.trail.find((p) => e.timeStamp - p.t <= SPEED_WINDOW)
    const time = first ? e.timeStamp - first.t : 0
    const { distance, ms } = d.moved && first && time > 0 ? flickOf((first.x - e.clientX) / time) : { distance: 0, ms: SETTLE_MS }
    spin(distance, ms)
  }

  return {
    onPointerDown(e: PointerEvent) {
      if (e.button !== 0 || !e.isPrimary || !track.current) return
      swallow.current = stop()
      drag.current = { id: e.pointerId, x: e.clientX, left: track.current.scrollLeft, moved: false, trail: [{ x: e.clientX, t: e.timeStamp }] }
    },
    onPointerMove(e: PointerEvent) {
      const d = drag.current
      if (!d || d.id !== e.pointerId || !track.current) return
      if (!d.moved) {
        if (Math.abs(e.clientX - d.x) < SLOP) return
        d.moved = true
        swallow.current = true
        track.current.setPointerCapture(e.pointerId)
        free()
      }
      d.trail = [...d.trail.filter((p) => e.timeStamp - p.t <= SPEED_WINDOW), { x: e.clientX, t: e.timeStamp }]
      track.current.scrollTo(d.left + d.x - e.clientX, 0)
    },
    onPointerUp: end,
    onPointerCancel: end,
    onClickCapture(e: MouseEvent) {
      if (!swallow.current) return
      swallow.current = false
      e.stopPropagation()
      e.preventDefault()
    },
  }
}
