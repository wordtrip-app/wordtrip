import type { City } from '../content/types.ts'
import type { BossAttempt } from '../db/db.ts'
import { customsId, isCustomsId, isLegEnd } from './customs.ts'
import { FINAL_ROUNDS, finalRoundId, isFinalId } from './finalBoss.ts'
import { featuresOpenedBy } from './features.ts'
import { otherTrip, tripOf } from './trips.ts'
import type { NoticeMemory } from './notices.ts'

// 🧪 The trip simulator of the developer mode: pretends the first N bosses of the route (cities, the
// customs between legs and the Final Boss) are beaten. Pure rules; db/devSimulation.ts applies them
// to the test profile, so every screen (locks, roteiro, notices, album) reads the simulated trip.

export interface SimStop {
  /** The test beaten at this stop, as saved in the attempts table (the Final Boss has two rounds). */
  ids: string[]
  label: string
  /** City number, for the stops that are a city boss. */
  city?: number
}

/** Every boss in the order the trip meets them: 80 cities, 4 customs and the Final Boss. */
export function simStops(route: City[]): SimStop[] {
  const stops: SimStop[] = []
  for (const city of route) {
    stops.push({ ids: [city.phaseId], label: `${city.number}. ${city.name}`, city: city.number })
    if (isLegEnd(city, route)) stops.push({ ids: [customsId(city.cefr)], label: `🛂 Aduana do ${city.cefr}` })
  }
  stops.push({ ids: FINAL_ROUNDS.map((r) => finalRoundId(r.n)), label: 'Chefão Final' })
  return stops
}

/** How many stops, from the first, are beaten in a row: where the real trip is on the slider. */
export function stopsBeaten(stops: SimStop[], attempts: BossAttempt[]): number {
  const beaten = new Set(attempts.filter((a) => a.passed).map((a) => a.phaseId))
  const open = stops.findIndex((s) => !s.ids.every((id) => beaten.has(id)))
  return open < 0 ? stops.length : open
}

/** How many city bosses the first `count` stops hold (the number typed in the simulator). */
export const citiesAt = (stops: SimStop[], count: number): number => stops.slice(0, count).filter((s) => s.city !== undefined).length

/** The stop right after beating city `n` (0 = nothing beaten), with a customs after it still ahead. */
export const stopAfterCity = (stops: SimStop[], n: number): number => stops.findIndex((s) => s.city === n) + 1

/** Whether the simulator stands in for this attempt (the CNH, packs and placement stay as they are). */
export const isMapAttempt = (attempt: BossAttempt, route: City[]): boolean =>
  ((isCustomsId(attempt.phaseId) || isFinalId(attempt.phaseId)) && tripOf(attempt.phaseId) !== otherTrip()) || route.some((c) => c.phaseId === attempt.phaseId)

const DAY = 86_400_000

/** The wins of the first `count` stops, one a day, the last one now. Marked `simulated`: they are not real scores. */
export function simulatedAttempts(stops: SimStop[], count: number, now: Date): BossAttempt[] {
  return stops.slice(0, count).flatMap((stop, i) =>
    stop.ids.map((phaseId) => ({ phaseId, at: new Date(now.getTime() - (count - 1 - i) * DAY), correct: 8, total: 10, passed: true, simulated: true })))
}

/** Notices about the map's bosses, shown again at each simulated stop. */
const MAP_NOTICES = ['map-reveal:', 'boss:', 'customs:', 'study:', 'part:']

/**
 * The board's memory as if the last simulated boss had just been beaten: its notices come up unread,
 * and the parts opened by the bosses before it count as already read.
 */
export function simulatedNotices(memory: NoticeMemory, stops: SimStop[], count: number, now: Date): NoticeMemory {
  const next = Object.fromEntries(Object.entries(memory).filter(([id]) => !MAP_NOTICES.some((p) => id.startsWith(p))))
  for (const id of stops.slice(0, Math.max(0, count - 1)).flatMap((s) => s.ids)) {
    for (const f of featuresOpenedBy(id)) next[`part:${f.id}`] = { okAt: now.toISOString(), times: 1 }
  }
  return next
}
