import { expect, it, vi } from 'vitest'

// The language is read once, when language.ts loads.
vi.hoisted(() => {
  const store: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'fr' }
  globalThis.localStorage = { getItem: (k: string) => store[k] ?? null, setItem: () => {}, removeItem: () => {} } as unknown as Storage
})

import { loadFrenchData } from '../dictionary/french.ts'
import { aiRequest, blankIn } from './aicards.ts'

loadFrenchData({ v: 1, synsets: [], lemmas: {}, forms: {}, pt: {} })

it('asks for cards in the language of the course, with the gender and without the sounds', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const text = aiRequest([{ word: 'têtu' }], level, 'US')
    expect(text).toContain('vocabulário de francês')
    expect(text).toContain('"gender"')
    expect(text).not.toMatch(/ingl|"ipa"|undefined|went|ran out/)
  }
})

it('finds the blank in the forms of the course', () => {
  expect(blankIn('Mon bus est tombé en panne hier.', 'tomber en panne')).toEqual({ text: 'Mon bus est ____ hier.', answer: 'tombé en panne' })
  expect(blankIn("Il y a un courant d'air ici.", "courant d'air")).toEqual({ text: 'Il y a un ____ ici.', answer: "courant d'air" })
  expect(blankIn('Il y a un courant d’air ici.', "courant d'air")?.answer).toBe('courant d’air')
  expect(blankIn('Je me suis rendu compte du problème.', 'se rendre compte')?.answer).toBe('rendu compte')
})
