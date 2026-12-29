import { createEmptyCard } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import { cities, phases } from '../content/index.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'
import { customsId, customsPool, isLegEnd } from './customs.ts'
import { customsStatus, waitingCustoms } from './road.ts'
import { routeProgress, unlockedPhaseIds } from './progress.ts'

const now = new Date('2026-12-11T12:00:00Z')
const win = (phaseId: string): BossAttempt => ({ phaseId, at: now, correct: 18, total: 20, passed: true })
const a1 = cities.filter((c) => c.cefr === 'A1')
const a1Wins = a1.map((c) => win(c.phaseId))

describe('customs (🛂 Aduana)', () => {
  it('sits after the last city of each leg', () => {
    expect(isLegEnd(a1[11], cities)).toBe(true)
    expect(isLegEnd(a1[10], cities)).toBe(false)
    expect(isLegEnd(cities[cities.length - 1], cities)).toBe(true)
  })
  it('opens after the boss of the last city and closes the leg when passed', () => {
    expect(customsStatus(a1, a1Wins.slice(0, 11))).toBe('ahead')
    expect(customsStatus(a1, a1Wins)).toBe('current')
    expect(waitingCustoms(cities, a1Wins)).toBe('A1')
    expect(customsStatus(a1, [...a1Wins, win(customsId('A1'))])).toBe('done')
    expect(waitingCustoms(cities, [...a1Wins, win(customsId('A1'))])).toBeNull()
  })
  it('keeps the next leg closed until the customs is passed', () => {
    const buenosAires = cities[a1.length].phaseId
    expect(unlockedPhaseIds(cities, a1Wins).has(buenosAires)).toBe(false)
    expect(unlockedPhaseIds(cities, [...a1Wins, win(customsId('A1'))]).has(buenosAires)).toBe(true)
    const waiting = routeProgress(cities, phases, [], a1Wins)
    expect(waiting.find((p) => p.status === 'current')).toBeUndefined()
    expect(waiting[a1.length].status).toBe('ahead')
    expect(routeProgress(cities, phases, [], [...a1Wins, win(customsId('A1'))])[a1.length].status).toBe('current')
  })
  it('asks the studied words of every city of the leg', () => {
    const card = (senseId: string) => ({ senseId, fsrs: createEmptyCard(now) }) as unknown as StudyCard
    const studied = [phases[0].senses[0], phases[11].senses[0], phases[12].senses[0]].map((s) => card(s.id))
    expect(customsPool(a1, phases, studied).map((s) => s.id)).toEqual([phases[0].senses[0].id, phases[11].senses[0].id])
  })
})
