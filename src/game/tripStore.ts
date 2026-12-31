import { db, getSettings, type WordTripDB } from '../db/db.ts'
import type { Cefr } from '../content/types.ts'
import { cities } from '../content/index.ts'
import { isNewLook } from '../release.ts'
import { isEnglish, rememberTrip, TRIP, type Trip } from '../language.ts'
import { unearnedVisas, visaRows } from './trips.ts'

// Changing between the two English trips and asking for a 🛂 visa. The rules are in trips.ts.

/**
 * Opens the app on the other trip, which stays where it was left. Each trip keeps its accent; the
 * first time on the British one, the voice is British.
 */
export async function switchTrip(to: Trip): Promise<void> {
  if (to === TRIP) return
  const settings = await getSettings()
  const tripAccents = { ...settings.tripAccents, [TRIP]: settings.accent }
  await db.settings.put({ ...settings, trip: to, tripAccents, accent: tripAccents[to] ?? (to === 'uk' ? 'UK' : settings.accent) })
  if (!rememberTrip(to)) return
  window.location.hash = '#/'
  window.location.reload()
}

/** After a backup or a new test profile: the app opens on the trip the saved settings are on. */
export async function followSavedTrip(): Promise<void> {
  if (!isEnglish || !isNewLook() || !(await db.profile.get('me'))) return
  await dropUnearnedVisas()
  const saved = (await getSettings()).trip ?? 'us'
  if (saved !== TRIP && rememberTrip(saved)) window.location.reload()
}

/** Takes back the visas of legs that are not finished on the other trip (a simulated one that came back). */
export async function dropUnearnedVisas(from: WordTripDB = db): Promise<void> {
  if (!isEnglish) return
  await from.transaction('rw', from.bossAttempts, async () => {
    await from.bossAttempts.bulkDelete(unearnedVisas(await from.bossAttempts.toArray(), cities).map((a) => a.id!))
  })
}

/** Opens the leg on that trip: its cities wait for their 🏆 and the motorhome goes to the next leg. */
export async function grantVisa(cefr: Cefr, trip: Trip): Promise<void> {
  await db.transaction('rw', db.bossAttempts, async () => {
    await db.bossAttempts.bulkAdd(visaRows(cefr, cities, await db.bossAttempts.toArray(), new Date(), trip))
  })
}

/** "Agora não": the board and the customs stop offering this visa; Ajustes still has it. */
export async function postponeVisa(cefr: Cefr, trip: Trip): Promise<void> {
  const settings = await getSettings()
  await db.settings.put({ ...settings, visasLater: [...new Set([...(settings.visasLater ?? []), visaKey(cefr, trip)])] })
}

export const visaKey = (cefr: Cefr, trip: Trip) => `${trip}:${cefr}`
