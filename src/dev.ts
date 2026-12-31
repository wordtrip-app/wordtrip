import { useSyncExternalStore } from 'react'

// Developer mode ("modo trapaça"): lifts the game's locks so every city, its new words and its
// boss can be tested right away. Turned on in Ajustes by tapping the version line 5 times.
// Stored in this browser only; it is not part of backups.
//
// Three questions, kept apart: is the developer mode on (the test profile, the languages being
// built: `useDevMode`), are its cheats on (locks lifted, everything free, answers shown:
// `useDevTools`) and does the app show what is new (`useNewLook`, release.ts).

const KEY = 'wordtrip.devMode'
const AS_EVERYONE_KEY = 'wordtrip.devAsEveryone'
const listeners = new Set<() => void>()

export function isDevMode(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function setDevMode(on: boolean): void {
  try {
    if (on) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
  } catch {
    // Storage blocked (private mode): developer mode simply stays off.
  }
  listeners.forEach((l) => l())
}

function useFlag(read: () => boolean): boolean {
  return useSyncExternalStore((onChange) => {
    listeners.add(onChange)
    return () => listeners.delete(onChange)
  }, read)
}

export const useDevMode = (): boolean => useFlag(isDevMode)

/** 👁️ "Ver como todos vão ver": still on the test profile, but with the locks, prices and tests of everyone. */
export function isSeenAsEveryone(): boolean {
  try {
    return isDevMode() && localStorage.getItem(AS_EVERYONE_KEY) === '1'
  } catch {
    return false
  }
}

export function setSeenAsEveryone(on: boolean): void {
  if (on) localStorage.setItem(AS_EVERYONE_KEY, '1')
  else localStorage.removeItem(AS_EVERYONE_KEY)
  listeners.forEach((l) => l())
}

export const useSeenAsEveryone = (): boolean => useFlag(isSeenAsEveryone)

/** The cheats: every lock lifted, the shop free and the answers shown. */
export const hasDevTools = (): boolean => isDevMode() && !isSeenAsEveryone()
export const useDevTools = (): boolean => useFlag(hasDevTools)
