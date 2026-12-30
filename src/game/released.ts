import { isCityId } from '../language.ts'
import type { BossAttempt } from '../db/db.ts'

// A city skipped by a placement test is released, not beaten: the trip goes on past it (its row in
// the attempts table says `passed`, which is what opens the road and the parts of the panel), but
// its boss still waits, with no 🏆, no postcard and no gold until a real win.
// The 🛂 visa of the other English trip (game/trips.ts) releases the same way, its customs included.
// Kept free of React and of the database so it is easy to test.

/** The rows a placement test left on the cities it skipped (the oldest ones only share its time), and everything a 🛂 visa opened. */
function releaseRows(attempts: BossAttempt[]): Set<BossAttempt> {
  const placements = new Set(attempts.filter((a) => a.phaseId.startsWith('placement:')).map((a) => a.at.getTime()))
  return new Set(attempts.filter((a) => a.visa || (isCityId(a.phaseId) && (a.skipped || placements.has(a.at.getTime())))))
}

/** The attempts without the cities released by a placement test: what trophies, postcards and golds read. */
export function withoutReleases(attempts: BossAttempt[]): BossAttempt[] {
  const released = releaseRows(attempts)
  return released.size ? attempts.filter((a) => !released.has(a)) : attempts
}

/** Cities (and customs, by a visa) opened without a test whose boss was never really beaten. */
export function releasedCities(attempts: BossAttempt[]): Set<string> {
  const won = new Set(withoutReleases(attempts).filter((a) => a.passed).map((a) => a.phaseId))
  return new Set([...releaseRows(attempts)].map((a) => a.phaseId).filter((id) => !won.has(id)))
}

/** Whether a placement test already paid this city's ⛽ (beating its boss later pays no more). */
export const paidByPlacement = (phaseId: string, attempts: BossAttempt[]): boolean =>
  [...releaseRows(attempts)].some((a) => a.phaseId === phaseId && !a.visa)

/** Whether cities were skipped before 1.248, when they counted as beaten (the board explains the change). */
export const releasedByOldRule = (attempts: BossAttempt[]): boolean => {
  const cities = releasedCities(attempts)
  return [...releaseRows(attempts)].some((a) => !a.released && cities.has(a.phaseId))
}

/** Cities and customs opened by a 🛂 visa and not won since. */
export function openedByVisa(attempts: BossAttempt[]): Set<string> {
  const visas = new Set(attempts.filter((a) => a.visa).map((a) => a.phaseId))
  return visas.size ? new Set([...releasedCities(attempts)].filter((id) => visas.has(id))) : visas
}
