import { describe, expect, it } from 'vitest'
import { contentStats, roughly } from './stats.ts'
import { packs, phases, releasedPacks } from './index.ts'

describe('contentStats', () => {
  const stats = contentStats()

  it('counts every city of the map, leg by leg', () => {
    expect(stats.route.cities).toBe(phases.length)
    expect(stats.route.legs.reduce((sum, l) => sum + l.cities, 0)).toBe(phases.length)
    expect(stats.route.legs.reduce((sum, l) => sum + l.cards, 0)).toBe(stats.route.cards)
    expect(stats.route.legs.reduce((sum, l) => sum + l.sentences, 0)).toBe(stats.route.sentences)
    expect(stats.route.customs).toBe(stats.route.legs.length - 1)
  })

  it('counts every pack out for everyone (not the developer-only ones), shelf by shelf', () => {
    expect(stats.shop.packs).toBe(releasedPacks.length)
    expect(stats.shop.shelves.reduce((sum, s) => sum + s.cards, 0)).toBe(stats.shop.cards)
  })

  it('counts every pack and shop deck in developer mode', () => {
    const dev = contentStats(true)
    expect(dev.shop.packs).toBe(packs.length)
    expect(dev.shop.decks).toBeGreaterThan(0)
    expect(dev.total.cards).toBe(dev.route.cards + dev.shop.cards + dev.school.wildcardCards)
    expect(contentStats().shop.packs).toBe(releasedPacks.length)
  })

  it('adds the map, the shop and the wildcard trail into the total', () => {
    expect(stats.total.cards).toBe(stats.route.cards + stats.shop.cards + stats.school.wildcardCards)
    expect(stats.total.sentences).toBe(stats.route.sentences + stats.shop.sentences + stats.school.wildcardSentences)
    expect(stats.total.words).toBeLessThanOrEqual(stats.total.cards)
    expect(stats.total.words).toBeGreaterThanOrEqual(stats.route.words)
  })

  it('rounds down to a friendly figure', () => {
    expect(roughly(13571)).toBe(13500)
    expect(roughly(4834)).toBe(4800)
    expect(roughly(456)).toBe(450)
  })
})
