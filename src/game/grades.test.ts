import { describe, expect, it } from 'vitest'
import type { ReviewEntry } from '../db/db.ts'
import { gradeOf, gradeReport } from './grades.ts'

const now = new Date(2026, 11, 17, 12)
const DAY = 86_400_000
const answer = (finalScore: number, offsetDays = 0, extra: Partial<ReviewEntry> = {}): ReviewEntry => ({
  cardId: 'a', senseId: 'a', at: new Date(+now - offsetDays * DAY), mode: 'typing', selfScore: finalScore, finalScore,
  correct: finalScore >= 4, typo: false, usedTranslation: false, usedHint: false, knownShortcut: false, durationMs: 1000, ...extra,
} as ReviewEntry)

describe('grades', () => {
  it('reads the grade from the final score, Super Fácil from the automatic shortcut', () => {
    expect([2, 5, 8, 9, 10].map((s) => gradeOf(answer(s)))).toEqual(['again', 'hard', 'good', 'easy', 'easy'])
    expect(gradeOf(answer(10, 0, { autoGraded: true, knownShortcut: true }))).toBe('superEasy')
    expect(gradeOf(answer(0, 0, { exam: true }))).toBeNull()
  })

  it('compares the whole history with the last study days, days off left out', () => {
    // 31 study days: one wrong answer long ago, then 30 days with one Bom each.
    const reviews = [answer(2, 200), ...Array.from({ length: 30 }, (_, i) => answer(8, i * 3, { usedTranslation: i === 0 }))]
    const report = gradeReport(reviews)
    expect(report.history).toEqual({ again: 1, hard: 0, good: 30, easy: 0, superEasy: 0 })
    expect(report.recent).toEqual({ again: 0, hard: 0, good: 30, easy: 0, superEasy: 0 })
    expect([report.answers, report.correct, report.withTranslation]).toEqual([30, 30, 1])
  })
})
