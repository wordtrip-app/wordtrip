import { describe, expect, it } from 'vitest'
import type { BossAttempt } from '../db/db.ts'
import { tripState } from './features.ts'
import { PRACTICE, practiceButtons } from './practice.ts'

const won = (phaseId: string): BossAttempt => ({ phaseId, at: new Date(), correct: 10, total: 10, passed: true })

describe('Prática livre buttons', () => {
  it('uses one word per button, so all buttons have the same height', () => {
    for (const b of PRACTICE) expect(b.label).not.toMatch(/[\s-]/)
  })

  it('puts the open ones first by importance and the locked ones last, in the order they open', () => {
    const licensed = tripState([won('school:cnh'), won('en:a1:01')], 'zero')
    expect(practiceButtons(licensed).map((b) => b.label)).toEqual([
      'Gramática', 'Coringas', 'Números', 'Direções', 'Ditado', 'IPA', 'Favoritos', 'Lojinha', 'Garagem',
      'Oficina', 'Hotel', 'Revisões', 'Who?', // Rádio shows up only at Lençóis
    ])
  })

  it('moves a feature up to its place once it opens', () => {
    const manaus = tripState(['school:cnh', 'en:a1:01', 'en:a1:02', 'en:a1:06', 'en:a1:08'].map(won), 'zero')
    expect(practiceButtons(manaus).slice(0, 4).map((b) => b.label)).toEqual(['Revisões', 'Oficina', 'Gramática', 'Coringas'])
    expect(practiceButtons(manaus).at(-1)?.label).toBe('Who?') // opens at the Aduana do B1, after Rádio
  })

  it('leaves out what has not shown up yet', () => {
    const labels = practiceButtons(tripState([], 'zero')).map((b) => b.label)
    expect(labels).not.toContain('Hotel')
    expect(labels.slice(0, 4)).toEqual(['Gramática', 'Coringas', 'Números', 'Direções'])
  })
})
