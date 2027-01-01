import { describe, expect, it, vi } from 'vitest'

// The 🎡 British trip, with the trip switched before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.trip': 'uk' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { TRIP } from '../../../language.ts'
import { READY_LEGS, tripOf } from '../../../game/trips.ts'
import { checkAnswer } from '../../../study/answer.ts'
import { formSlot } from '../../../study/examples.ts'
import { allSenses, cities, phaseCards, phases } from '../../index.ts'
import { ipaOf } from '../../pronounce.ts'
import type { Cefr } from '../../types.ts'
import { synonymPt } from '../../wordPt.ts'
import { americanSpelling, britishSpelling } from '../britishSpelling.ts'
import { VERB_FORMS } from '../verbForms.ts'
import { BRITISH_ANCHORS } from './anchors.ts'
import { PACK_EXPLANATIONS } from './packs/explanations.ts'
import { BRITISH_CARDS } from './senses.ts'

const route = phases.flatMap((p) => p.senses)
const cards = phases.flatMap((p) => phaseCards(p))
const sentences = cards.flatMap((s) => (s.dialogue ? [] : s.examples).map((e) => ({ id: s.id, s, e })))

describe('British trip', () => {
  it('has the same shape as the American one, with its own ids', () => {
    expect(TRIP).toBe('uk')
    expect(cities).toHaveLength(80)
    expect((['A1', 'A2', 'B1', 'B2'] as Cefr[]).map((cefr) => cities.filter((c) => c.cefr === cefr).length)).toEqual([12, 12, 26, 30])
    cities.forEach((c, i) => { expect(c.number).toBe(i + 1); expect(tripOf(c.phaseId), c.phaseId).toBe('uk') })
    expect(new Set(cities.map((c) => c.phaseId)).size).toBe(80)
  })

  it('has every city of the ready legs, and none of the others', () => {
    expect(cities.filter((c) => c.available).map((c) => c.phaseId)).toEqual(cities.filter((c) => READY_LEGS.uk.includes(c.cefr)).map((c) => c.phaseId))
    expect(phases.map((p) => p.id)).toEqual(cities.filter((c) => c.available).map((c) => c.phaseId))
  })

  it('keeps the ids of the London stops that changed places, with their words', () => {
    expect(phases.slice(73).map((p) => [p.number, p.city, p.id, p.senses[0].id])).toEqual([
      [74, 'Westminster', 'uk:b2:24', phases[73].senses[0].id],
      [75, 'Palácio de Buckingham', 'uk:b2:26', 'en:meander:v:1'],
      [76, 'Piccadilly Circus', 'uk:b2:29', 'en:flash:v:1'],
      [77, 'London Eye', 'uk:b2:25', 'en:curate:v:1'],
      [78, 'Catedral de St Paul', 'uk:b2:27', 'en:ad-lib:v:1'],
      [79, 'City de Londres', 'uk:b2:28', phases[78].senses[0].id],
      [80, 'Tower Bridge', 'uk:b2:30', phases[79].senses[0].id],
    ])
  })

  it('has 50 words in each city, none twice', () => {
    for (const p of phases) expect(p.senses, p.id).toHaveLength(50)
    expect(new Set(route.map((s) => s.id)).size).toBe(route.length)
  })

  it('has at least three different sentences on every word, each with one blank and an answer that fits it', () => {
    for (const s of route) expect(new Set(s.examples.map((e) => e.text)).size, s.id).toBeGreaterThanOrEqual(3)
    for (const { id, s, e } of sentences) {
      expect(e.text.split('____'), `${id}: ${e.text}`).toHaveLength(2)
      expect(e.pt?.length, id).toBeGreaterThan(3)
      if (!s.kind) expect(e.answer.toLowerCase().includes(s.lemma.toLowerCase()) || formSlot(s.lemma, e.answer) !== null, `${id}: ${e.answer}`).toBe(true)
    }
  })

  it('keeps the American spelling out of the route', () => {
    const texts = [...sentences.map(({ e }) => e.text.replace('____', e.answer)), ...cards.map((s) => s.lemma), ...cards.map((s) => s.definition),
      ...cards.flatMap((s) => s.dialogue?.turns.map((t) => t.text) ?? [])]
    expect(texts.filter((t) => britishSpelling(t) !== t)).toEqual([])
  })

  it('swaps the American words for the British ones, on cards of their own', () => {
    const ids = new Set(cards.map((s) => s.id))
    for (const [american, card] of Object.entries(BRITISH_CARDS)) {
      expect(ids.has(american), american).toBe(false)
      expect(ids.has(card.id), card.id).toBe(true)
      expect(card.explanation, card.id).toBeTruthy()
    }
  })

  it('explains every card, the ones of the British packs included', () => {
    expect(allSenses().filter((s) => s.kind !== 'dialogue' && !s.explanation).map((s) => s.id)).toEqual([])
    const ids = new Set(allSenses().map((s) => s.id))
    for (const [id, { lead }] of Object.entries(PACK_EXPLANATIONS)) {
      expect(ids.has(id), id).toBe(true)
      expect(lead.length, id).toBeLessThanOrEqual(170)
      expect(lead.split('**').length % 2, id).toBe(1)
    }
  })

  it('has an anchor for every A1 word, starting with the word as it is spelled here', () => {
    const a1 = phases.filter((p) => p.cefr === 'A1').flatMap((p) => p.senses)
    expect(a1.filter((s) => !BRITISH_ANCHORS[s.id]?.toLowerCase().startsWith(`${s.lemma.toLowerCase()} soa como "`)).map((s) => s.id)).toEqual([])
  })

  it('knows the sound and the Portuguese of every related word', () => {
    const related = allSenses().flatMap((s) => [...s.synonyms, ...(s.antonym ? [s.antonym] : [])].map((w) => [w, s.pos] as const))
    expect([...new Set(related.filter(([w]) => !ipaOf(w, 'UK')).map(([w]) => w))]).toEqual([])
    expect([...new Set(related.filter(([w, pos]) => !synonymPt(w, pos)).map(([w]) => w))]).toEqual([])
  })

  it('conjugates in the British spelling', () => {
    expect(VERB_FORMS.organise.past).toBe('organised')
    expect(VERB_FORMS.practise.ing).toBe('practising')
    expect(VERB_FORMS.travel.past).toBe('travelled')
  })

  it('accepts both spellings when typed', () => {
    for (const [typed, expected] of [['color', 'colour'], ['colour', 'color'], ['traveled', 'travelled'], ['practice', 'practise'], ['mom', 'mum']]) {
      expect(checkAnswer(typed, expected), typed).toBe('correct')
    }
  })
})

describe('British spelling', () => {
  it('keeps the capital letters and leaves other words alone', () => {
    expect(britishSpelling('Color of the CENTER')).toBe('Colour of the CENTRE')
    expect(britishSpelling('a big size, a prize, a parking meter')).toBe('a big size, a prize, a parking meter')
    expect(americanSpelling('theatre')).toBe('theater')
  })
})
