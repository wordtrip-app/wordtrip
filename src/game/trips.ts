import type { Cefr, City } from '../content/types.ts'
import type { BossAttempt } from '../db/db.ts'
import { isCityId, isEnglish, TRIP, type Trip } from '../language.ts'
import { travelerLeg } from './km.ts'
import { roadOf } from './road.ts'

// The two trips of the English course (🗽 Americas and 🎡 British world, language.ts) in the same
// progress. They have the same shape (12, 12, 26 and 30 cities, one customs per leg), so a boss of
// one trip has a twin on the other: `en:a1:05` ↔ `uk:a1:05`, `customs:A1` ↔ `customs:uk:A1`,
// `final:1` ↔ `final:uk:1`. The words, km, ⛽ and what opened are shared; cities, customs and
// trophies are not. The 🛂 visa opens on one trip the leg already finished on the other.
// Kept free of React and of the database so it is easy to test.

export const TRIPS: Record<Trip, { icon: string; name: string; to: string; about: string }> = {
  us: { icon: '🗽', name: 'Américas', to: 'Nova York', about: 'Da sua cidade até Nova York, passando pelo Brasil, pela América do Sul, pelo Caribe e pelos Estados Unidos. Inglês americano.' },
  uk: { icon: '🎡', name: 'Mundo britânico', to: 'Londres', about: 'Da sua cidade até Londres, passando pelo Caribe, pela Oceania, pela Ásia, pela África e pelas Ilhas Britânicas. Inglês britânico.' },
}
export const otherTrip = (trip: Trip = TRIP): Trip => (trip === 'us' ? 'uk' : 'us')

const CITY = /^(en|uk):([ab][12]:\d\d)$/
const CUSTOMS = /^customs:(uk:)?([AB][12])$/
const FINAL = /^final:(uk:)?(\d)$/

/** The trip a map boss (city, customs or Final Boss) belongs to; null for any other test. */
export function tripOf(id: string): Trip | null {
  if (!isEnglish) return null
  const city = CITY.exec(id)
  if (city) return city[1] === 'uk' ? 'uk' : 'us'
  const rest = CUSTOMS.exec(id) ?? FINAL.exec(id)
  return rest ? (rest[1] ? 'uk' : 'us') : null
}

/** The same map boss on the given trip (any other id comes back as it is). */
export function idOnTrip(id: string, trip: Trip): string {
  const uk = trip === 'uk'
  return id
    .replace(CITY, (_, _prefix, rest: string) => `${uk ? 'uk' : 'en'}:${rest}`)
    .replace(CUSTOMS, (_, _uk, cefr: string) => `customs:${uk ? 'uk:' : ''}${cefr}`)
    .replace(FINAL, (_, _uk, n: string) => `final:${uk ? 'uk:' : ''}${n}`)
}

/** What was done on the other trip, written as if it had been here: the same rules then read it. */
export const otherTripAttempts = (attempts: BossAttempt[]): BossAttempt[] =>
  attempts.filter((a) => tripOf(a.phaseId) === otherTrip()).map((a) => ({ ...a, phaseId: idOnTrip(a.phaseId, TRIP) }))

/** The progress seen from the other trip: its map bosses in place of this one's, and every other test as it is. */
export const asOtherTrip = (attempts: BossAttempt[]): BossAttempt[] =>
  [...attempts.filter((a) => tripOf(a.phaseId) === null), ...otherTripAttempts(attempts)]

/** Bosses and customs crossed on either trip, with this trip's ids: what opens the parts of the app. */
export function crossedOnEitherTrip(route: City[], attempts: BossAttempt[]): Set<string> {
  const here = roadOf(route, attempts).crossed
  const there = otherTripAttempts(attempts)
  return there.length ? new Set([...here, ...roadOf(route, there).crossed]) : here
}

/** The attempts of both trips with this trip's ids, for the dates of what opened. */
export const eitherTripAttempts = (attempts: BossAttempt[]): BossAttempt[] =>
  attempts.map((a) => (tripOf(a.phaseId) === otherTrip() ? { ...a, phaseId: idOnTrip(a.phaseId, TRIP) } : a))

/** The most advanced leg of the two trips: it sets the km of an answer and the shelves of the shop. */
export function furthestLeg(route: City[], attempts: BossAttempt[], at?: Date): Cefr {
  const here = travelerLeg(route, attempts, at)
  const there = otherTripAttempts(attempts)
  if (!there.length) return here
  const legs = route.map((c) => c.cefr)
  const other = travelerLeg(route, there, at)
  return legs.indexOf(other) > legs.indexOf(here) ? other : here
}

// ——— 🛂 The visa ———

/** Legs of each trip whose cities are ready: a visa is only offered for them. */
export const READY_LEGS: Record<Trip, Cefr[]> = { us: ['A1', 'A2', 'B1', 'B2'], uk: ['A1', 'A2', 'B1', 'B2'] }

/** The legs really left behind on `trip`: the customs passed (not by a visa) and the road open past it. */
function legsFinished(attempts: BossAttempt[], route: City[], trip: Trip): Set<Cefr> {
  const own = attempts.filter((a) => tripOf(a.phaseId) === trip)
  const customs = new Set(own.filter((a) => a.passed && !a.visa).map((a) => a.phaseId))
  const { stop, last } = roadOf(route, own.map((a) => ({ ...a, phaseId: idOnTrip(a.phaseId, TRIP) })))
  const legs = READY_LEGS.us
  const behind = stop.kind === 'end' ? legs : legs.slice(0, legs.indexOf(route[last].cefr))
  return new Set(behind.filter((cefr) => customs.has(idOnTrip(`customs:${cefr}`, trip))))
}

/**
 * The next visa the traveler can ask for on `trip`: the first leg still closed there that was
 * finished on the other trip (by the bosses or by a placement test). Null when there is none.
 */
export function visaOffer(attempts: BossAttempt[], route: City[], trip: Trip = TRIP): Cefr | null {
  if (!isEnglish) return null
  const passed = (id: string) => attempts.some((a) => a.passed && a.phaseId === id)
  const next = READY_LEGS.us.find((cefr) => !passed(idOnTrip(`customs:${cefr}`, trip)))
  return next && READY_LEGS[trip].includes(next) && legsFinished(attempts, route, otherTrip(trip)).has(next) ? next : null
}

/**
 * Visas whose leg is not finished on the other trip any more. It happens in the developer mode: the
 * map simulator goes past a customs, the visa is granted, and the simulator comes back.
 */
export function unearnedVisas(attempts: BossAttempt[], route: City[]): BossAttempt[] {
  const visas = attempts.filter((a) => a.visa)
  if (!visas.length) return []
  const finished = { us: legsFinished(attempts, route, 'us'), uk: legsFinished(attempts, route, 'uk') }
  return visas.filter((a) => {
    const trip = tripOf(a.phaseId)
    return trip !== null && !finished[otherTrip(trip)].has((isCityId(a.phaseId) ? a.phaseId.split(':')[1].toUpperCase() : a.phaseId.slice(-2)) as Cefr)
  })
}

/**
 * What a visa writes on `trip`: every city of the leg without its 🏆 and the customs open, as after a
 * placement test, but marked `visa`: no trophy, no km and no ⛽ (a real win pays them later).
 */
export function visaRows(cefr: Cefr, route: City[], attempts: BossAttempt[], at: Date, trip: Trip = TRIP): BossAttempt[] {
  const won = new Set(attempts.filter((a) => a.passed).map((a) => a.phaseId))
  const ids = [...route.filter((c) => c.cefr === cefr).map((c) => c.phaseId), `customs:${cefr}`].map((id) => idOnTrip(id, trip))
  return ids.filter((id) => !won.has(id)).map((phaseId) => ({ phaseId, at, correct: 0, total: 0, passed: true, skipped: true, released: true, visa: true }))
}
