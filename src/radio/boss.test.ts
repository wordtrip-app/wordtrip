import { describe, expect, it } from 'vitest'
import { blanksOf, checkBlank, lyricParts, lyricsScore, songMedal, songNextTryAt } from './boss.ts'

// Verses invented for these tests.
const at = (h: number) => new Date(2026, 11, 15, h)

describe('songMedal', () => {
  it('gives 🥇 for a pass, 🥈 from 50% and 🥉 from 30%', () => {
    expect(songMedal([])).toBeUndefined()
    expect(songMedal([{ at: at(1), correct: 5, total: 20 }])).toBeUndefined()
    expect(songMedal([{ at: at(1), correct: 6, total: 20 }])).toBe('🥉')
    expect(songMedal([{ at: at(1), correct: 10, total: 20 }, { at: at(2), correct: 6, total: 20 }])).toBe('🥈')
    expect(songMedal([{ at: at(1), correct: 14, total: 20 }])).toBe('🥇')
  })
})

describe('songNextTryAt', () => {
  it('allows 2 tries in a row, then waits 24 hours, and closes once beaten', () => {
    const now = at(5)
    expect(songNextTryAt([], now)).toEqual(now)
    expect(songNextTryAt([{ at: at(1), correct: 2, total: 20 }], now)).toEqual(now)
    const two = [{ at: at(1), correct: 2, total: 20 }, { at: at(2), correct: 3, total: 20 }]
    expect(songNextTryAt(two, now)).toEqual(new Date(at(2).getTime() + 24 * 3600_000))
    expect(songNextTryAt([{ at: at(1), correct: 14, total: 20 }], now)).toBeNull()
  })
})

describe('lyricParts', () => {
  it('blanks the chosen words in the order of the verse, whole words only', () => {
    const parts = lyricParts("Hold on tight, we're getting somewhere", ['getting somewhere', 'hold on'])
    expect(parts).toEqual([{ answer: 'Hold on' }, { text: " tight, we're " }, { answer: 'getting somewhere' }])
    expect(blanksOf(lyricParts('The sun is on', ['on'])).length).toBe(1)
    expect(lyricParts('The sun is on', ['on'])).toEqual([{ text: 'The sun is ' }, { answer: 'on' }])
    expect(lyricParts('Nothing here', ['moon'])).toEqual([{ text: 'Nothing here' }])
  })

  it('checks blanks like the cards and scores them', () => {
    expect(checkBlank('Strike a Deal', 'strike a deal')).toBe('correct')
    expect(checkBlank('sleepi', 'sleepy')).toBe('wrong')
    expect(lyricsScore(['correct', 'typo', 'wrong', 'wrong'])).toBe(0.5)
  })
})
