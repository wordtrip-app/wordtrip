import { useSyncExternalStore } from 'react'
import { isDevMode } from './dev.ts'

// Developer mode: pretends that only the current language was started, to see which characters each
// trip opens on a device that already has every language. Kept in this browser, across reloads and
// the "start from zero" of the test profile.

const KEY = 'wordtrip.devOneTeam'
const listeners = new Set<() => void>()

export function isOneTeamOnly(): boolean {
  try {
    return isDevMode() && localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function setOneTeamOnly(on: boolean): void {
  if (on) localStorage.setItem(KEY, '1')
  else localStorage.removeItem(KEY)
  listeners.forEach((l) => l())
}

export function useOneTeamOnly(): boolean {
  return useSyncExternalStore((onChange) => {
    listeners.add(onChange)
    return () => listeners.delete(onChange)
  }, isOneTeamOnly)
}
