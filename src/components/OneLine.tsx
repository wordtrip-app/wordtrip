import { useLayoutEffect, useRef, type ReactNode } from 'react'

const MIN_SCALE = 0.6
const STEP = 0.05

// Shrinks the font until the content fits the row's width, so a long row of tags never spills
// past the card's margin nor wraps to a second line (which would push the card down).
function shrinkToFit(row: HTMLElement) {
  row.style.fontSize = ''
  let scale = 1
  while (row.scrollWidth > row.clientWidth && scale > MIN_SCALE) {
    scale = Math.max(MIN_SCALE, scale - STEP)
    row.style.fontSize = `${scale}em`
  }
}

export function OneLine({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  // Runs after every render: the tags change as the card is answered (light, "nova").
  useLayoutEffect(() => {
    if (ref.current) shrinkToFit(ref.current)
  })

  useLayoutEffect(() => {
    const row = ref.current
    if (!row || typeof ResizeObserver === 'undefined') return
    let width = row.clientWidth
    const observer = new ResizeObserver(() => {
      if (row.clientWidth === width) return
      width = row.clientWidth
      shrinkToFit(row)
    })
    observer.observe(row)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={className}>{children}</div>
}
