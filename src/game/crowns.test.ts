import { describe, expect, it } from 'vitest'
import { cities, packs } from '../content/index.ts'
import type { BossAttempt, SchoolLesson } from '../db/db.ts'
import { EXAM_ID } from '../school/quiz.ts'
import { customsId } from './customs.ts'
import { releasedShopDecks, SHOP_DECKS } from '../content/en/whoami/shop.ts'
import { completion, completionPct, crownTests, platinumGroups, platinumScore, type CrownTest } from './crowns.ts'
import { finalRoundId } from './finalBoss.ts'
import { packBossId, SHELVES } from './shop.ts'
import { TRAIL_BOSSES, TRAIL_ICON } from './trailBosses.ts'
import { PLACES } from '../content/en/whoami/places.ts'
import { DECKS } from '../content/en/whoami/index.ts'

const at = new Date('2026-12-12T12:00:00Z')
const run = (phaseId: string, correct: number, total: number, extra: Partial<BossAttempt> = {}): BossAttempt =>
  ({ phaseId, at, correct, total, passed: correct / total >= 0.7, ...extra })
const input = (attempts: BossAttempt[], lessons: SchoolLesson[] = []) => ({ route: cities, attempts, lessons, packs })

describe('crowns (💎 Platina and 💯 Zerar o app)', () => {
  it('lists every test of the app once', () => {
    const tests = crownTests(input([]))
    expect(new Set(tests.map((t) => t.id)).size).toBe(tests.length)
    expect(tests.filter((t) => t.id.startsWith('en:'))).toHaveLength(cities.length)
    expect(tests.filter((t) => t.id.startsWith('customs:'))).toHaveLength(4)
    expect(tests.filter((t) => t.id.startsWith('final:'))).toHaveLength(2)
    expect(tests.filter((t) => t.block === 'shop')).toHaveLength(packs.length)
    expect(tests.every((t) => t.best === 0 && !t.gold)).toBe(true)
  })

  it('counts golds for the Platina, with the two Final Boss rounds as one', () => {
    const city = cities[0].phaseId
    const attempts = [run(city, 18, 20), run(customsId('A1'), 40, 50), run(EXAM_ID, 25, 30), run(finalRoundId(1), 80, 100), run(packBossId(packs[0].id), 20, 20)]
    const groups = platinumGroups(crownTests(input(attempts)), attempts)
    const byId = Object.fromEntries(groups.map((g) => [g.id, g]))
    expect(byId.cities).toMatchObject({ gold: 1, total: cities.length })
    expect(byId.customs).toMatchObject({ gold: 1, total: 4 })
    expect(byId.final).toMatchObject({ gold: 0, total: 1 })
    expect(byId.school.parts![0]).toMatchObject({ name: '🪪 CNH', gold: 1, total: 1 })
    // Shop packs count too, bought or not.
    expect(byId.packs).toMatchObject({ gold: 1, total: packs.length })
    expect(platinumScore(groups).gold).toBe(4)
    expect(platinumScore(groups).won).toBe(false)
  })

  it('wins the Platina with gold everywhere, but not with a city only released by placement', () => {
    const skipped = run(cities[0].phaseId, 0, 1, { passed: true, skipped: true })
    const tests = crownTests(input([skipped])).map((t): CrownTest => (t.id === cities[0].phaseId ? t : { ...t, gold: true }))
    const groups = platinumGroups(tests, [run(finalRoundId(1), 70, 100), run(finalRoundId(2), 70, 100)])
    // A released city is no gold for the Platina and 0% for the 💯 until its boss is beaten.
    expect(platinumScore(groups).won).toBe(false)
    expect(tests.find((t) => t.id === cities[0].phaseId)).toMatchObject({ gold: false, best: 0 })
    const beaten = crownTests(input([skipped, run(cities[0].phaseId, 14, 20)])).map((t): CrownTest => (t.id === cities[0].phaseId ? t : { ...t, gold: true }))
    expect(platinumScore(platinumGroups(beaten, [run(finalRoundId(1), 70, 100), run(finalRoundId(2), 70, 100)])).won).toBe(true)
  })

  it('weighs the 💯 by questions inside each block and 60/25/15 between blocks', () => {
    const tests: CrownTest[] = [
      { id: 'a', name: 'a', block: 'trip', size: 20, best: 1, gold: true },
      { id: 'b', name: 'b', block: 'trip', size: 80, best: 0.5, gold: false },
      { id: 'c', name: 'c', block: 'school', size: 10, best: 0.8, gold: true },
      { id: 'd', name: 'd', block: 'shop', size: 20, best: 0.2, gold: false },
    ]
    const { share, blocks } = completion(tests)
    expect(blocks.map((b) => b.share)).toEqual([0.6, 0.8, 0.2])
    expect(share).toBeCloseTo(0.6 * 0.6 + 0.25 * 0.8 + 0.15 * 0.2)
    expect(blocks[0].closest.map((t) => t.id)).toEqual(['b'])
    expect(completionPct(0.999)).toBe(99)
    expect(completionPct(1)).toBe(100)
  })

  it('counts each Who am I? deck as a test: its best marks over 300, gold at 70%', () => {
    const lessons: SchoolLesson[] = PLACES.slice(0, 21).map((c) => ({ id: `whoami:${c.id}`, best: 10, total: 10 }))
    const tests = crownTests(input([], lessons))
    const deck = tests.find((t) => t.id === 'whoami-deck:places')!
    expect(deck).toMatchObject({ block: 'school', size: 30, best: 0.7, gold: true })
    const groups = platinumGroups(tests, [])
    expect(groups.find((g) => g.id === 'whoami')).toMatchObject({ gold: 1, total: DECKS.filter((d) => d.cards.length).length + releasedShopDecks.length })
    expect(groups.find((g) => g.id === 'school')!.total).toBe(tests.filter((t) => t.block === 'school' && !t.id.startsWith('whoami-deck:')).length) // the CNH and the trails, without the decks
  })

  it('counts the shop decks it is given (developer mode sends all of them)', () => {
    const count = (shopDecks?: typeof SHOP_DECKS) => crownTests({ ...input([]), shopDecks }).filter((t) => t.id.startsWith('whoami-deck:')).length
    expect(count(SHOP_DECKS)).toBe(DECKS.length + SHOP_DECKS.length)
    expect(count()).toBe(DECKS.length + releasedShopDecks.length)
  })

  it('reads the trail mini bosses from their saved rows', () => {
    const boss = TRAIL_BOSSES[0]
    const tests = crownTests(input([], [{ id: boss.id, best: 9, total: 10, passedAt: at }]))
    expect(tests.find((t) => t.id === boss.id)).toMatchObject({ size: 10, best: 0.9, gold: true, block: 'school' })
  })

  it('counts the CNH once, as the first line of the Autoescola, and splits the trails', () => {
    const groups = platinumGroups(crownTests(input([run(EXAM_ID, 9, 10)])), [])
    const school = groups.find((g) => g.id === 'school')!
    expect(groups.some((g) => g.id === 'cnh')).toBe(false)
    expect(school.gold).toBe(1)
    expect(school.parts!.reduce((sum, p) => sum + p.total, 0)).toBe(school.total)
    expect(school.parts!.map((p) => p.name)).toEqual(['🪪 CNH', ...new Set(TRAIL_BOSSES.map((b) => `${TRAIL_ICON[b.trail]} ${b.trail}`))])
    const shop = groups.find((g) => g.id === 'packs')!
    expect(shop.parts!.map((p) => p.name)).toEqual(SHELVES.filter((s) => packs.some((p) => p.shelf === s.shelf)).map((s) => `${s.icon} ${s.name}`))
    expect(shop.parts!.reduce((sum, p) => sum + p.total, 0)).toBe(packs.length)
  })
})
