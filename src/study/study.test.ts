import { Rating, State } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import type { StudyCard } from '../db/db.ts'
import { checkAnswer, checkBest, hintFor, looksLikeSlip, wrongWords } from './answer.ts'
import { applyKnownShortcut, applyReview, effectiveRating, lightOf, newStudyCard } from './scheduler.ts'
import { finalScore, toRating } from './scoring.ts'

const base = { selfScore: 10, correct: true, typo: false, usedTranslation: false, usedHint: false }

describe('weighted score', () => {
  it('keeps the self score when nothing went wrong', () => {
    expect(finalScore(base)).toBe(10)
  })
  it('matches the plan example: 10 − typo − translation = 5', () => {
    expect(finalScore({ ...base, typo: true, usedTranslation: true })).toBe(5)
  })
  it('caps a wrong answer at 3', () => {
    expect(finalScore({ ...base, correct: false })).toBe(3)
  })
  it('caps a form mistake (right word, wrong -s) at "Difícil" instead', () => {
    expect(toRating(finalScore({ ...base, correct: false, knewTheWord: true }))).toBe(Rating.Hard)
    expect(toRating(finalScore({ ...base, selfScore: 5, correct: false, knewTheWord: true }))).toBe(Rating.Hard)
    // The learner can still say they did not know it.
    expect(toRating(finalScore({ ...base, selfScore: 2, correct: false, knewTheWord: true }))).toBe(Rating.Again)
  })
  it('never goes below 0', () => {
    expect(finalScore({ ...base, selfScore: 2, typo: true, usedTranslation: true, usedHint: true })).toBe(0)
  })
  it('maps bands to FSRS ratings', () => {
    expect([0, 3, 4, 6, 7, 8, 9, 10].map(toRating)).toEqual([
      Rating.Again, Rating.Again, Rating.Hard, Rating.Hard, Rating.Good, Rating.Good, Rating.Easy, Rating.Easy,
    ])
  })
})

describe('typed answers', () => {
  it('accepts exact answers ignoring case and punctuation', () => {
    expect(checkAnswer(' Water. ', 'water')).toBe('correct')
  })
  it('takes only the exact word when the answer is one word', () => {
    expect(checkAnswer('watr', 'water')).toBe('wrong')
    expect(checkAnswer('serve', 'serves')).toBe('wrong')
    expect(checkAnswer('tomorow', 'tomorrow')).toBe('wrong')
  })

  it('forgives a one-letter slip in a long word of a longer answer, but not endings or real words', () => {
    expect(checkAnswer('see you tomorow', 'see you tomorrow')).toBe('typo')
    expect(checkAnswer('she always serve coffee', 'she always serves coffee')).toBe('wrong')
    expect(checkAnswer('better then before', 'better than before')).toBe('wrong')
    expect(checkAnswer('I lovd it', 'I loved it')).toBe('wrong')
    expect(wrongWords('see you tomorow', 'see you tomorrow')).toEqual([2])
  })

  it('rejects different words', () => {
    expect(checkAnswer('food', 'water')).toBe('wrong')
    expect(checkAnswer('', 'water')).toBe('wrong')
  })
  it('builds a first-letter hint', () => {
    expect(hintFor('thank you')).toBe('t____ y__')
  })
})

describe('blank answers', () => {
  it('asks first only when nothing was typed and no help was used', () => {
    expect(looksLikeSlip('', false)).toBe(true)
    expect(looksLikeSlip('   ', false)).toBe(true)
    expect(looksLikeSlip('', true)).toBe(false)
    expect(looksLikeSlip('client', false)).toBe(false)
  })
})

describe('scheduling', () => {
  const now = new Date('2026-11-27T10:00:00Z')

  it('moves a card never typed right to typing after 1 good multiple-choice answer', () => {
    let card = newStudyCard('en:go:v:1', 'route', now)
    card = applyReview(card, Rating.Hard, 5, true, now)
    expect(card.mode).toBe('choice')
    card = applyReview(card, Rating.Good, 8, true, card.fsrs.due)
    expect(card.mode).toBe('typing')
  })

  it('asks for typing again after an Easy first answer, before green', () => {
    let card = applyReview(newStudyCard('en:go:v:1', 'route', now), Rating.Easy, 10, true, now)
    expect(card.mode).toBe('typing')
    expect(lightOf(card.fsrs)).toBe('learning')
    expect(card.typedRight).toBeUndefined()
    card = applyReview(card, Rating.Easy, 10, true, card.fsrs.due)
    expect(card.typedRight).toBe(true)
    expect(lightOf(card.fsrs)).toBe('learned')
  })

  it('keeps a card never typed right out of green', () => {
    // Forced to stay in choice (e.g. an old card): a long interval is cut to 20 days and asks for typing.
    let card = applyReview(newStudyCard('en:go:v:1', 'route', now), Rating.Easy, 10, true, now)
    card = applyReview({ ...card, mode: 'choice' }, Rating.Easy, 10, true, card.fsrs.due)
    expect(card.fsrs.scheduled_days).toBe(20)
    expect(lightOf(card.fsrs)).toBe('learning')
    expect(card.mode).toBe('typing')
  })

  it('needs 2 good choices in a row for a card that was typed right before', () => {
    let card: StudyCard = { ...newStudyCard('en:go:v:1', 'route', now), typedRight: true }
    card = applyReview(card, Rating.Good, 8, true, now)
    expect(card.mode).toBe('choice')
    card = applyReview(card, Rating.Good, 8, true, card.fsrs.due)
    expect(card.mode).toBe('typing')
  })

  it('goes back to multiple choice after 2 typing failures', () => {
    let card: StudyCard = { ...newStudyCard('en:go:v:1', 'route', now), mode: 'typing' }
    card = applyReview(card, Rating.Again, 2, false, now)
    card = applyReview(card, Rating.Again, 2, false, card.fsrs.due)
    expect(card.mode).toBe('choice')
  })

  it('has no light before the first answer', () => {
    expect(lightOf(newStudyCard('en:go:v:1', 'route', now).fsrs)).toBeUndefined()
  })

  it('goes yellow after a right first answer and red after a wrong one', () => {
    const fresh = newStudyCard('en:go:v:1', 'route', now)
    expect(lightOf(applyReview(fresh, Rating.Good, 8, true, now).fsrs)).toBe('learning')
    const wrong = applyReview(fresh, Rating.Again, 2, false, now)
    expect(lightOf(wrong.fsrs)).toBe('discovering')
    expect(lightOf(applyReview(wrong, Rating.Good, 8, true, now).fsrs)).toBe('learning')
  })

  it('never turns a card green through same-day repeats', () => {
    let card = applyReview(newStudyCard('en:go:v:1', 'route', now), Rating.Good, 8, true, now)
    card = applyReview(card, Rating.Good, 8, true, card.fsrs.due)
    const later = new Date(card.fsrs.due.getTime() + 60 * 60 * 1000)
    expect(effectiveRating(card.fsrs, later, Rating.Easy)).toBe(Rating.Easy)
    card = applyReview(card, Rating.Easy, 10, true, later)
    const firstInterval = card.fsrs.scheduled_days
    for (let i = 1; i <= 5; i++) card = applyReview(card, Rating.Easy, 10, true, new Date(later.getTime() + i * 60 * 60 * 1000))
    expect(card.fsrs.scheduled_days).toBe(firstInterval)
    const wrong = applyReview(card, Rating.Again, 0, false, new Date(later.getTime() + 7 * 60 * 60 * 1000))
    expect(lightOf(wrong.fsrs)).toBe('discovering')
  })

  it('lets a card in its first steps go on today, with Easy counted as Good', () => {
    const card = applyReview(newStudyCard('en:go:v:1', 'route', now), Rating.Again, 0, false, now)
    expect(effectiveRating(card.fsrs, new Date(now.getTime() + 60_000), Rating.Easy)).toBe(Rating.Good)
    expect(effectiveRating(card.fsrs, new Date(now.getTime() + 60_000), Rating.Good)).toBe(Rating.Good)
  })

  it('sends a "Já sei" card out of the red state', () => {
    const card = applyKnownShortcut(newStudyCard('en:go:v:1', 'route', now), now)
    expect(card.fsrs.state).toBe(State.Review)
    expect(card.fsrs.scheduled_days).toBeGreaterThanOrEqual(5)
  })
})

describe('fair answer checks', () => {
  it('accepts contractions spelled out and British spellings', () => {
    expect(checkAnswer("I am", "I'm")).toBe('correct')
    expect(checkAnswer('do not', 'don’t')).toBe('correct')
    expect(checkAnswer('colour', 'color')).toBe('correct')
    expect(checkAnswer('favourite', 'favorite')).toBe('correct')
  })
  it('takes the best match among the accepted answers', () => {
    expect(checkBest('airplane', ['plane', 'airplane'])).toBe('correct')
    expect(checkBest('How are you doing', ['How are you', 'How are you doing'])).toBe('correct')
    expect(checkBest('boat', ['plane', 'airplane'])).toBe('wrong')
  })
})
