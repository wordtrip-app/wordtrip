import type { City, Phase } from '../content/types.ts'
import type { BossAttempt, EnglishLevel, StudyCard, StudyDay } from '../db/db.ts'
import { addLight, countsForBoss } from '../study/scheduler.ts'
import { addFirm, type FirmCounts } from '../study/lights.ts'
import { releasedCities } from './released.ts'
import { roadOf } from './road.ts'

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

/**
 * `pending`: its boss gave only a 🥈 or 🥉: the trip went on, but the 🏆 still waits (see road.ts).
 * `open`: a city ahead that intermediate and advanced travelers can already study (the whole A1 leg).
 * `early`: a city ahead of the motorhome already open for study (see unlockedPhaseIds); its boss waits for the one before.
 * `released`: skipped by a placement test, behind the motorhome, with its boss still to beat, in any order.
 */
export type CityStatus = 'done' | 'pending' | 'released' | 'current' | 'open' | 'early' | 'ahead'

export interface CityProgress {
  city: City
  total: number
  discovering: number
  learning: number
  learned: number
  /** Firm yellow and green words (the fragile/firm tones of the bar when it is tapped). */
  firm: FirmCounts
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
  /** The motorhome's city only: the 🥉 city whose 🥈 this boss waits for. */
  blockedBy?: City
  /** Past what the last customs opened (the next leg, or the half a 🥈 left closed). */
  closed: boolean
}

/**
 * Where every city stands: words by traffic-light color, boss readiness and route status.
 * `opened`: cities whose boss already opened once (Settings.openedBosses); a boss already faced counts too.
 */
export function routeProgress(cities: City[], phases: Phase[], cards: StudyCard[], bosses: BossAttempt[], level?: EnglishLevel, opened: readonly string[] = []): CityProgress[] {
  const openFromStart = openAtStart(cities, level)
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const road = roadOf(cities, bosses)
  const { stop } = road
  const openedBefore = new Set([...opened, ...bosses.map((b) => b.phaseId)])
  const unlocked = unlockedPhaseIds(cities, bosses, level, { phases, cards })
  const released = releasedCities(bosses)
  return cities.map((city, index) => {
    const senses = phases.find((p) => p.id === city.phaseId)?.senses ?? []
    const counts = { discovering: 0, learning: 0, learned: 0 }
    const firm = { learning: 0, learned: 0 }
    let ready = 0
    for (const s of senses) {
      const card = bySense.get(s.id)
      if (card) addLight(counts, card.fsrs)
      if (card) addFirm(firm, card.fsrs)
      if (card && countsForBoss(card.fsrs)) ready++
    }
    const seen = counts.discovering + counts.learning + counts.learned
    const total = senses.length
    const share = total ? ready / total : 0
    let status: CityStatus = 'ahead'
    if (released.has(city.phaseId)) status = 'released'
    else if (road.medals.has(city.phaseId)) status = road.medals.get(city.phaseId) === '🏆' ? 'done' : 'pending'
    // At a customs, or at the half of a leg, no city is the current one: the motorhome waits there.
    else if (stop.kind === 'city' && stop.city.phaseId === city.phaseId) status = 'current'
    else if (openFromStart.has(city.phaseId)) status = 'open'
    else if (unlocked.has(city.phaseId)) status = 'early'
    const goals = bossGoals(total)
    const goalsMet = meetsBossGoals(total, { seen, ready, green: counts.learned })
    return { city, total, ...counts, firm, seen, share, goals, goalsMet, bossReady: goalsMet || openedBefore.has(city.phaseId), status, closed: index >= road.closedFrom, ...(status === 'current' && stop.kind === 'city' && stop.blockedBy ? { blockedBy: stop.blockedBy } : {}) }
  })
}

/** How many cities past the motorhome's can be open for study before their bosses. */
export const STUDY_AHEAD_LIMIT = 2

/** What a city needs for the next one to open for study: every word seen and 80% yellow or green (no green share). */
export function meetsStudyGoals(total: number, now: Pick<BossGoalCounts, 'seen' | 'ready'>): boolean {
  const goals = bossGoals(total)
  return total > 0 && now.seen >= goals.seen && now.ready >= goals.ready
}

/** The learner's words, so the cities ahead can open for study (left out, only bosses open cities). */
export interface StudyState {
  phases: Phase[]
  cards: StudyCard[]
}

/**
 * Phases whose new words can be studied: every city up to the current one. The next city opens
 * when its previous city's boss gives a medal (and, at the end of a leg, its customs opens the road, see road.ts).
 * With `study`, up to STUDY_AHEAD_LIMIT cities past the current one open too, each once the city
 * before it meets the study goals (a city already started stays open), so the traveler who learns
 * fast never runs out of new words while the green ones take their time. Their bosses wait in order,
 * and the cities ahead never cross into the next leg: those wait for the leg's customs.
 */
export function unlockedPhaseIds(cities: City[], bosses: BossAttempt[], level?: EnglishLevel, study?: StudyState): Set<string> {
  const open = openAtStart(cities, level)
  const { last, closedFrom } = roadOf(cities, bosses)
  for (const city of cities.slice(0, last + 1)) open.add(city.phaseId)
  if (!study) return open
  const bySense = new Map(study.cards.map((c) => [c.senseId, c]))
  const words = (city: City) => {
    const senses = study.phases.find((p) => p.id === city.phaseId)?.senses ?? []
    const cards = senses.map((s) => bySense.get(s.id)).filter((c) => c !== undefined)
    return { total: senses.length, seen: cards.length, ready: cards.filter((c) => countsForBoss(c.fsrs)).length }
  }
  for (let i = last + 1; i <= last + STUDY_AHEAD_LIMIT && i < closedFrom; i++) { // the cities past closedFrom wait for the 🛂 Aduana
    const before = words(cities[i - 1])
    if (!meetsStudyGoals(before.total, before) && words(cities[i]).seen === 0) break
    open.add(cities[i].phaseId)
  }
  return open
}

/** Levels that start with the whole A1 leg open: they can study any city of Brazil from day one. */
export const OPENS_A1: EnglishLevel[] = ['intermediate', 'advanced']

/** Cities open from the start for this level (the A1 leg for intermediate and advanced travelers). */
export function openAtStart(cities: City[], level?: EnglishLevel): Set<string> {
  return new Set(level && OPENS_A1.includes(level) ? cities.filter((c) => c.cefr === 'A1').map((c) => c.phaseId) : [])
}

/** What the first locked city past the open ones waits for to open for study. */
export interface StudyOpening {
  /** The city whose words must meet the study goals (every word seen, 80% yellow or green). */
  goalsOf: City
  /** The motorhome's city, whose boss must fall first when STUDY_AHEAD_LIMIT cities are already open ahead. */
  bossOf?: City
}

/** For the city at `index` (a locked one right after an open one), what opens it for study; null otherwise. */
export function studyOpening(progress: CityProgress[], index: number): StudyOpening | null {
  const p = progress[index]
  const before = progress[index - 1]
  if (!p || p.status !== 'ahead' || p.closed || !before || (before.status !== 'current' && before.status !== 'early')) return null
  const early = progress.filter((x) => x.status === 'early').length
  const current = progress.find((x) => x.status === 'current')
  return { goalsOf: before.city, bossOf: early >= STUDY_AHEAD_LIMIT ? current?.city : undefined }
}
