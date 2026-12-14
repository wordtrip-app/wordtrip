import { describe, expect, it } from 'vitest'
import { autoGrade, autoReason, type AutoGradeInput } from './autoGrade.ts'
import { applySuperEasy, lightOf, newStudyCard } from './scheduler.ts'

const base: AutoGradeInput = {
  correct: true, typed: true, typo: false, usedTranslation: false, usedHint: false, isNew: true, superEasyAllowed: true,
}

describe('automatic grading', () => {
  it('gives Super Fácil only to a new card typed with no help', () => {
    expect(autoGrade(base)).toBe('superEasy')
    expect(autoGrade({ ...base, isNew: false })).toBe('easy')
    expect(autoGrade({ ...base, superEasyAllowed: false })).toBe('easy')
    expect(autoGrade({ ...base, typo: true })).toBe('easy')
  })

  it('starts at Bom when the options were opened', () => {
    expect(autoGrade({ ...base, typed: false })).toBe('good')
    expect(autoGrade({ ...base, typed: false, isNew: false })).toBe('good')
  })

  it('gives at most Difícil when the options are opened on a review', () => {
    const review = { ...base, isNew: false, isReview: true }
    expect(autoGrade({ ...review, typed: false })).toBe('hard')
    expect(autoGrade({ ...review, typed: false, usedHint: true })).toBe('hard')
    expect(autoGrade({ ...review, typed: false, correct: false })).toBe('again')
    expect(autoGrade(review)).toBe('easy')
    expect(autoGrade({ ...review, usedHint: true })).toBe('good')
    expect(autoReason({ ...review, typed: false })).toBe('escolheu nas alternativas numa revisão, sem ajuda')
  })

  it('lowers one step per help, down to Difícil', () => {
    expect(autoGrade({ ...base, isNew: false, usedTranslation: true })).toBe('good')
    expect(autoGrade({ ...base, isNew: false, usedTranslation: true, usedHint: true })).toBe('hard')
    expect(autoGrade({ ...base, usedTranslation: true, usedHint: true })).toBe('good')
    expect(autoGrade({ ...base, typed: false, usedHint: true })).toBe('hard')
    expect(autoGrade({ ...base, typed: false, usedHint: true, usedTranslation: true })).toBe('hard')
  })

  it('grades a wrong answer as Errei, a form mistake as Difícil', () => {
    expect(autoGrade({ ...base, correct: false })).toBe('again')
    expect(autoGrade({ ...base, correct: false, formError: true })).toBe('hard')
  })

  it('explains the grade', () => {
    expect(autoReason(base)).toBe('digitou de memória, sem ajuda')
    expect(autoReason({ ...base, typed: false, usedHint: true })).toBe('escolheu nas alternativas, com dica')
  })
})

describe('Super Fácil scheduling', () => {
  it('goes straight to green, 21 to 30 days away', () => {
    const now = new Date('2026-12-09T10:00:00Z')
    for (const r of [0, 0.5, 0.999]) {
      const card = applySuperEasy(newStudyCard('en:go:v:1', 'route', now), now, () => r)
      expect(lightOf(card.fsrs)).toBe('learned')
      expect(card.fsrs.scheduled_days).toBeGreaterThanOrEqual(21)
      expect(card.fsrs.scheduled_days).toBeLessThanOrEqual(30)
      expect(card.fsrs.stability).toBeGreaterThanOrEqual(card.fsrs.scheduled_days)
      expect(card.typedRight).toBe(true)
      expect(card.mode).toBe('typing')
    }
  })
})
