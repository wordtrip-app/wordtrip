import { useEffect } from 'react'

/**
 * On entering a trail page, scrolls once to the first challenge whose mini boss is not beaten yet:
 * the first element marked with `data-next-challenge` (screens mark every open, unbeaten one, so
 * the first in the page wins). The list often renders later than the page (it waits for its own
 * data), so it watches the page for a few seconds until the mark shows up.
 */
export function useScrollToNextChallenge() {
  useEffect(() => {
    let done = false
    const tryScroll = () => {
      if (done) return
      const target = document.querySelector('[data-next-challenge]')
      if (!target) return
      done = true
      observer.disconnect()
      requestAnimationFrame(() => target.scrollIntoView?.({ block: 'start' }))
    }
    const observer = new MutationObserver(tryScroll)
    observer.observe(document.body, { childList: true, subtree: true })
    tryScroll()
    const giveUp = setTimeout(() => observer.disconnect(), 5000)
    return () => { done = true; observer.disconnect(); clearTimeout(giveUp) }
  }, [])
}
