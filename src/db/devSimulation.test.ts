import 'fake-indexeddb/auto'
import { describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: (k: string, v: string) => { saved[k] = v }, removeItem: (k: string) => { delete saved[k] } })
})

import { cities } from '../content/index.ts'
import { visaRows } from '../game/trips.ts'
import { WordTripDB } from './db.ts'
import { endSimulation, simulateTrip } from './devSimulation.ts'

const visas = async (db: WordTripDB) => (await db.bossAttempts.toArray()).filter((a) => a.visa).length
const askVisa = async (db: WordTripDB) => { await db.bossAttempts.bulkAdd(visaRows('A1', cities, await db.bossAttempts.toArray(), new Date(), 'uk')) }

describe('map simulator and the 🛂 visa of the other trip', () => {
  it('takes the visa back when the simulated trip returns to before the customs', async () => {
    const db = new WordTripDB('sim-visa')
    await simulateTrip(13, db)
    await askVisa(db)
    expect(await visas(db)).toBe(13)
    await simulateTrip(20, db)
    expect(await visas(db)).toBe(13)
    await simulateTrip(12, db)
    expect(await visas(db)).toBe(0)
    await endSimulation(db)
  })

  it('gives back the visa earned before the simulation', async () => {
    const db = new WordTripDB('sim-visa-2')
    await db.bossAttempts.bulkAdd([...cities.slice(0, 12).map((c) => c.phaseId), 'customs:A1'].map((phaseId) => ({ phaseId, at: new Date(), correct: 9, total: 10, passed: true })))
    await askVisa(db)
    await simulateTrip(3, db)
    expect(await visas(db)).toBe(0)
    await endSimulation(db)
    expect(await visas(db)).toBe(13)
    expect(await db.bossAttempts.count()).toBe(26)
  })
})
