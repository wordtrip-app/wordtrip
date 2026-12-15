import { registerSW } from 'virtual:pwa-register'

// App updates. The service worker downloads a new version in the background whenever the app is
// open with internet; it takes over on the next launch, or right away when the traveler taps
// "Atualizar agora" on the 📢 Quadro de avisos. While the app stays open, it looks for a new
// version every hour and each time the app comes back to the screen.

const CHECK_EVERY_MS = 60 * 60_000

let ready = false
let apply: ((reload?: boolean) => Promise<void>) | null = null
const listeners = new Set<() => void>()

export function startUpdates() {
  if (apply || !('serviceWorker' in navigator)) return
  apply = registerSW({
    onNeedRefresh() {
      ready = true
      listeners.forEach((l) => l())
    },
    onRegisteredSW(_url, registration) {
      if (!registration) return
      const check = () => {
        if (navigator.onLine) void registration.update().catch(() => {})
      }
      setInterval(check, CHECK_EVERY_MS)
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check()
      })
    },
  })
}

/** A new version is downloaded and waiting. */
export const updateReady = () => ready

export function subscribeUpdate(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Switches to the waiting version and reloads (the saved trip is not touched). */
export function applyUpdate() {
  void apply?.(true)
}
