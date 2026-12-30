import { isCityId } from '../language.ts'
import type { BossAttempt } from '../db/db.ts'
import { isCustomsId } from './customs.ts'
import { finalFuel } from './finalBoss.ts'
import { placementBonus, placementPerfectFuel } from './placement.ts'

// What a city boss pays besides its postcard: ⛽ only (km measure study alone) for the first
// win, more at the customs (🛂 Aduana) that closes each leg, and a little extra for a perfect score on the very first try.
// Derived from the saved attempts, so nothing new is stored.

export const BOSS_FUEL = { city: 50, customs: 200 }
export const PERFECT_FIRST_TRY_FUEL = 25

/** ⛽ a boss pays on its first win. */
export const bossFuelFor = (phaseId: string) => (isCustomsId(phaseId) ? BOSS_FUEL.customs : BOSS_FUEL.city)

/** A city boss or a customs: the tests that pay ⛽ and the perfect-first-try extra. */
const paysFuel = (id: string) => isCityId(id) || isCustomsId(id)

/** ⛽ from every city boss and customs beaten (counted once each). */
export function bossFuel(attempts: BossAttempt[]): number {
  const won = new Set(attempts.filter((a) => a.passed && !a.visa && paysFuel(a.phaseId)).map((a) => a.phaseId))
  return [...won].reduce((sum, id) => sum + bossFuelFor(id), 0)
}

/** Whether the first try of this boss was a perfect win (it pays the extra fuel). */
export function perfectFirstTry(phaseId: string, attempts: BossAttempt[]): boolean {
  const first = attempts.filter((a) => a.phaseId === phaseId && !a.visa).sort((a, b) => +a.at - +b.at)[0]
  return !!first && first.passed && first.correct === first.total
}

/** Extra ⛽ (not km) from perfect first tries at city bosses and customs. */
export function perfectFuel(attempts: BossAttempt[]): number {
  const ids = new Set(attempts.filter((a) => paysFuel(a.phaseId)).map((a) => a.phaseId))
  return [...ids].filter((id) => perfectFirstTry(id, attempts)).length * PERFECT_FIRST_TRY_FUEL
}

/** All bonus km of the trip: the legs skipped by placement steps (bosses pay ⛽ only). */
export const bonusKm = (attempts: BossAttempt[]) => placementBonus(attempts)

/** ⛽ from tests that is not km: bosses beaten (the Final Boss's 🏆 too) and perfect scores. */
export const testFuel = (attempts: BossAttempt[]) => bossFuel(attempts) + perfectFuel(attempts) + placementPerfectFuel(attempts) + finalFuel(attempts)
