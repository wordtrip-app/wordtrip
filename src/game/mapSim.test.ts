import { describe, expect, it } from 'vitest'
import { customsPassed } from './customs.ts'
import { waitingCustoms } from './road.ts'
import { finalTrophy } from './finalBoss.ts'
import { citiesAt, isMapAttempt, simStops, stopAfterCity, simulatedAttempts, simulatedNotices, stopsBeaten } from './mapSim.ts'
import { routeCities } from './route.ts'
import { tripState } from './features.ts'

const route = routeCities()
const stops = simStops(route)
const now = new Date('2026-12-23T12:00:00')

describe('trip simulator', () => {
  it('stops at every city, at the customs of each leg and at the Final Boss', () => {
    expect(stops).toHaveLength(85)
    expect(stops[11].ids).toEqual([route[11].phaseId])
    expect(stops[12].ids).toEqual(['customs:A1'])
    expect(stops[13].ids).toEqual([route[12].phaseId])
  })

  it('beating the last city of a leg leaves the trip at the customs', () => {
    expect(waitingCustoms(route, simulatedAttempts(stops, 12, now))).toBe('A1')
    const after = simulatedAttempts(stops, 13, now)
    expect(waitingCustoms(route, after)).toBeNull()
    expect([...customsPassed(after)]).toEqual(['A1'])
  })

  it('goes from nothing beaten to the trophy, and reads the point back', () => {
    for (const n of [0, 1, 12, 13, 84, 85]) expect(stopsBeaten(stops, simulatedAttempts(stops, n, now))).toBe(n)
    expect(finalTrophy(simulatedAttempts(stops, 85, now))).toBe(true)
    expect(tripState(simulatedAttempts(stops, 1, now), 'zero').license).toBe(true)
  })

  it('goes from a city number to its stop and back', () => {
    expect([0, 7, 12, 13, 80].map((n) => stopAfterCity(stops, n))).toEqual([0, 7, 12, 14, 83])
    for (const n of [0, 7, 12, 13, 80]) expect(citiesAt(stops, stopAfterCity(stops, n))).toBe(n)
    expect(citiesAt(stops, 13)).toBe(12) // the A1 customs passed
  })

  it('stands in for the map only, not for packs or the CNH', () => {
    const attempt = (phaseId: string) => ({ phaseId, at: now, correct: 1, total: 1, passed: true })
    expect(['en:a1:01', 'customs:B1', 'final:2'].map((id) => isMapAttempt(attempt(id), route))).toEqual([true, true, true])
    expect(['pack:en:pack:sports-1', 'school:cnh', 'placement:A1'].map((id) => isMapAttempt(attempt(id), route))).toEqual([false, false, false])
  })

  it('brings back only the notices of the last boss', () => {
    // Stop 2 opens the Oficina, stop 1 the Caravana.
    const memory = { 'part:workshop': { okAt: 'x' }, 'map-reveal:3': { okAt: 'x' }, 'install': { okAt: 'x' } }
    const next = simulatedNotices(memory, stops, 2, now)
    expect(next['part:workshop']).toBeUndefined()
    expect(next['map-reveal:3']).toBeUndefined()
    expect(next['part:caravan']?.okAt).toBeDefined()
    expect(next.install).toEqual({ okAt: 'x' })
  })
})
