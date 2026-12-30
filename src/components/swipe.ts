import { useEffect, useRef, type TouchEvent } from 'react'

// Going from one picture of a collection to the next while it is open big: ‹ › buttons, a swipe or
// the arrow keys. The ends meet, so the last one leads back to the first.

/** The props of the box that listens to the swipe; the arrow keys work on the whole page. */
export function useSwipe(move: (step: number) => void) {
  const start = useRef<number | null>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  return {
    onTouchStart: (e: TouchEvent) => { start.current = e.touches[0].clientX },
    onTouchEnd: (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - (start.current ?? e.changedTouches[0].clientX)
      if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1)
      start.current = null
    },
  }
}

export const stepTo = (index: number, step: number, total: number) => (index + step + total) % total
