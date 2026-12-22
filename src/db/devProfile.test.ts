import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { WordTripDB } from './db.ts'
import { copyTrip, wipeTrip } from './devProfile.ts'

const now = new Date('2026-12-22T12:00:00Z')

describe('developer test profile', () => {
  it('starts as a copy, and what changes there stays there', async () => {
    const real = new WordTripDB('dev-real')
    const test = new WordTripDB('dev-test')
    await real.profile.put({ id: 'me', name: 'R', character: 'male', pet: 'cat', motorhomeName: 'Pé na Estrada', language: 'en', createdAt: now })
    await real.bossAttempts.add({ phaseId: 'en:a1:01', at: now, correct: 18, total: 20, passed: true })
    await copyTrip(real, test)
    expect((await test.profile.get('me'))?.name).toBe('R')
    await test.bossAttempts.add({ phaseId: 'en:a1:02', at: now, correct: 20, total: 20, passed: true })
    await test.profile.update('me', { name: 'Teste' })
    expect(await real.bossAttempts.count()).toBe(1)
    expect((await real.profile.get('me'))?.name).toBe('R')
  })

  it('can start from zero', async () => {
    const test = new WordTripDB('dev-test-2')
    await test.profile.put({ id: 'me', name: 'X', character: 'female', pet: 'none', motorhomeName: 'M', language: 'en', createdAt: now })
    await wipeTrip(test)
    expect(await test.profile.count()).toBe(0)
  })
})
