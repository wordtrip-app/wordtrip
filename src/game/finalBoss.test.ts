import { describe, expect, it } from 'vitest'
import { cities, phases } from '../content/index.ts'
import type { Cefr } from '../content/types.ts'
import type { BossAttempt } from '../db/db.ts'
import { testFuel } from './bossBonus.ts'
import { customsId } from './customs.ts'
import {
  FINAL_FUEL, FINAL_ROUNDS, finalFuel, finalRoundId, finalTrophy, finalTrophyAt, lockedSenses, makeFinalQuestions, pauseAt, resumableTry, resumeQuestions, roundBest, roundSenses, roundState,
} from './finalBoss.ts'

const now = new Date(2026, 11, 11, 15, 0)
const hours = (h: number) => new Date(now.getTime() + h * 3600_000)
const customsB2: BossAttempt = { phaseId: customsId('B2'), at: hours(-48), correct: 40, total: 50, passed: true }
const tryOf = (n: 1 | 2, at: Date, correct: number, extra: Partial<BossAttempt> = {}): BossAttempt =>
  ({ phaseId: finalRoundId(n), at, correct, total: 100, passed: correct >= 70, ...extra })
const [round1, round2] = FINAL_ROUNDS
const cefrOf = new Map<string, Cefr>(cities.map((c) => [c.phaseId, c.cefr]))

describe('Final Boss (🏆 Chefão Final)', () => {
  it('shows up only after the B2 customs', () => {
    expect(roundState(round1, [], true, now).kind).toBe('hidden')
    expect(roundState(round1, [customsB2], true, now)).toEqual({ kind: 'open', triesLeft: 2 })
  })

  it('opens each round with the city-boss goals, and never closes once tried', () => {
    expect(roundState(round1, [customsB2], false, now).kind).toBe('goals')
    expect(roundState(round1, [customsB2, tryOf(1, hours(-30), 20)], false, now).kind).toBe('open')
  })

  it('opens round 2 with 50% in round 1', () => {
    expect(roundState(round2, [customsB2, tryOf(1, hours(-1), 49)], true, now).kind).toBe('needsRound1')
    expect(roundState(round2, [customsB2, tryOf(1, hours(-1), 50)], true, now).kind).toBe('open')
  })

  it('allows 2 tries a day below silver, and free tries from silver on', () => {
    const two = [customsB2, tryOf(1, hours(-2), 20), tryOf(1, hours(-1), 30)]
    const wait = roundState(round1, two, true, now)
    expect(wait.kind).toBe('wait')
    if (wait.kind === 'wait') expect(wait.until).toEqual(new Date(2026, 11, 12))
    expect(roundState(round1, [customsB2, tryOf(1, hours(-2), 20)], true, now)).toEqual({ kind: 'open', triesLeft: 1 })
    expect(roundState(round1, [customsB2, tryOf(1, hours(-2), 20), tryOf(1, hours(-1), 50)], true, now)).toEqual({ kind: 'open', triesLeft: null })
  })

  it('gives the 🏆 and its ⛽ only with 70% in both rounds', () => {
    const silverGold = [customsB2, tryOf(1, hours(-3), 55), tryOf(2, hours(-2), 75)]
    expect(finalTrophy(silverGold)).toBe(false)
    expect(finalFuel(silverGold)).toBe(0)
    const both = [...silverGold, tryOf(1, hours(-1), 72)]
    expect(finalTrophy(both)).toBe(true)
    expect(finalTrophyAt(both)).toEqual(hours(-1))
    expect(finalFuel(both)).toBe(FINAL_FUEL)
    expect(testFuel(both) - testFuel(silverGold)).toBe(FINAL_FUEL)
  })

  it('resumes a paused try within 24 h of its start', () => {
    const paused = tryOf(1, hours(-5), 30, { unfinished: true, paused: true, answered: 50, senseIds: ['a', 'b'] })
    expect(resumableTry(1, [paused], now)).toBe(paused)
    // Its first half is not a score yet: showing it would spoil the result.
    expect(roundBest(1, [paused])).toBeUndefined()
    expect(roundState(round1, [customsB2, paused], true, now).kind).toBe('resume')
    // Developer mode opens every round, but a paused one is still resumed.
    expect(roundState(round1, [paused], false, now, true).kind).toBe('resume')
    expect(roundState(round1, [], false, now, true)).toEqual({ kind: 'open', triesLeft: null })
    expect(resumableTry(1, [{ ...paused, at: hours(-25) }], now)).toBeUndefined()
    expect(resumableTry(1, [{ ...paused, paused: false }], now)).toBeUndefined()
  })

  it('keeps the words of the 24-hour window out of new tries', () => {
    const first = tryOf(1, hours(-20), 30, { senseIds: ['a', 'b'] })
    const second = tryOf(1, hours(-2), 30, { senseIds: ['c'] })
    expect([...lockedSenses(1, [first, second], now)].sort()).toEqual(['a', 'b', 'c'])
    // 24 h after the first try, the window is over: words can repeat.
    expect(lockedSenses(1, [first, second], hours(5)).size).toBe(0)
    // A try after the window starts a new one.
    const third = tryOf(1, hours(5), 30, { senseIds: ['d'] })
    expect([...lockedSenses(1, [first, second, third], hours(6))]).toEqual(['d'])
  })

  it('asks 50 studied words of each level, none of them locked', () => {
    const byLevel = round1.levels.map((cefr) => phases.filter((p) => cefrOf.get(p.id) === cefr).flatMap((p) => p.senses))
    const all = byLevel.flat()
    const locked = new Set(byLevel[0].slice(0, 100).map((s) => s.id))
    const questions = makeFinalQuestions(byLevel, all.map((s) => ({ senseId: s.id })), locked)
    expect(questions).toHaveLength(100)
    expect(new Set(questions.map((q) => q.sense.id)).size).toBe(100)
    expect(questions.some((q) => locked.has(q.sense.id))).toBe(false)
    const a1 = new Set(byLevel[0].map((s) => s.id))
    expect(questions.filter((q) => a1.has(q.sense.id))).toHaveLength(50)
    expect(roundSenses(round1, phases, cefrOf)).toHaveLength(all.length)
  })

  it('rebuilds the questions left in a paused try', () => {
    const senses = phases.flatMap((p) => p.senses).slice(0, 4)
    const attempt = tryOf(1, now, 1, { senseIds: senses.map((s) => s.id), answered: 2 })
    const left = resumeQuestions(attempt, new Map(senses.map((s) => [s.id, s])))
    expect(left.map((q) => q.sense.id)).toEqual([senses[2].id, senses[3].id])
    expect(pauseAt(100)).toBe(50)
  })
})
