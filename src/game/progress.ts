import type { City, Phase } from '../content/types.ts'
import type { BossAttempt, EnglishLevel, StudyCard, StudyDay } from '../db/db.ts'
import { addLight, countsForBoss } from '../study/scheduler.ts'
import { customsId, isLegEnd } from './customs.ts'

// The road trip: how far the learner has driven (Km), the fuel they have (⛽) and where each
// city of the route stands. Kept free of the database so it is easy to test.

/** Share of a city's (or pack's) words that must be at least yellow for its boss to show up. */
export const BOSS_READY_SHARE = 0.8
/** Share of a city's (or pack's) words that must be green (learned) too, so the reviews were done before the test. */
export const BOSS_GREEN_SHARE = 0.3

export interface BossGoalCounts {
  /** Words answered at least once (all of them must be). */
  seen: number
  /** Words yellow or green. */
  ready: number
  /** Words green alone. */
  green: number
}

/** Words needed to open a boss (city or shop pack): all seen, yellow or green in all, and green alone (rounded up). */
export function bossGoals(total: number): BossGoalCounts {
  // Rounded to 3 places first: 0.3 × 50 is 15.000000000000002 in floating point.
  const need = (share: number) => Math.ceil(Math.round(total * share * 1000) / 1000)
  return { seen: total, ready: need(BOSS_READY_SHARE), green: need(BOSS_GREEN_SHARE) }
}

/** Whether the counts right now meet all three goals. */
export const meetsBossGoals = (total: number, now: BossGoalCounts) => {
  const goals = bossGoals(total)
  return total > 0 && now.seen >= goals.seen && now.ready >= goals.ready && now.green >= goals.green
}

/** Where a boss stands against its goals (a city or a shop pack). */
export interface BossGoalsProgress {
  goals: BossGoalCounts
  seen: number
  learning: number
  learned: number
}

/** What is still missing for each goal, in words, leaving out the goals already met. */
export function missingGoals(p: BossGoalsProgress): string[] {
  const missing: string[] = []
  const unseen = p.goals.seen - p.seen
  const notReady = p.goals.ready - (p.learning + p.learned)
  const notGreen = p.goals.green - p.learned
  if (unseen > 0) missing.push(`ver ${unseen} ${unseen === 1 ? 'palavra' : 'palavras'} pela primeira vez`)
  if (notReady > 0) missing.push(`mais ${notReady} ${notReady === 1 ? 'amarela ou verde' : 'amarelas ou verdes'}`)
  if (notGreen > 0) missing.push(`mais ${notGreen} ${notGreen === 1 ? 'verde' : 'verdes'}`)
  return missing
}

/**
 * Km driven: every answer moves the motorhome (the same points the study screen gives, stored
 * as `xp` on each day). Km never goes down and sets the traveler's level.
 */
/** Km driven: every study day's km plus any bonus (placement tests passed). */
export const totalKm = (days: StudyDay[], bonus = 0) => days.reduce((sum, d) => sum + d.xp, bonus)

/** Fuel: each km fills 1 ⛽; spending it (bonus trips, looks, streak insurance) comes later. */
export const fuel = (km: number, spent = 0) => Math.max(0, km - spent)

/** Traveler level from Km: each level needs 100 km more than the one before (100, 300, 600…). */
export function levelOf(km: number): { level: number; kmIntoLevel: number; kmForNext: number } {
  let level = 1
  let need = 100
  let left = km
  while (left >= need) {
    left -= need
    level++
    need += 100
  }
  return { level, kmIntoLevel: left, kmForNext: need }
}

/** `open`: a city ahead that intermediate and advanced travelers can already study (the whole A1 leg). */
export type CityStatus = 'done' | 'current' | 'open' | 'ahead'

export interface CityProgress {
  city: City
  total: number
  discovering: number
  learning: number
  learned: number
  /** Words at least yellow (learning or learned), from 0 to 1. */
  share: number
  /** Words answered at least once. */
  seen: number
  /** Words needed to open the boss (see bossGoals). */
  goals: BossGoalCounts
  /** Both goals are met right now. */
  goalsMet: boolean
  /** The boss is open: goals met now, or met once before (remembered or already faced). It never closes again. */
  bossReady: boolean
  status: CityStatus
}

/**
 * Where every city stands: words by traffic-light color, boss readiness and route status.
 * `opened`: cities whose boss already opened once (Settings.openedBosses); a boss already faced counts too.
 */
export function routeProgress(cities: City[], phases: Phase[], cards: StudyCard[], bosses: BossAttempt[], level?: EnglishLevel, opened: readonly string[] = []): CityProgress[] {
  const openFromStart = openAtStart(cities, level)
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const beaten = new Set(bosses.filter((b) => b.passed).map((b) => b.phaseId))
  const openedBefore = new Set([...opened, ...bosses.map((b) => b.phaseId)])
  let currentFound = false
  return cities.map((city) => {
    const senses = phases.find((p) => p.id === city.phaseId)?.senses ?? []
    const counts = { discovering: 0, learning: 0, learned: 0 }
    let ready = 0
    for (const s of senses) {
      const card = bySense.get(s.id)
      if (card) addLight(counts, card.fsrs)
      if (card && countsForBoss(card.fsrs)) ready++
    }
    const seen = counts.discovering + counts.learning + counts.learned
    const total = senses.length
    const share = total ? ready / total : 0
    let status: CityStatus = 'ahead'
    if (beaten.has(city.phaseId)) status = 'done'
    else if (!currentFound) {
      status = 'current'
      currentFound = true
    } else if (openFromStart.has(city.phaseId)) status = 'open'
    // The leg's last city beaten but its customs not passed: the motorhome waits at the customs.
    if (status === 'done' && !currentFound && isLegEnd(city, cities) && !beaten.has(customsId(city.cefr))) currentFound = true
    const goals = bossGoals(total)
    const goalsMet = meetsBossGoals(total, { seen, ready, green: counts.learned })
    return { city, total, ...counts, seen, share, goals, goalsMet, bossReady: goalsMet || openedBefore.has(city.phaseId), status }
  })
}

/**
 * Phases whose new words can be studied: every city up to the current one. The next city opens
 * when its previous city's boss is beaten (and, at the end of a leg, its customs is passed).
 */
export function unlockedPhaseIds(cities: City[], bosses: BossAttempt[], level?: EnglishLevel): Set<string> {
  const beaten = new Set(bosses.filter((b) => b.passed).map((b) => b.phaseId))
  const open = openAtStart(cities, level)
  for (const city of cities) {
    open.add(city.phaseId)
    if (!beaten.has(city.phaseId)) break
    if (isLegEnd(city, cities) && !beaten.has(customsId(city.cefr))) break
  }
  return open
}

/** Levels that start with the whole A1 leg open: they can study any city of Brazil from day one. */
export const OPENS_A1: EnglishLevel[] = ['intermediate', 'advanced']

/** Cities open from the start for this level (the A1 leg for intermediate and advanced travelers). */
export function openAtStart(cities: City[], level?: EnglishLevel): Set<string> {
  return new Set(level && OPENS_A1.includes(level) ? cities.filter((c) => c.cefr === 'A1').map((c) => c.phaseId) : [])
}
