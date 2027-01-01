import { expect, it, vi } from 'vitest'

// The language is read once, when language.ts loads.
vi.hoisted(() => {
  const store: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  globalThis.localStorage = { getItem: (k: string) => store[k] ?? null, setItem: () => {}, removeItem: () => {} } as unknown as Storage
})

import { loadSpanishData } from '../dictionary/spanish.ts'
import { newSkeleton } from '../explorer/skeleton.ts'
import { aiRequest, blankIn, fillWithAi, readAiAnswer } from './aicards.ts'

loadSpanishData({ v: 1, synsets: [], lemmas: {}, forms: {}, pt: {} })

it('asks for cards in the language of the course, with the gender and without the sounds', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const text = aiRequest([{ word: 'terco' }], level, 'US')
    expect(text).toContain('vocabulário de espanhol')
    expect(text).toContain('"gender"')
    expect(text).not.toMatch(/ingl|"ipa"|undefined|went|ran out/)
  }
})

it('finds the blank in the forms of the course, leaving the pronoun in the sentence', () => {
  expect(blankIn('Nos quedaremos sin leche.', 'quedarse sin')).toEqual({ text: 'Nos ____ leche.', answer: 'quedaremos sin' })
  expect(blankIn('Hay una corriente de aire aquí.', 'corriente de aire')?.answer).toBe('corriente de aire')
  expect(blankIn('La casa es otra casa.', 'casa')).toBeNull()
})

it('takes the gender from the AI, which knows the expressions', () => {
  const [{ meanings: [meaning] }] = readAiAnswer(JSON.stringify({ cards: [{ id: 1, word: 'corriente de aire', meanings: [{
    pos: 'noun', gender: 'f', ipa: 'x', translation: 'corrente de ar', definition: 'Viento que pasa entre dos puertas.',
    sentences: [{ text: 'Entra una corriente de aire fría.', answer: 'corriente de aire', pt: '' }],
  }] }] }), [{ word: 'corriente de aire' }]).cards
  expect(fillWithAi(newSkeleton('corriente de aire', '', [], 'US'), meaning)).toMatchObject({ gender: 'f', ipa: '' })
})
