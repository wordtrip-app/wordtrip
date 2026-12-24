/**
 * Ref for the answer of an exercise: brings it into view when it appears, so the Continuar button
 * frozen at the bottom never hides whether the answer was right.
 */
export function scrollToReveal(el: HTMLElement | null): void {
  el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}

/** Ref for the title of a result: it opens at the top of the page, not where the last question was scrolled to. */
export function openAtTop(el: HTMLElement | null): void {
  if (el) window.scrollTo(0, 0)
}
