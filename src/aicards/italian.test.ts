import { expect, it, vi } from 'vitest'

// The language is read once, when language.ts loads.
vi.hoisted(() => {
  const store: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  globalThis.localStorage = { getItem: (k: string) => store[k] ?? null, setItem: () => {}, removeItem: () => {} } as unknown as Storage
})

import { loadItalianData } from '../dictionary/italian.ts'
import { newSkeleton } from '../explorer/skeleton.ts'
import { aiRequest, blankIn, fillWithAi, readAiAnswer } from './aicards.ts'

loadItalianData({ v: 1, synsets: [], lemmas: {}, forms: {}, pt: {} })

it('asks for cards in the language of the course, with the gender and without the sounds', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const text = aiRequest([{ word: 'testardo' }], level, 'US')
    expect(text).toContain('vocabulário de italiano')
    expect(text).toContain('"gender"')
    expect(text).not.toMatch(/ingl|"ipa"|undefined|went|ran out/)
  }
})

it('uses the blank the AI says for a verb the dictionary does not have', () => {
  const read = (text: string, answer: string) => {
    const card = { id: 1, word: 'sbiadire', meanings: [{ pos: 'verb', translation: 'desbotar', definition: 'Perdere il colore.', sentences: [{ text, answer, pt: '' }] }] }
    return readAiAnswer(JSON.stringify({ cards: [card] }), [{ word: 'sbiadire' }]).cards[0]?.meanings[0].sentences[0]
  }
  expect(blankIn('La foto è sbiadita.', 'sbiadire')).toBeNull()
  expect(read('La foto è sbiadita.', 'è sbiadita')).toMatchObject({ text: 'La foto è ____.', answer: 'sbiadita' })
  expect(read('La foto è vecchia.', 'vecchia')).toBeUndefined()
})

it('keeps the sentence of the AI in the card', () => {
  const sentence = { text: 'Una gru ____.', answer: 'vola', pt: '' }
  const filled = fillWithAi(newSkeleton('volare', '', [], 'US'), { pos: 'verb', ipa: '', translation: 'voar', definition: 'x', definitionPt: '', sentencePt: '', sentences: [sentence], synonym: '', synonymPt: '', antonym: '', antonymPt: '' })
  expect(filled.sentences[0]).toMatchObject({ text: 'Una gru vola.', fixed: sentence })
})
