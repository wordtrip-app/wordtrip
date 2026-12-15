import { savedToken, syncAvailable } from '../sync/drive.ts'
import type { SyncState } from '../sync/sync.ts'

// Checks that depend on this device (not on the saved trip), for the 📢 Quadro de avisos.

/** Whether the app already runs installed (from the home screen icon). */
export function appInstalled(): boolean {
  const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true
  return iosStandalone || window.matchMedia?.('(display-mode: standalone)').matches === true
}

/** The old 📲 install card was closed with "Já instalei / agora não" (before the board). */
export function installTipClosedBefore(): boolean {
  try {
    return localStorage.getItem('wordtrip:install-tip-hidden') === '1'
  } catch {
    return false
  }
}

const STALE_MS = 30 * 60_000

/** The Drive sync needs a tap: Google's login expired after a while, or both sides changed. */
export function syncNeedsTap(sync: SyncState, now: number): boolean {
  if (!syncAvailable() || !sync.connected) return false
  const stale = !sync.lastSyncAt || now - new Date(sync.lastSyncAt).getTime() > STALE_MS
  return !!sync.conflict || (stale && !savedToken())
}
