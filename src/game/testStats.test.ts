import { describe, expect, it } from 'vitest'
import { cityTestsByLeg, realTries, recordNote, testDates, testStats, trailBossSummary } from './testStats.ts'

const day = (n: number) => new Date(2026, 10, n, 12)

describe('test stats', () => {
  it('groups tries per test with best, average and evolution', () => {
    const stats = testStats([
      { phaseId: 'en:a1:01', at: day(1), correct: 10, total: 20, passed: false },
      { phaseId: 'en:a1:01', at: day(2), correct: 16, total: 20, passed: true },
      { phaseId: 'school:cnh', at: day(3), correct: 0, total: 30, passed: false, unfinished: true },
    ])
    expect(stats.map((s) => s.id)).toEqual(['school:cnh', 'en:a1:01'])
    expect(stats[1]).toMatchObject({ passed: true, best: 80, average: 65 })
    expect(stats[1].tries.map((t) => t.pct)).toEqual([50, 80])
    expect(stats[0].tries[0].unfinished).toBe(true)
  })
  it('leaves out the cities finished by a placement test', () => {
    const at = day(5)
    const attempts = [
      { phaseId: 'placement:A1', at, correct: 40, total: 50, passed: true },
      { phaseId: 'en:a1:01', at, correct: 40, total: 50, passed: true },
      { phaseId: 'en:a1:02', at: day(6), correct: 40, total: 50, passed: true, skipped: true },
    ]
    expect(realTries(attempts).map((a) => a.phaseId)).toEqual(['placement:A1'])
  })
})

describe('trailBossSummary', () => {
  it('is empty while the mini boss was never taken', () => {
    expect(trailBossSummary(undefined)).toBeUndefined()
    expect(trailBossSummary({ best: 0, total: 0 })).toBeUndefined()
  })
  it('gives the gold medal and the best score once beaten', () => {
    expect(trailBossSummary({ best: 8, total: 10, passedAt: day(3) })).toMatchObject({ medal: '🥇', detail: 'vencido · melhor nota 80%' })
  })
  it('gives the medal of the best score while not beaten (never gold)', () => {
    expect(trailBossSummary({ best: 11, total: 20 })).toMatchObject({ medal: '🥈', detail: 'melhor nota 55% · ainda não vencido' })
    expect(trailBossSummary({ best: 3, total: 10 })).toMatchObject({ medal: '🥉', detail: 'melhor nota 30% · ainda não vencido' })
    expect(trailBossSummary({ best: 8, total: 10 })?.medal).toBe('🥈')
    expect(trailBossSummary({ best: 9, total: 20 })?.medal).toBe('🥉')
    expect(trailBossSummary({ best: 5, total: 20 })?.medal).toBe('')
  })
})

describe('city bosses by level', () => {
  const route = [
    { phaseId: 'a1', cefr: 'A1' as const }, { phaseId: 'a2', cefr: 'A1' as const },
    { phaseId: 'b1', cefr: 'A2' as const }, { phaseId: 'b2', cefr: 'A2' as const },
  ]
  const at = (n: number) => new Date(2026, 10, n, 12)
  it('shows a level only after its first boss is beaten, with the boss being tried on top', () => {
    const tests = testStats([
      { phaseId: 'a1', at: at(1), correct: 15, total: 20, passed: true },
      { phaseId: 'a2', at: at(2), correct: 15, total: 20, passed: true },
      { phaseId: 'customs:A1', at: at(2), correct: 40, total: 50, passed: true },
      { phaseId: 'b1', at: at(3), correct: 5, total: 20, passed: false },
    ])
    const { next, legs } = cityTestsByLeg(tests, route)
    expect(next?.id).toBe('b1')
    // The customs is listed with its leg but does not count as a city.
    expect(legs.map((l) => [l.cefr, l.name, l.beaten, l.total, l.tests.length])).toEqual([['A1', 'Brasil', 2, 2, 3]])
    const atCustoms = cityTestsByLeg(testStats([...[1, 2].map((n) => ({ phaseId: `a${n}`, at: at(n), correct: 15, total: 20, passed: true })), { phaseId: 'customs:A1', at: at(3), correct: 20, total: 50, passed: false }]), route)
    expect(atCustoms.next?.id).toBe('customs:A1')
    const later = cityTestsByLeg(testStats([...[1, 2].map((n) => ({ phaseId: `a${n}`, at: at(n), correct: 15, total: 20, passed: true })), { phaseId: 'customs:A1', at: at(3), correct: 40, total: 50, passed: true }, { phaseId: 'b1', at: at(4), correct: 15, total: 20, passed: true }]), route)
    expect(later.next).toBeUndefined()
    // A 🥈 opened the road: that boss is listed in its level, and the next one is on top.
    const silver = cityTestsByLeg(testStats([{ phaseId: 'a1', at: at(1), correct: 10, total: 20, passed: false }, { phaseId: 'a2', at: at(2), correct: 5, total: 20, passed: false }]), route)
    expect(silver.next?.id).toBe('a2')
    expect(silver.legs[0].tests.map((t) => t.id)).toContain('a1')
    expect(later.legs.map((l) => l.cefr)).toEqual(['A1', 'A2'])
  })
})

describe('best try and dates', () => {
  /** One test from [day, score] pairs; it is beaten at 70, and a null score was left in the middle. */
  const test = (...tries: [number, number | null][]) => testStats(tries.map(([d, pct]) => ({ phaseId: 'en:a1:01', at: day(d), correct: pct ?? 0, total: 100, passed: (pct ?? 0) >= 70, unfinished: pct === null })))[0]
  const lines = (...tries: [number, number | null][]) => testDates(test(...tries)).map((l) => `${l.label}: ${l.date}`)

  it('marks a single best try, the first one with the best score', () => {
    const beaten = test([1, 50], [2, 60], [6, 75], [7, 60], [8, 65])
    expect(beaten.bestTry).toBe(beaten.tries[2])
    expect(beaten.average).toBe(62)
    const improved = test([1, 60], [2, 90], [3, 100], [4, 100])
    expect(improved.bestTry).toBe(improved.retakes[0])
    expect(test([1, null]).bestTry).toBeUndefined()
  })
  it('writes one date when the best score came on the same day', () => {
    expect(lines([1, 50], [6, 75], [7, 65])).toEqual(['Vencido em: 06/11/2026'])
    expect(lines([1, 60])).toEqual(['Melhor nota em: 01/11/2026'])
  })
  it('writes both dates when the days differ', () => {
    expect(lines([13, 90], [15, 100])).toEqual(['Vencido em: 13/11/2026', 'Melhor nota em: 15/11/2026'])
    expect(lines([1, 60], [3, 50])).toEqual(['Última prova em: 03/11/2026', 'Melhor nota em: 01/11/2026'])
    expect(lines([1, null])).toEqual(['Última prova em: 01/11/2026'])
  })
})

describe('average and record note', () => {
  it('averages every finished try, retakes included, leaving out the ones left in the middle', () => {
    const [stats] = testStats([
      { phaseId: 'en:a1:01', at: day(1), correct: 4, total: 20, passed: false, unfinished: true },
      { phaseId: 'en:a1:01', at: day(2), correct: 12, total: 20, passed: false },
      { phaseId: 'en:a1:01', at: day(3), correct: 16, total: 20, passed: true },
      { phaseId: 'en:a1:01', at: day(4), correct: 18, total: 20, passed: true },
    ])
    expect(stats.average).toBe(77)
  })
  it('has no average when every try was left in the middle', () => {
    const [stats] = testStats([{ phaseId: 'school:cnh', at: day(1), correct: 0, total: 30, passed: false, unfinished: true }])
    expect(stats.average).toBeUndefined()
  })
  it('tells a new record, a tie and a lower score apart', () => {
    expect(recordNote(undefined, 80)).toBeUndefined()
    expect(recordNote(70, 95)).toMatchObject({ tone: 'up', icon: '🎊' })
    expect(recordNote(70, 95)?.text).toContain('Faltam só 5 pontos')
    expect(recordNote(85, 100)).toMatchObject({ tone: 'up', icon: '💯' })
    expect(recordNote(85, 85)).toMatchObject({ tone: 'same', icon: '🎯' })
    expect(recordNote(75, 60)).toMatchObject({ tone: 'down', icon: '💪' })
  })
})
