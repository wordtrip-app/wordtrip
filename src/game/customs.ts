import type { Cefr, City, Phase, Sense } from '../content/types.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'

// The customs (🛂 Aduana) at the end of each leg: after the boss of the leg's last city, a written
// test with words from every city of the leg. Passing it crosses into the next leg and upgrades
// the motorhome. It is not a city, so it stays out of the city counts ("🏆 12 de 12").
// Kept free of React and of the database so it is easy to test.

export const CUSTOMS_QUESTIONS = 50

/** Id of a leg's customs in the attempts table (stable: saved progress points to it). */
export const customsId = (cefr: Cefr) => `customs:${cefr}`

export const isCustomsId = (id: string) => id.startsWith('customs:')

/** The level of a customs id, such as "A1" for "customs:A1". */
export const cefrOfCustoms = (id: string) => id.slice('customs:'.length) as Cefr

/** Whether this city closes its leg (the next city of the route is from another level, or there is none). */
export const isLegEnd = (city: City, route: City[]) => {
  const i = route.findIndex((c) => c.phaseId === city.phaseId)
  return i >= 0 && route[i + 1]?.cefr !== city.cefr
}

/** The levels whose customs was passed. */
export const customsPassed = (attempts: BossAttempt[]): Set<Cefr> =>
  new Set(attempts.filter((a) => a.passed && isCustomsId(a.phaseId)).map((a) => cefrOfCustoms(a.phaseId)))

export type CustomsStatus = 'ahead' | 'current' | 'done'

/** Locked until the boss of the leg's last city is beaten; done once the customs test is passed. */
export function customsStatus(leg: City[], attempts: BossAttempt[]): CustomsStatus {
  const beaten = new Set(attempts.filter((a) => a.passed).map((a) => a.phaseId))
  const last = leg[leg.length - 1]
  if (!last) return 'ahead'
  if (beaten.has(customsId(last.cefr))) return 'done'
  return beaten.has(last.phaseId) ? 'current' : 'ahead'
}

/** The leg whose customs is open and not passed yet (the motorhome waits in its line), if any. */
export function pendingCustoms(route: City[], attempts: BossAttempt[]): Cefr | null {
  const levels = [...new Set(route.map((c) => c.cefr))]
  return levels.find((cefr) => customsStatus(route.filter((c) => c.cefr === cefr), attempts) === 'current') ?? null
}

/** Words the customs asks about: the words of every city of the leg already studied. */
export function customsPool(leg: City[], phases: Phase[], cards: Pick<StudyCard, 'senseId'>[]): Sense[] {
  const studied = new Set(cards.map((c) => c.senseId))
  const ids = new Set(leg.map((c) => c.phaseId))
  return phases.filter((p) => ids.has(p.id)).flatMap((p) => p.senses).filter((s) => studied.has(s.id))
}
