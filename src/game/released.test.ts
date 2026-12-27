import { describe, expect, it } from 'vitest'
import { cities, phases } from '../content/index.ts'
import type { BossAttempt } from '../db/db.ts'
import { nextTryAt } from './boss.ts'
import { testFuel } from './bossBonus.ts'
import { crownTests, platinumGroups } from './crowns.ts'
import { customsId, customsPassed } from './customs.ts'
import { tripState } from './features.ts'
import { frontier, legOnMap, pictureLook, tripOnMap } from './illustratedMap.ts'
import { PANORAMA_LEGS } from '../content/illustratedMap.ts'
import { placementId, placementRows } from './placement.ts'
import { routeProgress } from './progress.ts'
import { releasedByOldRule, releasedCities } from './released.ts'
import { bestPct, cityTestsByLeg, realTries, testStats } from './testStats.ts'

const at = new Date('2026-12-27T12:00:00Z')
const legCities = (leg: 'A1' | 'A2') => cities.filter((c) => c.cefr === leg)
const pass = (leg: 'A1' | 'A2', correct = 35): BossAttempt[] => [
  { phaseId: placementId(leg), at, correct, total: 50, passed: true },
  ...placementRows(leg, legCities(leg), correct, 50, at),
]
const win = (phaseId: string): BossAttempt => ({ phaseId, at: new Date(+at + 1000), correct: 18, total: 20, passed: true })
const gold = (attempts: BossAttempt[]) =>
  platinumGroups(crownTests({ route: cities, attempts, lessons: [], packs: [] }), attempts).reduce((sum, g) => sum + g.gold, 0)

describe('cities released by a placement test', () => {
  const a1 = legCities('A1')
  it('gives one gold (the customs, with the real score) and none for the cities', () => {
    expect(gold(pass('A1'))).toBe(1)
    expect(bestPct(customsId('A1'), pass('A1'))).toBe(70)
    expect(bestPct(a1[0].phaseId, pass('A1'))).toBeUndefined()
    expect(gold([...pass('A1'), win(a1[0].phaseId)])).toBe(2)
  })
  it('counts the test once in the reports', () => {
    expect(realTries(pass('A1')).map((a) => a.phaseId)).toEqual([placementId('A1')])
  })
  it('moves the motorhome on, with every boss of the leg open and in any order', () => {
    const progress = routeProgress(cities, phases, [], pass('A1'))
    expect(progress.slice(0, 12).every((p) => p.status === 'released' && p.bossReady)).toBe(true)
    expect(progress[12].status).toBe('current')
    expect(nextTryAt(a1[5].phaseId, pass('A1'), at)).toEqual(at)
    const after = [...pass('A1'), win(a1[5].phaseId)]
    expect(routeProgress(cities, phases, [], after)[5].status).toBe('done')
    expect(nextTryAt(a1[5].phaseId, after, at)).toBeNull()
  })
  it('works with two tests in a row', () => {
    const both = [...pass('A1'), ...pass('A2', 45)]
    const progress = routeProgress(cities, phases, [], both)
    expect(progress.findIndex((p) => p.status === 'current')).toBe(24)
    expect(gold(both)).toBe(2)
    const trip = tripOnMap(progress.map((p) => p.status), customsPassed(both), false)
    expect(frontier(trip)).toBe(25)
    expect(legOnMap(PANORAMA_LEGS[0], trip)).toBe('done')
    expect(pictureLook(3, 'city', trip)).toBe('color')
    expect(pictureLook(3, 'boss', trip)).toBe('grey')
  })
  it('keeps the parts and the ⛽, which a later win does not pay again', () => {
    expect(tripState(pass('A1')).beaten.has(a1[11].phaseId)).toBe(true)
    expect(testFuel([...pass('A1'), win(a1[0].phaseId)])).toBe(testFuel(pass('A1')))
  })
  it('lists the leg with its customs in the Dashboard', () => {
    const { next, legs } = cityTestsByLeg(testStats(pass('A1')), cities)
    expect(next).toBeUndefined()
    expect(legs.map((l) => [l.cefr, l.beaten])).toEqual([['A1', 0]])
  })
  it('reads the tests passed before 1.248 the same way, and tells the traveler', () => {
    const old = pass('A1').map(({ released: _released, ...a }) => a)
    // The oldest ones have no `skipped` either, only the time of the test.
    const oldest = old.map(({ skipped: _skipped, ...a }) => a)
    for (const attempts of [old, oldest]) {
      expect(releasedCities(attempts).size).toBe(12)
      expect(gold(attempts)).toBe(1)
      expect(releasedByOldRule(attempts)).toBe(true)
    }
    expect(releasedByOldRule(pass('A1'))).toBe(false)
    expect(releasedByOldRule([...old, ...a1.map((c) => win(c.phaseId))])).toBe(false)
  })
})
