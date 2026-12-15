import { describe, expect, it } from 'vitest'
import { autoGrade, autoReason, type AutoGradeInput } from './autoGrade.ts'
import { createEmptyCard, Rating, State } from 'ts-fsrs'
import { applyReview, applySuperEasy, lightOf, newStudyCard } from './scheduler.ts'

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

describe('Difícil on a review that needed help', () => {
  const now = new Date('2026-12-14T12:00:00Z')
  const reviewCard = (days: number) => {
    const last = new Date(now.getTime() - days * 86_400_000)
    const fsrs = { ...createEmptyCard(last), state: State.Review, stability: days, difficulty: 5, last_review: last, due: now, scheduled_days: days, reps: 5, missed: false }
    return { ...newStudyCard('en:go:v:1', 'route', last, 'typing'), fsrs, typedRight: true }
  }

  it('comes back in a quarter of the last interval, between 2 and 20 days (yellow)', () => {
    for (const [before, after] of [[60, 15], [100, 20], [30, 8], [5, 2]]) {
      const card = applyReview(reviewCard(before), Rating.Hard, 5, true, now, { shrinkHard: true })
      expect(card.fsrs.scheduled_days).toBe(after)
      expect(card.fsrs.stability).toBeLessThanOrEqual(after)
      expect(lightOf(card.fsrs)).toBe('learning')
    }
  })

  it('keeps plain FSRS without the option (form slip) or on a learning card', () => {
    expect(applyReview(reviewCard(60), Rating.Hard, 5, true, now).fsrs.scheduled_days).toBeGreaterThan(60)
    const learning = newStudyCard('en:go:v:1', 'route', now)
    const plain = applyReview(learning, Rating.Hard, 5, true, now)
    expect(applyReview(learning, Rating.Hard, 5, true, now, { shrinkHard: true }).fsrs.scheduled_days).toBe(plain.fsrs.scheduled_days)
  })
})
