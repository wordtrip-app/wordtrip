import { describe, expect, it } from 'vitest'
import type { BossAttempt, Purchase, SchoolLesson, StudyDay } from '../db/db.ts'
import { phases, packs } from '../content/index.ts'
import { fuelBonus, fuelLeft, SPARE_TIRE } from './shop.ts'
import { HOTEL } from './vacation.ts'
import { customsId } from './customs.ts'
import { placementId } from './placement.ts'
import { deckVoucherId } from './vouchers.ts'
import { fuelEntries, fuelStatement, periodRange } from './fuelLedger.ts'

const day = (date: string, xp: number): StudyDay =>
  ({ date, activeSeconds: 900, cardsReviewed: 20, newCards: 5, xp, sessionDone: true, exerciseDone: true }) as StudyDay
const at = (date: string) => new Date(`${date}T12:00:00`)
const attempt = (phaseId: string, date: string, correct: number, total = 10): BossAttempt =>
  ({ phaseId, at: at(date), correct, total, passed: correct / total >= 0.7 })

// Fourteen days in a row in January earn a hotel day that expires unused six months later.
const january = Array.from({ length: 14 }, (_, i) => day(`2026-01-${String(i + 1).padStart(2, '0')}`, 40))
const days = [...january, day('2026-11-20', 300), day('2026-12-10', 250)]
const attempts = [
  attempt(placementId('A1'), '2026-01-02', 10),
  attempt(phases[12].id, '2026-11-20', 6),
  attempt(phases[12].id, '2026-11-21', 9),
  attempt(phases[13].id, '2026-12-10', 10),
  attempt(customsId('A1'), '2026-12-11', 8),
  attempt('pack:pets', '2026-12-11', 10),
]
const purchases: Purchase[] = [
  { itemId: packs[0].id, cost: 999, at: at('2026-11-22') },
  { itemId: SPARE_TIRE.id, cost: SPARE_TIRE.price, at: at('2026-12-01') },
  { itemId: HOTEL.id, cost: 0, at: at('2026-12-02'), usedFor: '2026-12-02' },
  { itemId: deckVoucherId('jobs'), cost: 1000, at: at('2026-12-12') },
]
const lessons: SchoolLesson[] = [{ id: 'rival:1', best: 8, total: 10, passedAt: at('2026-12-05') }]
const now = at('2026-12-18')

describe('fuelEntries', () => {
  const entries = fuelEntries(days, purchases, attempts, lessons, now)
  const tank = fuelLeft(days, purchases, fuelBonus(days, purchases, attempts, lessons, now))

  it('adds up to the tank the app shows', () => {
    expect(entries.reduce((sum, e) => sum + e.amount, 0)).toBe(tank)
  })

  it('dates each fill and spend', () => {
    expect(entries.find((e) => e.kind === 'boss' && e.label === phases[12].city)?.date).toBe('2026-11-21')
    expect(entries.filter((e) => e.kind === 'perfect').map((e) => e.label)).toEqual(expect.arrayContaining([phases[13].city, 'Nivelamento A1']))
    expect(entries.find((e) => e.kind === 'customs')?.label).toBe('Aduana do A1')
    expect(entries.find((e) => e.kind === 'rival')?.date).toBe('2026-12-05')
    expect(entries.find((e) => e.kind === 'hotel')?.amount).toBe(HOTEL.fuelPerExpiredDay)
    expect(entries.some((e) => e.label.includes('Animais') || e.label.startsWith('pack:'))).toBe(false)
    expect(entries.find((e) => e.kind === 'pack')?.amount).toBeLessThan(0)
    expect(entries.find((e) => e.kind === 'voucher')?.label).toContain('Profissões')
  })

  it('closes every period: opening + income − spending = closing', () => {
    const { from, to } = periodRange('last30', now)
    const s = fuelStatement(entries, from, to)
    expect(from).toBe('2026-11-19')
    expect(s.closing).toBe(s.opening + s.income - s.spending)
    expect(s.closing).toBe(tank)
    expect(s.opening).toBe(entries.filter((e) => e.date < from).reduce((sum, e) => sum + e.amount, 0))
    const all = fuelStatement(entries, ...Object.values(periodRange('all', now, entries)) as [string, string])
    expect(all.opening).toBe(0)
    expect(all.closing).toBe(tank)
  })

  it('names the ready-made periods by their days', () => {
    expect(periodRange('lastMonth', now)).toEqual({ from: '2026-11-01', to: '2026-11-30' })
    expect(periodRange('thisMonth', now)).toEqual({ from: '2026-12-01', to: '2026-12-18' })
    expect(periodRange('thisYear', now)).toEqual({ from: '2026-01-01', to: '2026-12-18' })
  })
})
