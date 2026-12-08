import { describe, expect, it } from 'vitest'
import type { ReviewEntry } from '../db/db.ts'
import { formMistakes, grammarBoosts } from './grammarBoost.ts'

const now = new Date('2026-12-08T12:00:00Z')
const day = (d: number) => new Date(now.getTime() - d * 86400000)
const miss = (d: number, errorKind: ReviewEntry['errorKind'], exam = false) => ({ at: day(d), errorKind, correct: false, exam })

describe('grammarBoosts', () => {
  it('suggests a rule missed 5 times on 2 or more days in the last 30', () => {
    const reviews = [miss(1, 'third-person'), miss(1, 'third-person'), miss(2, 'third-person'), miss(3, 'third-person'), miss(40, 'third-person'), miss(1, 'spelling'), miss(1, 'word')]
    const tests = [{ at: day(4), mistakes: [{ senseId: 'a', expected: 'works', typed: 'work', kind: 'third-person' as const }] }]
    expect(grammarBoosts(formMistakes(reviews, tests), [], now)).toEqual([{ kind: 'third-person', topic: 'present-simple', count: 5 }])
    // Test reviews are not counted twice (the try already has the mistake), and one day is not enough.
    expect(grammarBoosts(formMistakes([...reviews.slice(0, 4), miss(4, 'third-person', true)], []), [], now)).toEqual([])
    expect(grammarBoosts(formMistakes([1, 1, 1, 1, 1].map((d) => miss(d, 'past')), []), [], now)).toEqual([])
  })

  it('a good training round of the topic clears the mistakes made before it', () => {
    const reviews = [5, 4, 3, 2, 1].map((d) => miss(d, 'extra-s'))
    expect(grammarBoosts(formMistakes(reviews, []), [{ id: 'boost:present-negative', passedAt: day(2.5) }], now)).toEqual([])
    expect(grammarBoosts(formMistakes(reviews, []), [{ id: 'boost:present-simple', passedAt: day(2.5) }], now)).toHaveLength(1)
  })
})
