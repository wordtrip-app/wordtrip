import { describe, expect, it } from 'vitest'
import type { BossAttempt, Purchase } from '../db/db.ts'
import { deckAccess } from '../whoami/game.ts'
import { DECK_VOUCHER_PRICE, deckVoucherId, deckVouchers, FEATURE_VOUCHERS, featuresByVoucher, partsKeptOpen } from './vouchers.ts'
import { FEATURES, featureStatus, keepOpen, grammarTopicOpens, ipaStageMilestone, milestoneText, nextFeature, reached, tripState } from './features.ts'

const won = (phaseId: string): BossAttempt => ({ phaseId, at: new Date(), correct: 10, total: 10, passed: true })

describe('panel that grows with the trip', () => {
  it('a traveler from zero needs the CNH; the others start with it', () => {
    expect(tripState([], 'zero').license).toBe(false)
    expect(tripState([won('school:cnh')], 'zero').license).toBe(true)
    expect(tripState([], 'beginner').license).toBe(true)
  })

  it('opens Revisões at the Manaus boss (city 8)', () => {
    const licensed = tripState([won('school:cnh')], 'zero')
    expect(featureStatus('reviews', licensed)).toBe('locked')
    expect(featureStatus('reviews', tripState([won('en:a1:08')], 'zero'))).toBe('open')
  })

  it('shows features locked before opening them, like a shop window', () => {
    const start = tripState([], 'zero')
    expect(featureStatus('numbers', start)).toBe('open')
    expect(featureStatus('caravan', start)).toBe('hidden')
    const licensed = tripState([won('school:cnh')], 'zero')
    expect(featureStatus('caravan', licensed)).toBe('locked')
    expect(featureStatus('sync', licensed)).toBe('locked')
    expect(featureStatus('export', licensed)).toBe('hidden')
    const saoPaulo = tripState([won('school:cnh'), won('en:a1:01')], 'zero')
    expect(featureStatus('caravan', saoPaulo)).toBe('open')
    expect(featureStatus('export', saoPaulo)).toBe('locked')
    expect(featureStatus('export', tripState(['01', '02', '03', '04', '05', '06', '07'].map((n) => won(`en:a1:${n}`)), 'zero'))).toBe('open')
  })

  it('developer mode opens everything', () => {
    expect(FEATURES.every((f) => featureStatus(f, tripState([], 'zero'), true) === 'open')).toBe(true)
  })

  it('the IPA trail follows the trip: stage 1 free, 2 with the CNH, then one boss per stage', () => {
    expect(ipaStageMilestone(0)).toBe('start')
    expect(ipaStageMilestone(1)).toBe('license')
    expect(ipaStageMilestone(2)).toBe('en:a1:01')
    expect(ipaStageMilestone(4)).toBe('en:a1:03')
  })

  it('grammar topics open by level', () => {
    const rio = tripState([won('en:a1:01'), won('en:a1:02')], 'beginner')
    expect(reached(grammarTopicOpens('present-simple'), rio)).toBe(true)
    expect(reached(grammarTopicOpens('present-perfect'), rio)).toBe(false)
  })

  it('names milestones with the traveler’s home city and points to the next part', () => {
    expect(milestoneText('license')).toBe('tirar a CNH')
    expect(milestoneText('en:a1:01', 'Santo André')).toBe('vencer o chefão de Santo André')
    expect(milestoneText('en:a1:02')).toBe('vencer o chefão de São Paulo')
    expect(nextFeature(tripState([won('school:cnh')], 'zero'))?.opens).toBe('en:a1:01')
  })
})

describe('🎫 VIP vouchers', () => {
  const buy = (itemId: string): Purchase => ({ itemId, cost: 0, at: new Date() })

  it('skips a part opened by a voucher as the next one to open', () => {
    const beforeA2 = FEATURES.filter((f) => f.opens.startsWith('en:')).map((f) => won(f.opens))
    const trip = tripState(beforeA2, 'zero')
    expect(nextFeature(trip)?.id).toBe('radio')
    expect(nextFeature(keepOpen(trip, partsKeptOpen([buy('voucher:radio')], 0)))?.id).toBe('whoami')
    expect(nextFeature(keepOpen(trip, partsKeptOpen([], 1)))?.id).toBe('whoami')
    expect(nextFeature(keepOpen(trip, partsKeptOpen([buy('voucher:radio'), buy('voucher:whoami')], 0)))).toBeUndefined()
  })

  it('opens the Rádio and the Who am I? before their Aduana, and only those', () => {
    const licensed = tripState([won('school:cnh')], 'zero')
    expect(featureStatus('radio', licensed)).toBe('locked')
    const radio = keepOpen(licensed, featuresByVoucher([buy('voucher:radio')]))
    expect(featureStatus('radio', radio)).toBe('open')
    expect(featureStatus('whoami', radio)).toBe('locked')
    expect(featureStatus('whoami', keepOpen(licensed, featuresByVoucher([buy('voucher:whoami')])))).toBe('open')
    expect(keepOpen(licensed, [])).toBe(licensed)
  })

  it('prices the vouchers as approved: Rádio 4.000, Who am I? 7.000, a deck 1.000', () => {
    expect(Object.fromEntries(FEATURE_VOUCHERS.map((v) => [v.feature, v.price]))).toEqual({ radio: 4000, whoami: 7000 })
    expect(DECK_VOUCHER_PRICE).toBe(1000)
  })

  it('opens the first Who am I? deck with the game voucher and single decks with their own', () => {
    expect([...deckAccess(new Set(), [], false, [], deckVouchers([buy('voucher:whoami')])).open]).toEqual(['places'])
    const both = deckAccess(new Set(), [], false, [], deckVouchers([buy('voucher:whoami'), buy(deckVoucherId('food'))]))
    expect([...both.open].sort()).toEqual(['food', 'places'])
    // A deck voucher does not use a pick earned on the map.
    const map = deckAccess(new Set(['customs:B1', 'en:b2:06']), [], false, [], deckVouchers([buy(deckVoucherId('food'))]))
    expect(map.choices).toBe(1)
  })
})
