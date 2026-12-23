import { useLayoutEffect, type RefObject } from 'react'

/**
 * The line under a page's cover shrinks its letters (down to 70%) until the page name, its
 * <strong>, fits on one line; only then does the name get cut with "…". Sets --fit on the line.
 */
export function fitTitle(line: HTMLElement | null) {
  const name = line?.querySelector('strong')
  if (!line || !name) return
  let scale = 1
  line.style.setProperty('--fit', '1')
  while (name.scrollWidth > name.clientWidth + 1 && scale > 0.7) {
    scale -= 0.05
    line.style.setProperty('--fit', String(scale))
  }
}

/** fitTitle on a line, now and whenever the window changes size. */
export function useFitTitle(line: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const fit = () => fitTitle(line.current)
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [line])
}
