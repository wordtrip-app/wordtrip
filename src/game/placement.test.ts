import { customsId } from './customs.ts'
import { describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { citiesA1 as cities } from '../content/en/journey.ts'
import { applySuperEasy, lightOf, newStudyCard } from '../study/scheduler.ts'
import { isSkipped } from '../study/skipped.ts'
import { askedCards, currentPlacementLeg, PLACEMENT_ID, placementBonus, placementId, placementPerfectFuel, placementNextTry, placementState, skippedCards } from './placement.ts'

const now = new Date('2026-11-28T12:00:00Z')
const attempt = (passed: boolean) => ({ phaseId: PLACEMENT_ID, at: now, correct: passed ? 45 : 20, total: 50, passed })

describe('placement test', () => {
  it('gives five tries in total', () => {
    expect(placementState([])).toBe('open')
    expect(placementState([attempt(false)])).toBe('open')
    expect(placementState(Array(4).fill(attempt(false)))).toBe('open')
    expect(placementState(Array(5).fill(attempt(false)))).toBe('used-up')
    expect(placementState([attempt(false), attempt(true)])).toBe('passed')
  })
  it('spreads the tries out: right away, 1 day, 1 week, 1 month', () => {
    const h = 3600_000
    expect(placementNextTry([], now)).toEqual(now)
    expect(placementNextTry([attempt(false)], now)).toEqual(now)
    const two = [attempt(false), attempt(false)]
    expect(placementNextTry(two, now)!.getTime()).toBe(now.getTime() + 24 * h)
    expect(placementNextTry([...two, attempt(false)], now)!.getTime()).toBe(now.getTime() + 24 * 7 * h)
    expect(placementNextTry([...two, attempt(false), attempt(false)], now)!.getTime()).toBe(now.getTime() + 24 * 30 * h)
    const later = new Date(now.getTime() + 25 * h)
    expect(placementNextTry(two, later)).toEqual(later)
    expect(placementNextTry(Array(5).fill(attempt(false)), later)).toBeNull()
  })
  it('gives the km of the skipped leg for each step passed, and extra ⛽ for a perfect score', () => {
    expect(placementBonus([])).toBe(0)
    expect(placementBonus([attempt(false)])).toBe(0)
    expect(placementBonus([attempt(true)])).toBe(6000)
    const perfectA2 = { phaseId: placementId('A2'), at: now, correct: 50, total: 50, passed: true }
    expect(placementBonus([attempt(true), perfectA2])).toBe(6000 + 9000)
    expect(placementPerfectFuel([attempt(true), perfectA2])).toBe(900)
  })
  it('grades the words asked: right goes green for 21 to 60 days, wrong goes red, 3 a day', () => {
    const ids = phases[0].senses.slice(0, 10).map((s) => s.id)
    const cards = askedCards(ids.map((senseId, i) => ({ senseId, right: i < 5 })), [], now)
    for (const c of cards.slice(0, 5)) {
      expect(lightOf(c.fsrs)).toBe('learned')
      expect(c.fsrs.scheduled_days).toBeGreaterThanOrEqual(21)
      expect(c.fsrs.scheduled_days).toBeLessThanOrEqual(60)
    }
    expect(cards.slice(5).every((c) => lightOf(c.fsrs) === 'discovering')).toBe(true)
    expect(cards.slice(5).map((c) => Math.floor((c.fsrs.due.getTime() - now.getTime()) / 86_400_000))).toEqual([0, 0, 0, 1, 1])
    expect(cards.some(isSkipped)).toBe(false)
  })
  it('shares the days of the wrong words between two tests in a row', () => {
    const wrong = (from: number) => phases[0].senses.slice(from, from + 6).map((s) => ({ senseId: s.id, right: false }))
    const first = askedCards(wrong(0), [], now)
    const later = new Date(now.getTime() + 20 * 60_000)
    const second = askedCards(wrong(6), first, later)
    const perDay = new Map<number, number>()
    for (const c of [...first, ...second]) {
      const day = Math.floor((c.fsrs.due.getTime() - now.getTime()) / 86_400_000)
      perDay.set(day, (perDay.get(day) ?? 0) + 1)
    }
    expect([...perDay.entries()].sort()).toEqual([[0, 3], [1, 3], [2, 3], [3, 3]])
  })
  it('never brings the next review of a studied word closer for a right answer', () => {
    const before = new Date(now.getTime() - 5 * 86_400_000)
    const known = applySuperEasy(newStudyCard('x', 'route', before), before, () => 0, { min: 200, max: 200 })
    expect(askedCards([{ senseId: 'x', right: true }], [known], now)).toEqual([known])
    expect(lightOf(askedCards([{ senseId: 'x', right: false }], [known], now)[0].fsrs)).toBe('discovering')
  })
  it('adds the other unseen words of the leg as yellow cards of the skipped line', () => {
    const asked = askedCards(phases[0].senses.slice(0, 50).map((s) => ({ senseId: s.id, right: true })), [], now)
    const cards = skippedCards(cities, phases, asked, now)
    expect(cards).toHaveLength(550)
    expect(cards.every(isSkipped)).toBe(true)
    expect(cards.every((c) => lightOf(c.fsrs) === 'learning')).toBe(true)
  })
})

describe('placement steps', () => {
  const beat = (phaseId: string) => ({ phaseId, at: now, correct: 40, total: 50, passed: true })
  it('starts with A1 and moves to A2 once the A1 customs is behind', () => {
    expect(currentPlacementLeg([])).toBe('A1')
    expect(currentPlacementLeg([beat(cities[cities.length - 1].phaseId)])).toBe('A1')
    expect(currentPlacementLeg([beat(customsId('A1'))])).toBe('A2')
    expect(currentPlacementLeg([beat(customsId('A1')), beat(customsId('A2'))])).toBeNull()
  })
  it('keeps the tries of each step apart', () => {
    const a1 = { phaseId: placementId('A1'), at: now, correct: 20, total: 50, passed: false }
    expect(placementState(Array(5).fill(a1), placementId('A1'))).toBe('used-up')
    expect(placementState(Array(5).fill(a1), placementId('A2'))).toBe('open')
  })
})
