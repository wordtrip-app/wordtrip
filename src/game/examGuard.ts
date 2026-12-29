import { useEffect } from 'react'

// While a test is running, leaving its screen loses the try. The tab bar asks first, and closing
// or reloading the page gets the browser's own "leave this page?" prompt. Switching to another
// app and coming back is fine: the test stays where it was.
//
// The phone's Back button asks too. A page can't refuse a Back, so a test adds a second history entry
// of the same page: Back lands on the first one, still on the same screen, and there the app asks.
// Once the test is over the first entry is skipped, so Back never seems to do nothing.

let running: string | null = null

type GuardState = { idx?: number; examGuard?: 'first' | 'second' } | null
const historyState = () => window.history.state as GuardState

/** Doubles the page in the history (once: a second try on the same page reuses it). */
function doubleEntry() {
  const state = historyState()
  if (state?.examGuard === 'second') return
  window.history.replaceState({ ...state, examGuard: 'first' }, '')
  window.history.pushState({ ...state, examGuard: 'second' }, '')
}

/** Really goes back; opened straight on this page there is nothing behind it, so it goes to the start. */
function goBack(state: GuardState) {
  if (state?.idx) window.history.back()
  else window.location.hash = '#/'
}

/** Back reached the first entry of a doubled page. Runs before the router hears of it. */
function onBack(e: PopStateEvent) {
  const state = e.state as GuardState
  if (state?.examGuard !== 'first') return
  e.stopImmediatePropagation()
  if (running && !window.confirm(running)) {
    window.history.pushState({ ...state, examGuard: 'second' }, '')
    return
  }
  running = null
  goBack(state)
}
if (typeof window !== 'undefined') window.addEventListener('popstate', onBack, true)

export const LEAVE_EXAM_WARNING = 'ATENÇÃO: se você sair desta tela, a prova é cancelada e conta como uma tentativa perdida. Deseja sair mesmo assim?'

/** Trail mini bosses have no limit of tries: leaving only starts the test over. */
export const LEAVE_TRAIL_BOSS_WARNING = 'Se você sair desta tela, o mini chefão é interrompido e recomeça do zero na próxima vez. Deseja sair mesmo assim?'

/** A form with changes not saved yet. */
export const LEAVE_UNSAVED_WARNING = 'Você ainda não salvou. Se sair agora, o que você preencheu nesta página será perdido. Deseja sair mesmo assim?'

/** Marks a test as running while `active` is true (`trail`: a free trail mini boss, softer warning; `message`: another screen's own warning). */
export function useExamGuard(active: boolean, trail = false, message?: string) {
  useEffect(() => {
    if (!active) return
    running = message ?? (trail ? LEAVE_TRAIL_BOSS_WARNING : LEAVE_EXAM_WARNING)
    doubleEntry()
    const onUnload = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', onUnload)
    return () => {
      running = null
      window.removeEventListener('beforeunload', onUnload)
    }
  }, [active, trail, message])
}

/** A test is on the screen: the trip must not be replaced under it. */
export const examRunning = () => running !== null

/** For links that leave the screen: true when no test is running or the traveler confirms. */
export const mayLeave = () => !running || window.confirm(running)
