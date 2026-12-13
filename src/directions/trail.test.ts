import { describe, expect, it } from 'vitest'
import { BOSS_AFTER, bossReady, bossRound, BOSS_ROUTES, BOSS_WORDS, CHALLENGES, challengeOpen, routeRound, TOWN, wordRound } from './trail.ts'

describe('directions trail', () => {
  const first = CHALLENGES[0]
  it('has 30 different words and routes that end at a place of the map', () => {
    expect(first.words).toHaveLength(30)
    expect(new Set(first.words.map((w) => w.en)).size).toBe(30)
    expect(new Set(first.words.map((w) => w.pt)).size).toBe(30)
    for (const r of first.routes) expect(TOWN.some((p) => p.id === r.to), r.text).toBe(true)
    expect(new Set(TOWN.map((p) => p.id)).size).toBe(TOWN.length)
  })
  it('every ready challenge has 30 different words and routes that end at a place of its own map', () => {
    for (const c of CHALLENGES.filter((x) => x.words.length > 0)) {
      expect(c.words, c.id).toHaveLength(30)
      expect(new Set(c.words.map((w) => w.en)).size, c.id).toBe(30)
      expect(new Set(c.words.map((w) => w.pt)).size, c.id).toBe(30)
      expect(c.routes.length, c.id).toBeGreaterThanOrEqual(BOSS_ROUTES)
      for (const r of c.routes) expect(c.map.places.some((p) => p.id === r.to), r.text).toBe(true)
      expect(new Set(c.map.places.map((p) => p.id)).size, c.id).toBe(c.map.places.length)
    }
  })
  it('builds rounds with the right answer among four options', () => {
    for (const q of wordRound(first, 10)) {
      if (q.type !== 'word') throw new Error('word expected')
      expect(q.options).toHaveLength(4)
      expect(q.options).toContain(q.answer)
      expect(new Set(q.options).size).toBe(4)
    }
    expect(routeRound(first, 6)).toHaveLength(6)
    expect(bossRound(first)).toHaveLength(BOSS_WORDS + BOSS_ROUTES)
  })
  it('shows the mini boss only after a round of words and one of routes, or once beaten', () => {
    expect(bossReady(0, false)).toBe(false)
    expect(bossReady(BOSS_AFTER - 1, false)).toBe(false)
    expect(bossReady(BOSS_AFTER, false)).toBe(true)
    expect(bossReady(0, true)).toBe(true)
  })
  it('opens a challenge with the mini boss before it, never the map', () => {
    expect(challengeOpen(0, () => false)).toBe(true)
    expect(challengeOpen(1, () => false)).toBe(false)
    expect(challengeOpen(1, (id) => id === 'words')).toBe(true)
    expect(challengeOpen(2, (id) => id === 'indoors')).toBe(true)
    expect(challengeOpen(3, (id) => id === 'streets')).toBe(true)
    expect(challengeOpen(4, (id) => id === 'transport')).toBe(true)
    expect(CHALLENGES.every((c) => c.words.length > 0)).toBe(true)
  })
})
