import { describe, expect, it } from 'vitest'
import { directionsIpa } from './ipa.ts'
import { CHALLENGES } from './trail.ts'

describe('directionsIpa', () => {
  it('has the pronunciation of every word and phrase, in both accents', () => {
    const words = CHALLENGES.flatMap((c) => c.words.map((w) => w.en))
    expect(words.filter((w) => !directionsIpa(w, 'US') || !directionsIpa(w, 'UK'))).toEqual([])
  })
  it('follows the accent and the sound after "the"', () => {
    expect(directionsIpa('turn left', 'UK')).toBe('/tɜːn lɛft/')
    expect(directionsIpa('the exit', 'US')).toBe('/ði ˈɛɡzɪt/')
    expect(directionsIpa('the corner', 'US')).toBe('/ðə ˈkɔːrnɚ/')
  })
})
