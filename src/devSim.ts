import { useSyncExternalStore } from 'react'
import { isDevMode, useDevTools } from './dev.ts'
import { byTrip, LANGUAGE } from './language.ts'
import type { BossAttempt } from './db/db.ts'
import type { NoticeMemory } from './game/notices.ts'

// Whether the 🧪 map simulator is on, and the test profile's own progress put aside while it is.
// Kept in this browser, like the developer mode, so the simulation goes on across screens and
// reloads. The simulated bosses themselves are written by db/devSimulation.ts.

// Each language has its own test profile, and each trip of the English course its own bosses.
const OF_LANGUAGE = LANGUAGE === 'en' ? byTrip('', '.uk') : `.${LANGUAGE}`
const STOP_KEY = `wordtrip.devSim.stop${OF_LANGUAGE}`
const SAVED_KEY = `wordtrip.devSim.saved${OF_LANGUAGE}`
const listeners = new Set<() => void>()

/** What the simulator replaced, to put back when it ends. */
export interface SavedProgress { attempts: BossAttempt[]; notices?: NoticeMemory }

/** How many bosses are being simulated; null when the simulator is off. */
export function simulatedStop(): number | null {
  if (!isDevMode()) return null
  const value = localStorage.getItem(STOP_KEY)
  return value === null ? null : Number(value)
}

export function savedProgress(): SavedProgress | null {
  const text = localStorage.getItem(SAVED_KEY)
  if (!text) return null
  const saved = JSON.parse(text) as SavedProgress
  return { ...saved, attempts: saved.attempts.map((a) => ({ ...a, at: new Date(a.at) })) }
}

export const saveProgress = (saved: SavedProgress) => localStorage.setItem(SAVED_KEY, JSON.stringify(saved))

export function setSimulatedStop(stop: number): void {
  localStorage.setItem(STOP_KEY, String(stop))
  listeners.forEach((l) => l())
}

/** Forgets the simulation without putting anything back (it ended, or the profile was replaced). */
export function forgetSimulation(): void {
  try {
    localStorage.removeItem(STOP_KEY)
    localStorage.removeItem(SAVED_KEY)
  } catch {
    // Storage blocked: there was no simulation to forget.
  }
  listeners.forEach((l) => l())
}

export function useSimulatedStop(): number | null {
  return useSyncExternalStore((onChange) => {
    listeners.add(onChange)
    return () => listeners.delete(onChange)
  }, simulatedStop)
}

/**
 * Whether the panel parts are all open for testing: in developer mode, except while simulating a
 * point of the trip or seeing the app as everyone will, when the locks show as the traveler will see them there.
 */
export function useAllPartsOpen(): boolean {
  const tools = useDevTools()
  const stop = useSimulatedStop()
  return tools && stop === null
}
