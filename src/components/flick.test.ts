import { describe, expect, it } from 'vitest'
import { easeOut, flickOf, landingCard } from './flick.ts'

const CARD = 220
const cards = (speed: number) => landingCard(0, flickOf(speed).distance, CARD, 24)

describe('flickOf', () => {
  it('moves about a card on a gentle push and many on a fast one', () => {
    expect(cards(0.5)).toBe(1)
    expect(cards(1)).toBe(2)
    expect(cards(3)).toBeGreaterThan(10)
  })
  it('only settles when the finger stops before letting go, and follows the direction', () => {
    expect(flickOf(0.05).distance).toBe(0)
    expect(flickOf(-2).distance).toBe(-flickOf(2).distance)
  })
  it('never spins for too long, nor past the row', () => {
    expect(flickOf(50).ms).toBeLessThanOrEqual(3200)
    expect(landingCard(5000, 9000, CARD, 24)).toBe(23)
    expect(landingCard(300, -9000, CARD, 24)).toBe(0)
  })
  it('starts and ends the glide at the right places', () => {
    expect(easeOut(0)).toBe(0)
    expect(easeOut(1)).toBe(1)
  })
})
