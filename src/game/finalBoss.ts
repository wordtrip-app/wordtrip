import { byTrip } from '../language.ts'
import type { Cefr, Phase, Sense } from '../content/types.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'
import { addLight, countsForBoss } from '../study/scheduler.ts'
import { localDate } from '../study/session.ts'
import { makeBossQuestions, type BossQuestion } from './boss.ts'
import { customsId } from './customs.ts'
import { meetsBossGoals, type BossGoalCounts } from './progress.ts'
import { bestPct } from './testStats.ts'

// 🏆 The Final Boss (Uncle Sam, the United States): after the B2 customs, the written test of the
// whole trip, in two rounds of 100 questions. Round 1 asks 50 A1 + 50 A2 words, round 2 50 B1 + 50
// B2, mixed together. Each round has its own medal (🥉🥈🥇); the 🏆 needs 70% in both.
// Kept free of React and of the database so it is easy to test.

export interface FinalRound {
  n: 1 | 2
  levels: [Cefr, Cefr]
}

export const FINAL_ROUNDS: FinalRound[] = [
  { n: 1, levels: ['A1', 'A2'] },
  { n: 2, levels: ['B1', 'B2'] },
]

/** Questions from each level of a round (two levels: 100 questions). */
export const FINAL_PER_LEVEL = 50
/** Best score (%) in round 1 that opens round 2. */
export const FINAL_ROUND2_FROM = 50
/** Tries a round allows per day while its best score is below silver. */
export const FINAL_TRIES_PER_DAY = 2
/** Best score (%) from which tries are free (🥈 silver). */
export const FINAL_FREE_FROM = 50
/** Hours a paused try can be resumed, and hours a word asked in a try stays out of new tries. */
export const FINAL_LOCK_HOURS = 24
/** ⛽ for the 🏆, on the first time both rounds are won. */
export const FINAL_FUEL = 1000

/** Id of a round in the attempts table (stable: saved progress points to it); the British trip has its own Final Boss (`final:uk:1`). */
export const finalRoundId = (n: FinalRound['n']) => `final:${byTrip('', 'uk:')}${n}`

export const isFinalId = (id: string) => id.startsWith('final:')

const HOUR = 3600_000
const mine = (n: FinalRound['n'], attempts: BossAttempt[]) =>
  attempts.filter((a) => a.phaseId === finalRoundId(n)).sort((a, b) => a.at.getTime() - b.at.getTime())

/** The Final Boss shows up (on the map and on its screen) once the B2 customs is passed. */
export const finalReached = (attempts: BossAttempt[]) => attempts.some((a) => a.passed && a.phaseId === customsId('B2'))

/** The 🏆: both rounds won (70% or more), in any order of tries. */
export const finalTrophy = (attempts: BossAttempt[]) => FINAL_ROUNDS.every((r) => attempts.some((a) => a.passed && a.phaseId === finalRoundId(r.n)))

/** When the 🏆 was won: the first win of the round won last (for the Mural). */
export function finalTrophyAt(attempts: BossAttempt[]): Date | undefined {
  if (!finalTrophy(attempts)) return undefined
  const firstWins = FINAL_ROUNDS.map((r) => Math.min(...attempts.filter((a) => a.passed && a.phaseId === finalRoundId(r.n)).map((a) => a.at.getTime())))
  return new Date(Math.max(...firstWins))
}

/** ⛽ of the Final Boss: paid once, when the 🏆 is won. */
export const finalFuel = (attempts: BossAttempt[]) => (finalTrophy(attempts) ? FINAL_FUEL : 0)

/** Best score (%) of a round, or undefined if never tried. A paused try has no score yet: showing its first half would spoil the result. */
export const roundBest = (n: FinalRound['n'], attempts: BossAttempt[]) => bestPct(finalRoundId(n), attempts.filter((a) => !(a.unfinished && a.paused)))

/** The words of a round's levels, studied or not. */
export function roundSenses(round: FinalRound, phases: Phase[], cefrOf: Map<string, Cefr>): Sense[] {
  return phases.filter((p) => round.levels.includes(cefrOf.get(p.id) as Cefr)).flatMap((p) => p.senses)
}

/** The goals of a city boss, over every word of the round's two levels: all seen, 80% 🟡/🟢, 30% 🟢. */
export function roundGoals(senses: Sense[], cards: StudyCard[]): { total: number; now: BossGoalCounts; met: boolean } {
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const counts = { discovering: 0, learning: 0, learned: 0 }
  let ready = 0
  for (const s of senses) {
    const card = bySense.get(s.id)
    if (card) addLight(counts, card.fsrs)
    if (card && countsForBoss(card.fsrs)) ready++
  }
  const now = { seen: counts.discovering + counts.learning + counts.learned, ready, green: counts.learned }
  return { total: senses.length, now, met: meetsBossGoals(senses.length, now) }
}

export type RoundState =
  | { kind: 'hidden' }
  | { kind: 'goals' }
  | { kind: 'needsRound1' }
  | { kind: 'wait'; until: Date }
  | { kind: 'resume'; attempt: BossAttempt }
  | { kind: 'open'; triesLeft: number | null }

/**
 * Where a round stands. `goalsOpen`: its goals are met now or were met once (it never closes).
 * Round 2 also needs 50% in round 1. Below 🥈, FINAL_TRIES_PER_DAY tries a day (triesLeft); from
 * 🥈 on, free (null). A paused try that can still be resumed comes first, also in developer mode,
 * where everything else is open.
 */
export function roundState(round: FinalRound, attempts: BossAttempt[], goalsOpen: boolean, now: Date, dev = false): RoundState {
  const paused = resumableTry(round.n, attempts, now)
  if (dev) return paused ? { kind: 'resume', attempt: paused } : { kind: 'open', triesLeft: null }
  if (!finalReached(attempts)) return { kind: 'hidden' }
  const tries = mine(round.n, attempts)
  if (paused) return { kind: 'resume', attempt: paused }
  if (!goalsOpen && tries.length === 0) return { kind: 'goals' }
  if (round.n === 2 && tries.length === 0 && (roundBest(1, attempts) ?? 0) < FINAL_ROUND2_FROM) return { kind: 'needsRound1' }
  if ((roundBest(round.n, attempts) ?? 0) >= FINAL_FREE_FROM) return { kind: 'open', triesLeft: null }
  const today = tries.filter((a) => localDate(a.at) === localDate(now)).length
  if (today >= FINAL_TRIES_PER_DAY) {
    return { kind: 'wait', until: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) }
  }
  return { kind: 'open', triesLeft: FINAL_TRIES_PER_DAY - today }
}

/** The latest try of a round, if it was paused and is still inside its 24 hours. */
export function resumableTry(n: FinalRound['n'], attempts: BossAttempt[], now: Date): BossAttempt | undefined {
  const last = mine(n, attempts).at(-1)
  return last?.unfinished && last.paused && now.getTime() < last.at.getTime() + FINAL_LOCK_HOURS * HOUR ? last : undefined
}

/**
 * Words asked by the tries of the current 24-hour window, kept out of new tries so no word comes
 * twice. The window starts at a round's first try and lasts 24 h; the next try after that starts a
 * new window, and then the words can repeat.
 */
export function lockedSenses(n: FinalRound['n'], attempts: BossAttempt[], now: Date): Set<string> {
  let start: number | undefined
  for (const a of mine(n, attempts)) {
    if (start === undefined || a.at.getTime() >= start + FINAL_LOCK_HOURS * HOUR) start = a.at.getTime()
  }
  if (start === undefined || now.getTime() >= start + FINAL_LOCK_HOURS * HOUR) return new Set()
  const from = start
  return new Set(mine(n, attempts).filter((a) => a.at.getTime() >= from).flatMap((a) => a.senseIds ?? []))
}

/**
 * The questions of a new try: FINAL_PER_LEVEL studied words of each level (fewer if a level has
 * fewer left), leaving out the locked ones, mixed together.
 */
export function makeFinalQuestions(byLevel: Sense[][], cards: Pick<StudyCard, 'senseId'>[], locked: Set<string>, rng: () => number = Math.random): BossQuestion[] {
  const studied = new Set(cards.map((c) => c.senseId))
  const picked = byLevel.flatMap((senses) => makeBossQuestions(senses.filter((s) => studied.has(s.id) && !locked.has(s.id)), FINAL_PER_LEVEL, rng))
  return mix(picked, rng)
}

/** The questions left in a paused try, in their order, each with a sentence drawn again. */
export function resumeQuestions(attempt: BossAttempt, senses: Map<string, Sense>, rng: () => number = Math.random): BossQuestion[] {
  const left = (attempt.senseIds ?? []).slice(attempt.answered ?? 0).map((id) => senses.get(id)).filter((s): s is Sense => !!s)
  return left.map((s) => makeBossQuestions([s], 1, rng)[0]).filter((q): q is BossQuestion => !!q)
}

/** The point where the test offers a pause: half of the questions. */
export const pauseAt = (total: number) => Math.floor(total / 2)

function mix<T>(items: T[], rng: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
