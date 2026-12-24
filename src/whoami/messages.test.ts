import { describe, expect, it } from 'vitest'
import { guessesLeft, LOST_PHRASES, lostMessage, OUT_OF_POINTS, WRONG_PHRASES, wrongMessage } from './messages.ts'

describe('Who am I? wrong guess messages', () => {
  it('counts the guesses left, fewer when the points are about to run out', () => {
    expect(guessesLeft(1, 1)).toBe(2)
    expect(guessesLeft(1, 2)).toBe(1)
    // 8 clues opened: 3 points left, so the 2nd wrong guess already loses the card.
    expect(guessesLeft(8, 1)).toBe(1)
  })

  it('has several phrases for each error, each with the guesses left', () => {
    for (const [error, phrases] of WRONG_PHRASES.entries()) {
      const said = phrases.map((_, i) => wrongMessage(1, error + 1, () => i / phrases.length))
      expect(new Set(said).size).toBe(phrases.length)
      expect(phrases.length).toBeGreaterThanOrEqual(5)
      for (const text of said) expect(text).toMatch(error === 0 ? /2 (tentativas|chances)/ : /1 (tentativa|chance)\./)
    }
    for (const phrase of WRONG_PHRASES[0]) expect(phrase(1)).not.toMatch(/Restam 1|1 tentativas|1 chances/)
  })

  it('tells a card lost by errors from one that ran out of points', () => {
    expect(LOST_PHRASES).toContain(lostMessage(3))
    expect(lostMessage(1)).toBe(OUT_OF_POINTS)
  })
})
