/**
 * Ref for the answer of an exercise: brings it into view when it appears, so the Continuar button
 * frozen at the bottom never hides whether the answer was right.
 */
export function scrollToReveal(el: HTMLElement | null): void {
  el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}
