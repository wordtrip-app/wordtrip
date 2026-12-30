import { describe, expect, it } from 'vitest'
import type { SchoolLesson } from '../db/db.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { conquestCard } from '../share/cards.ts'
import { CARD_POINTS, recordId } from '../whoami/game.ts'
import { ACHIEVEMENTS, badgeId, badgesToKeep, muralItems, trailAchievements } from './achievements.ts'
import { TRAIL_BOSSES } from './trailBosses.ts'

const day = (n: number) => new Date(2026, 0, n)
const row = (id: string, at?: Date): SchoolLesson => ({ id, best: 8, total: 10, passedAt: at })
const grammar = TRAIL_BOSSES.filter((b) => b.trail === 'Gramática').map((b, i) => row(b.id, day(1 + (i % 20))))
const cards = DECKS.flatMap((d) => d.cards)
const golden: SchoolLesson[] = cards.map((c, i) => ({ id: recordId(c.id), best: CARD_POINTS, total: CARD_POINTS, playedAt: day(1 + (i % 9)) }))

describe('conquests of the trails', () => {
  it('gives a trail its conquest when every boss is beaten, dated by the last one', () => {
    expect(trailAchievements(grammar.slice(1)).has('grammar')).toBe(false)
    expect(trailAchievements(grammar.map((l, i) => (i ? l : { ...l, passedAt: undefined }))).has('grammar')).toBe(false)
    const last = Math.max(...grammar.map((l) => l.passedAt!.getTime()))
    expect(trailAchievements(grammar).get('grammar')?.getTime()).toBe(last)
    expect([...trailAchievements([]).keys()]).toEqual([])
  })

  it('exists for every trail of the course', () => {
    const all = trailAchievements([...TRAIL_BOSSES.map((b) => row(b.id, day(3))), ...golden])
    expect([...all.keys()].sort()).toEqual(['dictation', 'directions', 'grammar', 'ipa', 'numbers', 'whoami', 'wildcards'])
  })

  it('asks for gold in every deck of Who am I?', () => {
    expect(trailAchievements(golden).get('whoami')).toEqual(day(9))
    const firstDeck = new Set(DECKS[0].cards.map((c) => recordId(c.id)))
    // Half of the points in one deck: 🥈.
    expect(trailAchievements(golden.map((l) => (firstDeck.has(l.id) ? { ...l, best: CARD_POINTS / 2 } : l))).has('whoami')).toBe(false)
  })

  it('keeps a conquest once won, even with a boss missing later', () => {
    const kept = badgesToKeep(grammar)
    expect(kept.map((l) => l.id)).toEqual([badgeId('grammar')])
    expect(badgesToKeep([...grammar, ...kept])).toEqual([])
    expect(trailAchievements([...grammar.slice(1), ...kept]).get('grammar')).toEqual(kept[0].passedAt)
  })
})

describe('Mural de conquistas', () => {
  const items = muralItems({
    lessons: [...grammar, row('rival:1', day(5)), row('rival:2', day(9)), row('rival:3')], attempts: [],
    rewards: [{ phaseId: 'x:1', text: 'Um açaí', claimedAt: day(6) }, { phaseId: 'x:2', text: 'Cinema' }, { phaseId: 'x:3', text: 'Pizza', claimedAt: day(7) }],
    cityName: (id) => (id === 'x:1' ? 'Salvador' : undefined),
  })

  it('lists the trails, each win over the rival and the rewards already won', () => {
    expect(items.map((i) => i.key)).toEqual(['grammar', 'rival:1', 'rival:2', 'x:1', 'x:3'])
    expect(items[2].about).toContain('2ª vez')
  })

  it('writes the reward on the sign and the city on the postmark', () => {
    expect(items[3]).toMatchObject({ name: 'Um açaí', sign: 'Um açaí', mark: 'SALVADOR' })
    expect(items[4].mark).toBe(ACHIEVEMENTS.reward.mark)
  })

  it('shares the reward in words until the present is drawn', () => {
    expect(conquestCard(items[3]).lines[0]).toBe('Um açaí')
    const drawn = conquestCard(items[3], 'present.webp')
    expect(drawn.lines).toHaveLength(1)
    expect(drawn.art).toMatchObject({ kind: 'conquest', sign: 'Um açaí', mark: 'SALVADOR' })
  })
})
