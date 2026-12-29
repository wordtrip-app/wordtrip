import { describe, expect, it } from 'vitest'
import type { BossAttempt } from '../db/db.ts'
import { tryMedal } from './road.ts'
import { attemptPct, fmtPct, fmtRoundPct, hasPassed, marksFor, passMark, reaches, roundScore, roundsPct, scorePct } from './score.ts'
import { bestPct } from './testStats.ts'

describe('rounding of the scores', () => {
  it('rounds the everyday way and keeps an exact half', () => {
    expect([69.4, 69.6, 69.5, 70, 0].map(roundScore)).toEqual([69, 70, 69.5, 70, 0])
    expect(fmtPct(69.5)).toBe('69,5%')
    expect(fmtPct(70)).toBe('70%')
  })
  it('looks at the score, not at the number of right answers', () => {
    expect(scorePct(6, 9)).toBe(67)
    expect(hasPassed(6, 9)).toBe(false)
    expect(passMark(9)).toBe(7)
    expect(hasPassed(23, 33)).toBe(true) // 69.7%
    expect(hasPassed(139, 200)).toBe(false) // exactly 69.5%
    expect(hasPassed(0, 0)).toBe(false)
  })
  it('keeps the marks of the tests with round numbers', () => {
    expect([10, 20, 30, 50, 100].map(passMark)).toEqual([7, 14, 21, 35, 70])
    expect(marksFor(50, 20)).toBe(10)
    expect(reaches(0.8, 0.8)).toBe(true)
    expect(reaches(0.79, 0.8)).toBe(false)
  })
})

describe('tests in two rounds', () => {
  const rounds = (a: number, b: number, lines = 8) => [{ correct: a, total: 14 }, { correct: b, total: lines }]
  const attempt = (r: ReturnType<typeof rounds>, passed: boolean): BossAttempt => ({
    phaseId: 'en:b1:01', at: new Date(), correct: r[0].correct + r[1].correct, total: r[0].total + r[1].total, passed, rounds: r,
  })
  it('gives each round half of the score', () => {
    expect(roundsPct(rounds(9, 6))).toBe(70) // 69.6
    expect(roundsPct(rounds(10, 5))).toBe(67)
    expect(roundsPct(rounds(14, 8))).toBe(100)
    expect(roundsPct(rounds(7, 9, 12))).toBe(62.5)
    expect(roundsPct([{ correct: 0, total: 0 }, { correct: 6, total: 8 }])).toBe(75)
    expect(fmtRoundPct({ correct: 11, total: 14 })).toBe('78,6%')
  })
  it('is what the medals and the best score read', () => {
    const silver = attempt(rounds(10, 5), false)
    expect(attemptPct(silver)).toBe(67)
    expect(tryMedal(silver)).toBe('🥈')
    expect(tryMedal(attempt(rounds(4, 3), false))).toBe('🥉')
    expect(bestPct('en:b1:01', [silver, { ...silver, rounds: undefined, correct: 5, total: 8 }])).toBe(67)
  })
})
