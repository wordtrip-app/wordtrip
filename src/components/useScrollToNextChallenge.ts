import { useEffect, useRef } from 'react'

/**
 * On entering a trail page, scrolls once to the first challenge whose mini boss is not beaten yet:
 * the first element marked with `data-next-challenge` (screens mark every open, unbeaten one, so
 * the first in the page wins). Runs after each render until the page has loaded and found one.
 */
export function useScrollToNextChallenge() {
  const done = useRef(false)
  useEffect(() => {
    if (done.current) return
    const target = document.querySelector('[data-next-challenge]')
    if (!target) return
    done.current = true
    requestAnimationFrame(() => target.scrollIntoView?.({ block: 'start' }))
  })
}
