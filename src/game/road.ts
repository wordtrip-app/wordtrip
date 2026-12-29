import type { Cefr, City } from '../content/types.ts'
import type { BossAttempt } from '../db/db.ts'
import { customsId } from './customs.ts'
import { BRONZE_FROM, PASS_FROM, SILVER_FROM, tryPct } from './testStats.ts'

// How far the motorhome can go with the medals won. 🏆 (70%) beats a boss. Below it the trip still
// moves inside the leg: 🥈 (50%) opens the next boss; 🥉 (30%) opens the next one too, but the trip
// stops two cities later (or right after a second 🥉 in a row) until that 🥉 becomes a 🥈. The next leg asks for 🏆 in every city: with
// a 🏆 at the customs it opens whole, with a 🥈 only up to its half.
// Kept free of React and of the database so it is easy to test.

export type BossMedal = '🏆' | '🥈' | '🥉'

/** Cities past a 🥉 the trip can go before it asks for the 🥈. */
export const BRONZE_REACH = 2

/** What a 🥉 allows, in the words the traveler reads everywhere. */
export const BRONZE_RULE = `Com bronze você avança no máximo ${BRONZE_REACH} cidades. Depois, volte e chegue à prata.`

/** Right answers a medal asks for, in a test of `total` questions. */
export const marksFor = (from: number, total: number) => Math.ceil((total * from) / 100)

/** The medal of one finished try; null below 🥉 or when it was left in the middle. */
export function tryMedal(a: Pick<BossAttempt, 'correct' | 'total' | 'passed' | 'unfinished'>): BossMedal | null {
  if (a.passed) return '🏆'
  if (a.unfinished) return null
  const pct = tryPct(a.correct, a.total)
  return pct >= SILVER_FROM ? '🥈' : pct >= BRONZE_FROM ? '🥉' : null
}

const RANK: Record<BossMedal, number> = { '🏆': 3, '🥈': 2, '🥉': 1 }

/** The best medal of every test tried (a city released by a placement test counts as 🏆 for the road). */
export function bossMedals(attempts: BossAttempt[]): Map<string, BossMedal> {
  const best = new Map<string, BossMedal>()
  for (const a of attempts) {
    const medal = tryMedal(a)
    const before = best.get(a.phaseId)
    if (medal && (!before || RANK[medal] > RANK[before])) best.set(a.phaseId, medal)
  }
  return best
}

/** Where the motorhome is waiting. */
export type RoadStop =
  /** At a city; with `blockedBy`, its boss waits for the 🥈 in that 🥉 city. */
  | { kind: 'city'; city: City; blockedBy?: City }
  /** In the line of a leg's customs; `missing` are the leg's cities still without 🏆. */
  | { kind: 'customs'; cefr: Cefr; blockedBy?: City; missing: City[] }
  /** Past half of a leg opened by a 🥈 at the customs `cefr` of the leg before. */
  | { kind: 'half'; after: City; cefr: Cefr }
  | { kind: 'end' }

export interface Road {
  stop: RoadStop
  /** Index in the route of the last city the motorhome reached. */
  last: number
  /** Index of the first city closed for now, study included (the next leg, or its second half). */
  closedFrom: number
  medals: Map<string, BossMedal>
  /** Bosses and customs that opened what they open: every city with a medal and the customs crossed. */
  crossed: Set<string>
}

/** The last city of a leg that opens with only a 🥈 at the customs before it (cities 18, 37 and 65). */
export const halfOf = (leg: City[]): City => leg[Math.floor(leg.length / 2) - 1]

/** The 🥉 city that keeps the boss at `index` of the leg closed, if any. */
function blocker(leg: City[], index: number, medals: Map<string, BossMedal>): City | undefined {
  const bronze = (i: number) => i >= 0 && medals.get(leg[i].phaseId) === '🥉'
  return leg.slice(0, index).find((_, i) => bronze(i) && (index - i > BRONZE_REACH || (index - i === BRONZE_REACH && bronze(i + 1))))
}

/** Drives the route with the medals won so far, until something stops the motorhome. */
export function roadOf(route: City[], attempts: BossAttempt[]): Road {
  const medals = bossMedals(attempts)
  const crossed = new Set([...medals].filter(([id, medal]) => medal === '🏆' || route.some((c) => c.phaseId === id)).map(([id]) => id))
  const levels = [...new Set(route.map((c) => c.cefr))]
  let first = 0
  let halfOnly = false
  for (const [n, cefr] of levels.entries()) {
    const leg = route.filter((c) => c.cefr === cefr)
    const open = halfOnly ? leg.indexOf(halfOf(leg)) + 1 : leg.length
    const closedFrom = first + open
    const waiting = leg.slice(0, open).findIndex((c) => !medals.has(c.phaseId))
    if (waiting >= 0) return { stop: { kind: 'city', city: leg[waiting], blockedBy: blocker(leg, waiting, medals) }, last: first + waiting, closedFrom, medals, crossed }
    if (halfOnly) return { stop: { kind: 'half', after: leg[open - 1], cefr: levels[n - 1] }, last: closedFrom - 1, closedFrom, medals, crossed }
    const missing = leg.filter((c) => medals.get(c.phaseId) !== '🏆')
    const stamp = medals.get(customsId(cefr))
    halfOnly = stamp === '🥈' && n < levels.length - 1
    if (missing.length > 0 || (stamp !== '🏆' && !halfOnly)) {
      return { stop: { kind: 'customs', cefr, blockedBy: blocker(leg, leg.length, medals), missing }, last: closedFrom - 1, closedFrom, medals, crossed }
    }
    crossed.add(customsId(cefr))
    first = closedFrom
  }
  return { stop: { kind: 'end' }, last: route.length - 1, closedFrom: route.length, medals, crossed }
}

/** Cities behind the motorhome (or tried out of order) still without the 🏆, in route order. */
export const pendingCities = (route: City[], road: Road): City[] =>
  route.filter((c) => road.medals.has(c.phaseId) && road.medals.get(c.phaseId) !== '🏆')

/** The leg whose customs the motorhome waits at, if any. */
export function waitingCustoms(route: City[], attempts: BossAttempt[]): Cefr | null {
  const { stop } = roadOf(route, attempts)
  return stop.kind === 'customs' ? stop.cefr : null
}

/** Whether a 🥉 behind keeps this boss (a city or a customs) closed, and which city it is. */
export function blockedBy(id: string, route: City[], attempts: BossAttempt[]): City | undefined {
  const { stop } = roadOf(route, attempts)
  if (stop.kind === 'city') return stop.city.phaseId === id ? stop.blockedBy : undefined
  return stop.kind === 'customs' && customsId(stop.cefr) === id ? stop.blockedBy : undefined
}

export type CustomsStatus = 'ahead' | 'current' | 'done'

/** Locked until the boss of the leg's last city gives a medal; done once the customs test is passed (🏆). */
export function customsStatus(leg: City[], attempts: BossAttempt[]): CustomsStatus {
  const medals = bossMedals(attempts)
  const last = leg[leg.length - 1]
  if (!last) return 'ahead'
  if (medals.get(customsId(last.cefr)) === '🏆') return 'done'
  return medals.has(last.phaseId) ? 'current' : 'ahead'
}

/** The levels whose customs is behind: passed, or crossed with a 🥈 that opened half of the next leg. */
export const customsCrossed = (route: City[], attempts: BossAttempt[]): Set<Cefr> => {
  const { crossed } = roadOf(route, attempts)
  return new Set(route.map((c) => c.cefr).filter((cefr) => crossed.has(customsId(cefr))))
}

/** "🥈 60% · o 🏆 pede 70%": the best score of a boss still without the 🏆 and the next medal's. */
export const nextMedalText = (medal: BossMedal, pct: number): string =>
  medal === '🥉' ? `🥉 ${pct}% · o 🥈 pede ${SILVER_FROM}%` : `🥈 ${pct}% · o 🏆 pede ${PASS_FROM}%`

/** "Tikal, Tulum e Vancouver", or the first ones "e mais N" when the list is long. */
export function cityNames(cities: City[], max = 4): string {
  const names = cities.map((c) => c.name)
  if (names.length > max) return `${names.slice(0, max - 1).join(', ')} e mais ${names.length - max + 1}`
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}` : names[0] ?? ''
}
