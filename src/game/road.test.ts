import { describe, expect, it } from 'vitest'
import { cities, phases } from '../content/index.ts'
import type { BossAttempt } from '../db/db.ts'
import { customsId } from './customs.ts'
import { tripState } from './features.ts'
import { routeProgress, unlockedPhaseIds } from './progress.ts'
import { bossMedals, halfOf, nextMedalText, pendingCities, roadOf } from './road.ts'
import { roadNotices } from './roadNotices.ts'

const at = new Date('2026-12-29T12:00:00Z')
/** Attempts from scores (%), one per city from the first one on; other tests by id. */
const tries = (scores: number[], extra: Record<string, number> = {}): BossAttempt[] =>
  [...scores.map((pct, i) => [cities[i].phaseId, pct] as const), ...Object.entries(extra)].map(([phaseId, pct]) => ({ phaseId, at, correct: pct, total: 100, passed: pct >= 70 }))
const gold = (n: number): number[] => Array(n).fill(80)
const stopAt = (a: BossAttempt[]) => {
  const { stop } = roadOf(cities, a)
  if (stop.kind === 'city') return `${stop.city.number}${stop.blockedBy ? ` waits ${stop.blockedBy.number}` : ''}`
  if (stop.kind === 'customs') return `customs ${stop.cefr}${stop.blockedBy ? ` waits ${stop.blockedBy.number}` : ''}`
  return stop.kind === 'half' ? `half ${stop.after.number}` : 'end'
}

describe('the road with 🏆, 🥈 and 🥉', () => {
  it('gives the medals at 70, 50 and 30%, and none to a test left in the middle', () => {
    const medals = bossMedals([...tries([70, 69, 50, 49, 30, 29]), { phaseId: cities[6].phaseId, at, correct: 60, total: 100, passed: false, unfinished: true }])
    expect(cities.slice(0, 7).map((c) => medals.get(c.phaseId))).toEqual(['🏆', '🥈', '🥈', '🥉', '🥉', undefined, undefined])
  })
  it('stays below 30%, and keeps the best medal of several tries', () => {
    expect(stopAt(tries([29]))).toBe('1')
    expect(stopAt([...tries([55]), ...tries([10])])).toBe('2')
  })
  it('goes on with 🥈 up to the customs', () => {
    expect(stopAt(tries(Array(5).fill(50)))).toBe('6')
    expect(stopAt(tries(Array(12).fill(50)))).toBe('customs A1')
  })
  it('stops two cities after a 🥉, or after two in a row, until the first turns 🥈', () => {
    expect(stopAt(tries([80, 40]))).toBe('3')
    expect(stopAt(tries([80, 40, 80]))).toBe('4')
    expect(stopAt(tries([80, 40, 80, 80]))).toBe('5 waits 2')
    expect(stopAt(tries([80, 40, 40]))).toBe('4 waits 2')
    expect(stopAt([...tries([80, 40, 40]), ...tries([80, 50])])).toBe('4')
    expect(stopAt(tries([...gold(9), 40, 80, 80]))).toBe('customs A1 waits 10')
    expect(stopAt(tries([...gold(11), 40]))).toBe('customs A1')
  })
  it('opens the next leg only with 🏆 in every city: whole with 🏆 at the customs, half with 🥈', () => {
    const a1 = customsId('A1')
    expect(stopAt(tries([...gold(11), 60], { [a1]: 90 }))).toBe('customs A1')
    expect(stopAt(tries(gold(12), { [a1]: 49 }))).toBe('customs A1')
    expect(stopAt(tries(gold(12), { [a1]: 50 }))).toBe('13')
    expect(stopAt(tries(gold(18), { [a1]: 50 }))).toBe('half 18')
    expect(stopAt(tries(gold(18), { [a1]: 70 }))).toBe('19')
    expect(['A2', 'B1', 'B2'].map((l) => halfOf(cities.filter((c) => c.cefr === l)).number)).toEqual([18, 37, 65])
  })
  it('ends with every 🏆; a 🥈 at the last customs keeps waiting there', () => {
    const customs = { [customsId('A1')]: 80, [customsId('A2')]: 80, [customsId('B1')]: 80 }
    expect(stopAt(tries(gold(80), { ...customs, [customsId('B2')]: 80 }))).toBe('end')
    expect(stopAt(tries(gold(80), { ...customs, [customsId('B2')]: 60 }))).toBe('customs B2')
  })
  it('shows pending cities, and never opens words past the half', () => {
    const progress = routeProgress(cities, phases, [], tries([80, 40, 40]))
    expect(progress.slice(0, 5).map((p) => p.status)).toEqual(['done', 'pending', 'pending', 'current', 'ahead'])
    expect(progress[3].blockedBy?.number).toBe(2)
    const half = tries(gold(18), { [customsId('A1')]: 60 })
    expect(unlockedPhaseIds(cities, half, undefined, { phases, cards: [] }).size).toBe(18)
    expect(routeProgress(cities, phases, [], half)[18]).toMatchObject({ status: 'ahead', closed: true })
  })
  it('opens the parts of the panel when the trip goes past, not only with the 🏆', () => {
    expect(tripState(tries([80, 50, 40])).beaten).toEqual(new Set(cities.slice(0, 3).map((c) => c.phaseId)))
    expect(tripState(tries([...gold(11), 60], { [customsId('A1')]: 60 })).beaten.has(customsId('A1'))).toBe(false)
    expect(tripState(tries(gold(12), { [customsId('A1')]: 60 })).beaten.has(customsId('A1'))).toBe(true)
  })
  it('tells what is missing, in one notice for what stops the trip and one for the others', () => {
    const attempts = tries([60, 45, 80, 55])
    const road = roadOf(cities, attempts)
    expect(pendingCities(cities, road).map((c) => c.number)).toEqual([1, 2, 4])
    const [stop, rest] = roadNotices(cities, road, attempts)
    expect(stop).toMatchObject({ id: `silver:${cities[1].phaseId}`, group: 'attention' })
    expect(rest).toMatchObject({ id: 'trophies', group: 'reminder', title: '2 cidades esperam o 🏆' })
    expect(rest.text).not.toContain(cities[1].name)
    expect(roadNotices(cities, roadOf(cities, tries(gold(3))), tries(gold(3)))).toEqual([])
    expect(nextMedalText('🥉', 45)).toBe('🥉 45% · o 🥈 pede 50%')
  })
})
