import { describe, expect, it } from 'vitest'
import { cities } from '../content/index.ts'
import type { BossAttempt } from '../db/db.ts'
import { customsPassed } from './customs.ts'
import { openedByVisa, releasedCities, withoutReleases } from './released.ts'
import { roadOf } from './road.ts'
import { asOtherTrip, crossedOnEitherTrip, furthestLeg, idOnTrip, otherTripAttempts, tripOf, visaOffer, visaRows } from './trips.ts'

const at = new Date('2026-12-30T12:00:00')
const won = (phaseId: string): BossAttempt => ({ phaseId, at, correct: 9, total: 10, passed: true })
const legOn = (cefr: string, trip: 'us' | 'uk') => [...cities.filter((c) => c.cefr === cefr).map((c) => c.phaseId), `customs:${cefr}`].map((id) => won(idOnTrip(id, trip)))

describe('the two English trips', () => {
  it('tells the trip of each map boss, and finds its twin on the other', () => {
    expect(['en:a1:05', 'customs:A1', 'final:1'].map(tripOf)).toEqual(['us', 'us', 'us'])
    expect(['uk:a1:05', 'customs:uk:A1', 'final:uk:1'].map(tripOf)).toEqual(['uk', 'uk', 'uk'])
    expect(['pack:pets', 'school:cnh', 'placement:A1'].map(tripOf)).toEqual([null, null, null])
    for (const id of ['en:b2:30', 'customs:B1', 'final:2']) expect(idOnTrip(idOnTrip(id, 'uk'), 'us')).toBe(id)
    expect(idOnTrip('pack:pets', 'uk')).toBe('pack:pets')
  })

  it('keeps the cities apart and shares what opened', () => {
    const attempts = [...legOn('A1', 'uk'), won('pack:pets')]
    expect(roadOf(cities, attempts).last).toBe(0)
    expect(crossedOnEitherTrip(cities, attempts).has('en:a1:12')).toBe(true)
    expect(otherTripAttempts(attempts)).toHaveLength(13)
    expect(asOtherTrip(attempts).map((a) => a.phaseId)).toContain('pack:pets')
    expect(furthestLeg(cities, attempts)).toBe('A2')
    expect(furthestLeg(cities, legOn('A1', 'us'))).toBe('A2')
    expect(furthestLeg(cities, [])).toBe('A1')
  })
})

describe('visa', () => {
  it('is offered only for a whole leg finished on the other trip and still closed here', () => {
    expect(visaOffer([], 'uk')).toBeNull()
    expect(visaOffer(legOn('A1', 'us').slice(0, 6), 'uk')).toBeNull()
    expect(visaOffer(legOn('A1', 'us'), 'uk')).toBe('A1')
    expect(visaOffer(legOn('A1', 'us'), 'us')).toBeNull()
    expect(visaOffer([...legOn('A1', 'us'), ...legOn('A1', 'uk')], 'uk')).toBeNull()
  })

  it('goes leg by leg, up to the last one', () => {
    const us = [...legOn('A1', 'us'), ...legOn('A2', 'us'), ...legOn('B1', 'us'), ...legOn('B2', 'us')]
    expect(visaOffer(us, 'uk')).toBe('A1')
    const first = [...us, ...visaRows('A1', cities, us, at, 'uk')]
    expect(visaOffer(first, 'uk')).toBe('A2')
    const second = [...first, ...visaRows('A2', cities, first, at, 'uk')]
    expect(visaOffer(second, 'uk')).toBe('B1')
    const third = [...second, ...visaRows('B1', cities, second, at, 'uk')]
    expect(visaOffer(third, 'uk')).toBe('B2')
    expect(visaOffer([...third, ...visaRows('B2', cities, third, at, 'uk')], 'uk')).toBeNull()
  })

  it('opens the leg without a trophy, and keeps what was really won', () => {
    const uk = legOn('A1', 'uk')
    const attempts = [...uk, won('en:a1:03')]
    const rows = visaRows('A1', cities, attempts, at, 'us')
    expect(rows).toHaveLength(12)
    expect(rows.some((r) => r.phaseId === 'en:a1:03')).toBe(false)
    const all = [...attempts, ...rows]
    expect(customsPassed(all).has('A1')).toBe(true)
    expect(releasedCities(all).has('en:a1:01')).toBe(true)
    expect(openedByVisa(all).has('en:a1:01')).toBe(true)
    expect(withoutReleases(all).map((a) => a.phaseId)).not.toContain('en:a1:01')
    expect(cities[roadOf(cities, all).last].phaseId).toBe('en:a2:01')
  })
})
