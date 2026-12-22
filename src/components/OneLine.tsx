import { useLayoutEffect, useRef, type ReactNode } from 'react'

const MIN_SCALE = 0.6
const STEP = 0.05
const WRAPPED_SCALE = 0.75

// Shrinks the font until the content fits the row's width, so a long row of tags never spills
// past the card's margin nor wraps to a second line (which would push the card down). With `wrap`,
// a text too long even at the smallest size (a whole saying) uses more lines, a bit bigger.
function shrinkToFit(row: HTMLElement, wrap: boolean) {
  row.style.fontSize = ''
  row.classList.remove('wrapped')
  let scale = 1
  while (row.scrollWidth > row.clientWidth && scale > MIN_SCALE) {
    scale = Math.max(MIN_SCALE, scale - STEP)
    row.style.fontSize = `${scale}em`
  }
  if (wrap && row.scrollWidth > row.clientWidth) {
    row.style.fontSize = `${WRAPPED_SCALE}em`
    row.classList.add('wrapped')
  }
}

export function OneLine({ className, wrap = false, children }: { className: string; wrap?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  // Runs after every render: the tags change as the card is answered (light, "nova").
  useLayoutEffect(() => {
    if (ref.current) shrinkToFit(ref.current, wrap)
  })

  useLayoutEffect(() => {
    const row = ref.current
    if (!row || typeof ResizeObserver === 'undefined') return
    let width = row.clientWidth
    const observer = new ResizeObserver(() => {
      if (row.clientWidth === width) return
      width = row.clientWidth
      shrinkToFit(row, wrap)
    })
    observer.observe(row)
    return () => observer.disconnect()
  }, [wrap])

  return <div ref={ref} className={className}>{children}</div>
}
