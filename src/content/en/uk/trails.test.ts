import { describe, expect, it, vi } from 'vitest'

// The shop, 🕵️ Who am I? and 🧭 Direções on the 🎡 British trip. The checks of the American ones run
// again here, and then what is only British.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.trip': 'uk' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { deckPicture, homeCover, packPicture } from '../../../components/pictures.ts'
import { CHALLENGES } from '../../../directions/trail.ts'
import { packs } from '../../index.ts'
import { packs as americanPacks } from '../packs/index.ts'
import { DECKS, OTHER_TRIP_DECKS } from '../whoami/index.ts'
import { ANSWER_IPA } from '../whoami/ipa.ts'
import { SHOP_DECKS } from '../whoami/shop.ts'

await import('../../../directions/trail.test.ts')
await import('../../../directions/ipa.test.ts')

const own = ['en:pack:school-2', 'en:pack:holidays-2', 'en:pack:politics-1']
const packText = packs.flatMap((p) => p.senses.flatMap((s) => [s.lemma, ...s.examples.map((e) => e.text)]))

describe('shop of the British trip', () => {
  it('sells the same packs, so one bought on a trip is open on the other', () => {
    expect(packs.map((p) => p.id)).toEqual(americanPacks.map((p) => p.id))
  })
  it('has its own Escola 2, Feriados 2 and Política 1, with other words', () => {
    for (const id of own) {
      const american = new Set(americanPacks.find((p) => p.id === id)!.senses.map((s) => s.id))
      const british = packs.find((p) => p.id === id)!.senses
      expect(british, id).toHaveLength(30)
      expect(british.filter((s) => american.has(s.id)).length, id).toBeLessThanOrEqual(10)
    }
  })
  it('pays in pounds and speaks British English', () => {
    expect(packText.filter((t) => /\b(dollars?|sidewalk|apartments?|elevator|diaper|faucet|gas station|parking lot|colors?|favorite)\b/i.test(t))).toEqual([])
  })
  it('shows no American drawing on what is British', () => {
    for (const id of own) expect(packPicture(id)).toContain('/uk/')
    expect(deckPicture('places')).toContain('/uk/')
    expect(deckPicture('food')).not.toBeNull()
    expect(homeCover).toContain('londres')
    expect(Object.keys(import.meta.glob('../../../../public/mapa/v2/en/*.webp')).some((f) => homeCover.endsWith(f.split('/').at(-1)!))).toBe(true)
  })
})

describe('Who am I? of the British trip', () => {
  it('has Lugares do mundo britânico in place of Lugares dos EUA', () => {
    const [here, there] = [DECKS, OTHER_TRIP_DECKS].map((d) => d.find((x) => x.id === 'places')!)
    expect(here.name).toBe('Lugares do mundo britânico')
    const american = new Set(there.cards.map((c) => c.id))
    expect(here.cards.filter((c) => american.has(c.id))).toEqual([])
    expect(new Set(here.cards.map((c) => c.id)).size).toBe(30)
  })
  it('gives 10 different clues on every card, and none says the answer', () => {
    for (const card of DECKS.flatMap((d) => d.cards)) {
      expect(new Set(card.clues).size, card.id).toBe(10)
      const names = [card.answer, ...card.accepted].map((a) => a.toLowerCase())
      expect(card.clues.filter((clue) => names.some((n) => ` ${clue.toLowerCase().replace(/[^a-z0-9' ]/g, '')} `.includes(` ${n} `))), card.id).toEqual([])
    }
  })
  it('keeps the cards of the other decks, and shows the IPA of every answer', () => {
    expect(DECKS.slice(0, 5).map((d) => d.cards.map((c) => c.id))).toEqual(OTHER_TRIP_DECKS.slice(0, 5).map((d) => d.cards.map((c) => c.id)))
    expect([...DECKS, ...SHOP_DECKS].flatMap((d) => d.cards).filter((c) => !ANSWER_IPA[c.answer]).map((c) => c.answer)).toEqual([])
  })
})

describe('Direções of the British trip', () => {
  it('has no American word left', () => {
    const text = CHALLENGES.flatMap((c) => [...c.words.map((w) => w.en), ...c.routes.map((r) => r.text), ...c.map.places.map((p) => p.en)])
    const american = /\b(elevator|hallway|restroom|store|bookstore|drugstore|mall|parking lot|gas station|laundromat|subway|toward|transfer|highway|freeway|ramp|exit \d|feet|blocks?|downtown|sidewalk|crosswalk|movie|harbor)\b/i
    expect(text.filter((t) => american.test(t))).toEqual([])
  })
})
