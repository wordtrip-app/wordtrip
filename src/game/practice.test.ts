import { describe, expect, it } from 'vitest'
import type { BossAttempt } from '../db/db.ts'
import { FEATURES, tripState } from './features.ts'
import { BLOCKS, blockButtons, blockOf } from './practice.ts'

const won = (phaseId: string): BossAttempt => ({ phaseId, at: new Date(), correct: 10, total: 10, passed: true })
const labels = (block: 'school' | 'panel', trip: ReturnType<typeof tripState>) => blockButtons(block, trip).map((b) => b.label)

describe('Autoescola and Painel do motorhome buttons', () => {
  it('uses one word per button (Who am I? is the one exception), so all buttons have the same height', () => {
    for (const b of [...BLOCKS.school, ...BLOCKS.panel]) if (b.label !== 'Who am I?') expect(b.label).not.toMatch(/[\s-]/)
  })

  it('has a button for every feature with a page of its own, in one block only', () => {
    for (const f of FEATURES.filter((x) => x.to !== '/ajustes')) expect(blockOf(f.id), f.id).toBeDefined()
  })

  it('shows every button from day one, the locked ones at the end in the order they open', () => {
    const start = tripState([], 'zero')
    expect(labels('school', start)).toEqual(['Habilitação', 'Gramática', 'Coringas', 'Números', 'Direções', 'Ditado', 'IPA', 'Who am I?'])
    expect(labels('panel', start)).toEqual(['Favoritos', 'Lojinha', 'Funilaria', 'Porta‑luvas', 'Caravana', 'Oficina', 'Hotel', 'Revisões', 'Rádio'])
    expect(blockButtons('panel', start).at(-1)?.status).toBe('locked')
  })

  it('moves Habilitação to the end of the open ones after the CNH', () => {
    const licensed = tripState([won('school:cnh')], 'zero')
    expect(labels('school', licensed)).toEqual(['Gramática', 'Coringas', 'Números', 'Direções', 'Ditado', 'IPA', 'Habilitação', 'Who am I?'])
  })

  it('moves a feature up to its place once it opens', () => {
    const manaus = tripState(['school:cnh', 'en:a1:01', 'en:a1:02', 'en:a1:06', 'en:a1:08'].map(won), 'zero')
    expect(labels('panel', manaus)).toEqual(['Revisões', 'Oficina', 'Favoritos', 'Lojinha', 'Funilaria', 'Porta‑luvas', 'Hotel', 'Caravana', 'Rádio'])
    expect(blockButtons('panel', manaus).at(-1)?.status).toBe('locked') // Rádio opens at Foz
  })
})
