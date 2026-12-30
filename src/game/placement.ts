import { cities } from '../content/index.ts'
import type { City, Phase } from '../content/types.ts'
import { legKm } from './km.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'
import { Rating } from 'ts-fsrs'
import { answeredToday, applyKnownShortcut, applyReview, applySuperEasy, newStudyCard, UNTYPED_MAX_DAYS } from '../study/scheduler.ts'
import { isSkipped } from '../study/skipped.ts'
import { customsId } from './customs.ts'

// Prova de nivelamento: for intermediate and advanced travelers, a test over a whole leg, with two
// tries in total. Passing opens every city of the leg (their bosses still wait, see released.ts) and passes its customs. It comes in steps, one per leg:
// A1 (opens A2), then A2 (opens B1). B1 joins when its leg is complete.

export type PlacementLeg = 'A1' | 'A2'
/** The legs with a placement test, in order. */
export const PLACEMENT_LEGS: PlacementLeg[] = ['A1', 'A2']
export const placementId = (leg: PlacementLeg) => `placement:${leg}`
export const PLACEMENT_ID = placementId('A1')
export const PLACEMENT_QUESTIONS = 50
/**
 * Hours to wait before each try after the first: the second comes right away, then the tries
 * spread out (1 day, 1 week, 1 month), so there is time to study on the map in between.
 */
export const PLACEMENT_WAITS_HOURS = [0, 24, 24 * 7, 24 * 30]
export const PLACEMENT_TRIES = PLACEMENT_WAITS_HOURS.length + 1

/**
 * Km (and ⛽) won by passing each step: the estimated km of the leg it skips, so the traveler
 * lands where an average student would be. A perfect score adds a share of it as ⛽ only.
 */
export const PLACEMENT_BONUS: Record<PlacementLeg, number> = { A1: legKm('A1', cities), A2: legKm('A2', cities) }
export const PERFECT_BONUS_SHARE = 0.1

/** The extra ⛽ for a perfect score on a step. */
export const placementPerfectFuelFor = (leg: PlacementLeg) => Math.round(PLACEMENT_BONUS[leg] * PERFECT_BONUS_SHARE)

const passedSteps = (attempts: BossAttempt[]) =>
  PLACEMENT_LEGS.flatMap((leg) => {
    const pass = attempts.find((a) => a.phaseId === placementId(leg) && a.passed)
    return pass ? [{ leg, perfect: pass.correct === pass.total }] : []
  })

/** Bonus km (and ⛽) from every placement step passed so far. */
export const placementBonus = (attempts: BossAttempt[]) => passedSteps(attempts).reduce((sum, { leg }) => sum + PLACEMENT_BONUS[leg], 0)

/** Extra ⛽ (not km) from perfect placement steps. */
export const placementPerfectFuel = (attempts: BossAttempt[]) =>
  passedSteps(attempts).reduce((sum, { leg, perfect }) => sum + (perfect ? placementPerfectFuelFor(leg) : 0), 0)

export function placementState(attempts: BossAttempt[], id = PLACEMENT_ID): 'open' | 'passed' | 'used-up' {
  const mine = attempts.filter((a) => a.phaseId === id)
  if (mine.some((a) => a.passed)) return 'passed'
  return mine.length >= PLACEMENT_TRIES ? 'used-up' : 'open'
}

/** When the next try can start (now for the first one), or null when no try is left. */
export function placementNextTry(attempts: BossAttempt[], now: Date, id = PLACEMENT_ID): Date | null {
  if (placementState(attempts, id) !== 'open') return null
  const mine = attempts.filter((a) => a.phaseId === id)
  if (mine.length === 0) return now
  const last = Math.max(...mine.map((a) => a.at.getTime()))
  const at = new Date(last + PLACEMENT_WAITS_HOURS[mine.length - 1] * 3600_000)
  return at > now ? at : now
}

/** Plain words for a wait: "na hora", "daqui a 24 horas", "daqui a 1 semana", "daqui a 1 mês". */
export function waitLabel(hours: number) {
  if (hours === 0) return 'na hora'
  if (hours < 24 * 7) return `daqui a ${hours} horas`
  if (hours < 24 * 30) return `daqui a ${hours / 24 / 7} semana`
  return `daqui a ${hours / 24 / 30} mês`
}

/**
 * The step to take now: the first leg not finished yet (its customs not passed; on the other English trip, a leg already
 * skipped by its test asks for the 🛂 visa instead), or null when
 * every leg with a placement test is behind. Its tries may already be used up.
 */
export function currentPlacementLeg(attempts: BossAttempt[]): PlacementLeg | null {
  const beaten = new Set(attempts.filter((a) => a.passed).map((a) => a.phaseId))
  return PLACEMENT_LEGS.find((leg) => !beaten.has(customsId(leg)) && !beaten.has(placementId(leg))) ?? null
}

/** The words asked in the test, as the result needs them. */
export interface PlacementAnswer { senseId: string; right: boolean }

/** Days until the words answered right come back: spread wider than a plain Super Fácil, so two tests in a row don't pile up. */
export const PLACEMENT_RIGHT_DAYS = { min: 21, max: 60 } as const
/** New words answered wrong that come back each day, the first ones today; two tests in a row share the days. */
export const PLACEMENT_WRONG_PER_DAY = 3

const DAY = 86_400_000
/** Calendar days from one moment to another (reviews are due on a day, not at an hour). */
const daysBetween = (from: Date, to: Date) => Math.round((new Date(to).setHours(0, 0, 0, 0) - new Date(from).setHours(0, 0, 0, 0)) / DAY)

/**
 * After passing, the cards of the words asked: right = Super Fácil (🟢), wrong = Errei (🔴). A word
 * already studied keeps its history: a right answer never brings its next review closer, and
 * doesn't count if the word was already answered today (as in any session).
 */
export function askedCards(answers: PlacementAnswer[], existing: StudyCard[], now: Date, rng: () => number = Math.random): StudyCard[] {
  const byId = new Map(existing.filter((c) => !isSkipped(c)).map((c) => [c.senseId, c]))
  // How many of these words each day already has (from a test passed just before).
  const taken = new Map<number, number>()
  const take = (day: number) => taken.set(day, (taken.get(day) ?? 0) + 1)
  for (const { fsrs } of existing) if (fsrs.missed && fsrs.reps <= 1) take(Math.max(0, daysBetween(now, fsrs.due)))
  return answers.map(({ senseId, right }) => {
    const known = byId.get(senseId)
    const card = known ?? newStudyCard(senseId, 'route', now)
    if (right) {
      if (known && answeredToday(known.fsrs, now)) return known
      const next = applySuperEasy(card, now, rng, PLACEMENT_RIGHT_DAYS)
      return known && known.fsrs.due > next.fsrs.due ? known : next
    }
    const missed = applyReview(card, Rating.Again, 0, false, now)
    if (known) return missed
    let day = 0
    while ((taken.get(day) ?? 0) >= PLACEMENT_WRONG_PER_DAY) day++
    take(day)
    return { ...missed, fsrs: { ...missed.fsrs, due: new Date(missed.fsrs.due.getTime() + day * DAY) } }
  })
}

/**
 * After passing: the leg's words neither studied nor asked enter as yellow cards and wait in the
 * line of the skipped words (study/skipped.ts). `existing` includes the cards of the words asked.
 */
export function skippedCards(leg: City[], phases: Phase[], existing: StudyCard[], now: Date): StudyCard[] {
  const seen = new Set(existing.map((c) => c.senseId))
  const ids = new Set(leg.map((c) => c.phaseId))
  return phases
    .filter((p) => ids.has(p.id))
    .flatMap((p) => p.senses)
    .filter((s) => !seen.has(s.id))
    .map((s) => {
      const card = applyKnownShortcut(newStudyCard(s.id, 'side-trip', now), now)
      // Kept yellow (under 21 days) so skipped words never count as learned until really answered.
      return { ...card, fsrs: { ...card.fsrs, scheduled_days: Math.min(card.fsrs.scheduled_days, UNTYPED_MAX_DAYS) } }
    })
}

/** The rows a passed test leaves on the map: its cities released (no 🏆) and its customs passed, with the test's score. */
export function placementRows(leg: PlacementLeg, cities: City[], correct: number, total: number, at: Date): BossAttempt[] {
  return [...cities.map((c) => c.phaseId), customsId(leg)].map((phaseId) => ({ phaseId, at, correct, total, passed: true, skipped: true, released: true }))
}
