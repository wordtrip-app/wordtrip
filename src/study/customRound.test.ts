import { Rating } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import { getWildcardOfSense, packs, phases, wildcards } from '../content/index.ts'
import { originSummary, shopShelves } from './originLabels.ts'
import { applyReview, newStudyCard } from './scheduler.ts'
import { matchesFilters, NO_FILTERS, packTag, parseRoundQuery, pickRound, roundQuery, roundCandidates, splitQuota, type RoundCandidate } from './customRound.ts'

const now = new Date('2026-12-06T10:00:00')

/** A route card answered once: right (yellow) or wrong (red). */
function answered(senseId: string, right: boolean, at = now) {
  return applyReview(newStudyCard(senseId, 'route', at), right ? Rating.Good : Rating.Again, right ? 8 : 0, right, at)
}

describe('the shop in the origin filter', () => {
  const tags = (shelf: string) => packs.filter((p) => p.shelf === shelf).slice(0, 3).map(packTag)
  const origins = ['map', ...tags('basic'), ...tags('daily')]

  it('groups the packs by shelf, only the shelves with cards seen', () => {
    expect(shopShelves(origins).map((s) => [s.shelf, s.tags])).toEqual([['basic', tags('basic')], ['daily', tags('daily')]])
    expect(new Set(packs.map(packTag)).size).toBe(packs.length)
  })

  it('sums up what is chosen', () => {
    expect(originSummary(origins, origins)).toEqual(['🗺️ Mapa', 'toda a 🏪 Lojinha'])
    expect(originSummary([...tags('basic'), tags('daily')[0]], origins)).toEqual(['🧃 Básicos', '🥨 Do dia a dia 1/3'])
    expect(originSummary([], origins)).toEqual([])
  })
})

describe('Revisões: custom review rounds', () => {
  // Words that live only on the map (not also in a Palavras-coringa challenge).
  const a1 = phases.find((p) => p.cefr === 'A1')!.senses.filter((s) => !getWildcardOfSense(s.id))
  const a2 = phases.find((p) => p.cefr === 'A2')!.senses.filter((s) => !getWildcardOfSense(s.id))

  it('only takes route cards already answered, with their level and light', () => {
    const cards = [answered(a1[0].id, true), answered(a2[0].id, false), newStudyCard(a1[1].id, 'route', now), answered('ex:1', true)]
    const out = roundCandidates(cards)
    expect(out.map((c) => [c.sense.id, c.cefr, c.light])).toEqual([
      [a1[0].id, 'A1', 'learning'],
      [a2[0].id, 'A2', 'discovering'],
    ])
  })

  it('filters by level, light and theme; an empty filter lets everything pass', () => {
    const [yellowA1, redA2] = roundCandidates([answered(a1[0].id, true), answered(a2[0].id, false)])
    expect(matchesFilters(yellowA1, NO_FILTERS)).toBe(true)
    expect(matchesFilters(yellowA1, { ...NO_FILTERS, levels: ['A2'] })).toBe(false)
    expect(matchesFilters(redA2, { ...NO_FILTERS, levels: ['A2'], lights: ['discovering'] })).toBe(true)
    expect(matchesFilters(redA2, { ...NO_FILTERS, lights: ['learned'] })).toBe(false)
    expect(matchesFilters(yellowA1, { ...NO_FILTERS, topics: [yellowA1.sense.topics[0]] })).toBe(true)
  })

  it('can keep only the words repaired in the Oficina', () => {
    const [yellowA1, redA2] = roundCandidates([answered(a1[0].id, true), answered(a2[0].id, false)], new Set([a2[0].id]))
    expect(matchesFilters(yellowA1, { ...NO_FILTERS, repaired: true })).toBe(false)
    expect(matchesFilters(redA2, { ...NO_FILTERS, repaired: true })).toBe(true)
  })

  it('picks at random, a different order each time', () => {
    const pool = roundCandidates(a1.slice(0, 30).map((s) => answered(s.id, true)))
    const first = pickRound(pool, 20, false, now).map((c) => c.sense.id)
    expect(first).toHaveLength(20)
    expect(new Set(first).size).toBe(20)
    const orders = new Set(Array.from({ length: 5 }, () => pickRound(pool, 20, false, now).map((c) => c.sense.id).join()))
    expect(orders.size).toBeGreaterThan(1)
  })

  it('with "weakest first", takes the cards most at risk of being forgotten, still shuffled', () => {
    const old = new Date('2026-09-01T10:00:00')
    const weak = a1.slice(0, 5).map((s) => answered(s.id, true, old))
    const fresh = a1.slice(5, 15).map((s) => answered(s.id, true, now))
    const pool: RoundCandidate[] = roundCandidates([...fresh, ...weak])
    const picked = pickRound(pool, 5, true, now).map((c) => c.sense.id).sort()
    expect(picked).toEqual(weak.map((c) => c.senseId).sort())
  })

  it('carries the choices through the URL', () => {
    const query = roundQuery({ levels: ['A1', 'A2'], lights: ['learned'], topics: ['food'], repaired: true }, 30, true)
    expect(parseRoundQuery(new URLSearchParams(query))).toEqual({
      filters: { levels: ['A1', 'A2'], lights: ['learned'], topics: ['food'], origins: [], repaired: true }, size: 30, weakestFirst: true,
    })
    expect(parseRoundQuery(new URLSearchParams('tipo=custom'))).toEqual({ filters: { ...NO_FILTERS, origins: [], repaired: false }, size: 20, weakestFirst: false })
  })

  it('tags each card with its origins: map, shop theme, Coringas, Porta-luvas, Rádio', () => {
    const health3 = packs.find((p) => p.id === 'en:pack:health-3')!
    expect(packTag(health3)).toBe('pack:health-3')
    const own = { id: 'ex:7', lemma: 'groovy' } as RoundCandidate['sense']
    const out = roundCandidates(
      [answered(a1[0].id, true), answered(health3.senses[0].id, true), answered(wildcards[0].senses.at(-1)!.id, true), answered('ex:7', true), answered('ex:8', true)],
      new Set(),
      [{ senseId: a1[0].id, song: { genre: 'rock' } }, { senseId: 'ex:7', sense: own, deck: { shelf: 'finds' } }],
    )
    expect(out.map((c) => c.origins)).toEqual([['map', 'radio:rock'], ['pack:health-3'], ['wild'], ['finds']])
  })

  it('the Funilaria is one more origin of a personalized card, and never takes a share of its own', () => {
    const cards = a1.slice(0, 10).map((s) => answered(s.id, true))
    const pool = roundCandidates(cards, new Set(), [], new Set([a1[0].id]))
    expect(pool[0].origins).toEqual(['map', 'bodyshop'])
    const only = { ...NO_FILTERS, origins: ['bodyshop'] }
    expect(pool.filter((c) => matchesFilters(c, only)).map((c) => c.sense.id)).toEqual([a1[0].id])
    expect(pickRound(pool.slice(0, 1), 20, false, now, Math.random, only)).toHaveLength(1)
    expect(matchesFilters(pool[0], { ...only, levels: ['A1'] })).toBe(true)
    expect(matchesFilters(pool[0], { ...only, levels: ['B1'] })).toBe(false)
    // Without the filter, the edited card is drawn with the map's cards, like any other.
    let drawn = 0
    for (let i = 0; i < 300; i++) if (pickRound(pool, 2, false, now).some((c) => c.sense.id === a1[0].id)) drawn++
    expect(drawn).toBeLessThan(120)
  })

  it('the level is the map leg: other origins come in only when chosen', () => {
    const health = packs.find((p) => p.id === 'en:pack:health-1')!
    const [mapA1, pack] = roundCandidates([answered(a1[0].id, true), answered(health.senses[0].id, true)])
    expect(matchesFilters(pack, { ...NO_FILTERS, levels: ['A1'] })).toBe(false)
    expect(matchesFilters(pack, { ...NO_FILTERS, levels: ['A1'], origins: ['map', 'pack:health-1'] })).toBe(true)
    expect(matchesFilters(mapA1, { ...NO_FILTERS, origins: ['pack:health-1'] })).toBe(false)
    expect(matchesFilters(mapA1, { ...NO_FILTERS, levels: ['A2'], origins: ['map', 'pack:health-1'] })).toBe(false)
  })

  it('splits the round evenly among origins; what a small one lacks goes to the others', () => {
    expect(splitQuota([300, 50, 4], 20)).toEqual([8, 8, 4])
    expect(splitQuota([300, 50, 40], 21)).toEqual([7, 7, 7])
    expect(splitQuota([3, 2], 20)).toEqual([3, 2])
    const map = roundCandidates(a1.slice(0, 30).map((s) => answered(s.id, true)))
    const radio = roundCandidates(a2.slice(0, 3).map((s) => answered(s.id, true)), new Set(), a2.slice(0, 3).map((s) => ({ senseId: s.id, song: { genre: 'pop' } })))
    const round = pickRound([...map, ...radio], 10, false, now)
    expect(round.filter((c) => c.origins.includes('radio:pop'))).toHaveLength(3)
    expect(round).toHaveLength(10)
  })
})
