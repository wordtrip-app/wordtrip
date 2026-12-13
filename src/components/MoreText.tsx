import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

// Explanations (introductions, instructions, the 💡 Recomendado note) show two lines and a "mais"
// that opens the rest, so a long text does not push the buttons down the phone screen. A text that
// fits in two lines (short, or on a wide screen) shows no "mais". Leaving the screen closes it again.
// Warnings, results and questions never use this: they must always be read whole.

export default function MoreText({ children, className = 'muted' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [open, setOpen] = useState(false)
  const [long, setLong] = useState(false)

  useLayoutEffect(() => {
    const text = ref.current
    if (!text || open) return
    const measure = () => setLong(text.scrollHeight > text.clientHeight + 1)
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(text)
    return () => observer.disconnect()
  }, [open, children])

  return (
    <p ref={ref} className={`more-text ${open ? 'open' : ''} ${className}`}>
      {children}
      {open && <> <button type="button" className="more-toggle" onClick={() => setOpen(false)}>menos</button></>}
      {!open && long && <button type="button" className="more-toggle more-fade" onClick={() => setOpen(true)} aria-label="Mostrar o texto todo">… mais</button>}
    </p>
  )
}
