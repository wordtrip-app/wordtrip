import { describe, expect, it } from 'vitest'
import { isStale, lastStudyText, tripSummary, wordsText } from './tripSummary.ts'

describe('trip summary', () => {
  it('says when it was last studied', () => {
    expect(lastStudyText('2026-12-29', '2026-12-29')).toBe('hoje')
    expect(lastStudyText('2026-12-28', '2026-12-29')).toBe('ontem')
    expect(lastStudyText('2026-12-15', '2026-12-29')).toBe('15/12, há 14 dias')
    expect(lastStudyText(null, '2026-12-29')).toBe('nenhum ainda')
    expect(wordsText(1)).toBe('1 palavra')
  })
  it('warns only after some days', () => {
    expect(isStale({ lastStudy: '2026-12-27' }, '2026-12-29')).toBe(false)
    expect(isStale({ lastStudy: '2026-12-26' }, '2026-12-29')).toBe(true)
    expect(isStale({ lastStudy: null }, '2026-12-29')).toBe(false)
  })
  it('has nothing to say about a backup without a trip', () => {
    expect(tripSummary({ tables: {} })).toBeNull()
  })
})
