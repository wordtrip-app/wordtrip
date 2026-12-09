import { describe, expect, it } from 'vitest'
import { compareErrors, compareSince, grammarMisses, isPatternKind } from './errorCompare.ts'

const day = (n: number) => new Date(2026, 10, n, 12)

describe('error comparison', () => {
  const misses = grammarMisses(
    [
      { at: day(1), correct: false, errorKind: 'plural', expected: 'friends', typed: 'friend' },
      { at: day(2), correct: false, errorKind: 'plural', expected: 'boxes' },
      { at: day(2), correct: false, errorKind: 'word', expected: 'house' },
      { at: day(3), correct: false, errorKind: 'third-person', exam: true },
      { at: day(3), correct: true },
      { at: day(4), correct: false, errorKind: 'spelling', expected: 'beautiful', typed: 'beatiful' },
    ],
    [{ at: day(3), phaseId: 'en:a1:05', mistakes: [
      { senseId: 'a', expected: 'works', typed: 'work', kind: 'third-person' },
      { senseId: 'b', expected: 'children', typed: 'childs', kind: 'plural' },
      { senseId: 'c', expected: 'dog', typed: 'cat', kind: 'word' },
    ] }],
  )

  it('keeps grammar and spelling mistakes, without counting test reviews twice', () => {
    expect(misses).toHaveLength(5)
    expect(misses.filter((m) => m.source === 'exam').map((m) => m.testId)).toEqual(['en:a1:05', 'en:a1:05'])
    expect(isPatternKind('word')).toBe(false)
    expect(isPatternKind('choice')).toBe(false)
  })

  it('compares each kind as a share of its own side', () => {
    const { examTotal, dailyTotal, kinds } = compareErrors(misses)
    expect([examTotal, dailyTotal]).toEqual([2, 3])
    expect(kinds[0]).toMatchObject({ kind: 'plural', exam: 1, daily: 2, examShare: 50, dailyShare: 67 })
    expect(kinds[0].recent.map((m) => m.expected)).toEqual(['children', 'boxes', 'friends'])
    expect(kinds.find((k) => k.kind === 'spelling')).toMatchObject({ examShare: 0, dailyShare: 33 })
  })

  it('looks only at the period asked', () => {
    const { examTotal, dailyTotal } = compareErrors(misses, day(3))
    expect([examTotal, dailyTotal]).toEqual([2, 1])
    expect(compareSince(day(31)).getDate()).toBe(1)
  })
})
