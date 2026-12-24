import { describe, expect, it } from 'vitest'
import type { BossAttempt } from '../db/db.ts'
import { FEATURES, tripState } from './features.ts'
import { BLOCKS, blockButtons, blockOf, moveTo, pageNeighbours, pageSequence, ROTEIRO } from './practice.ts'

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

  it('follows the order of the traveler; a part that opens later comes after it, the locked ones stay last', () => {
    const start = tripState([], 'zero')
    const order = ['glovebox', 'shop', 'favorites', 'bodyshop']
    const ids = (trip: ReturnType<typeof tripState>) => blockButtons('panel', trip, false, order).map((b) => b.id)
    expect(ids(start)).toEqual([...order, 'caravan', 'workshop', 'hotel', 'reviews', 'radio'])
    const saoPaulo = tripState(['school:cnh', 'en:a1:01', 'en:a1:02'].map(won), 'zero')
    expect(ids(saoPaulo)).toEqual([...order, 'workshop', 'caravan', 'hotel', 'reviews', 'radio'])
  })

  it('adds the Roteiro shortcut after the open buttons, only where a screen asks for it', () => {
    const ids = blockButtons('panel', tripState([], 'zero'), false, undefined, [ROTEIRO]).map((b) => b.id)
    expect(ids.slice(0, 6)).toEqual(['favorites', 'shop', 'bodyshop', 'glovebox', 'roteiro', 'caravan'])
    expect(pageSequence(tripState([], 'zero'), true).map((b) => b.id)).not.toContain('roteiro')
  })

  it('moves a button to the place of another, both ways', () => {
    expect(moveTo(['a', 'b', 'c', 'd'], 'd', 'b')).toEqual(['a', 'd', 'b', 'c'])
    expect(moveTo(['a', 'b', 'c', 'd'], 'a', 'c')).toEqual(['b', 'c', 'a', 'd'])
    expect(moveTo(['a', 'b'], 'a', 'x')).toEqual(['a', 'b'])
  })
})

describe('pageSequence and pageNeighbours', () => {
  it('walks the open Autoescola pages, then the open Painel pages, going round', () => {
    const pages = pageSequence(tripState([], 'zero'), true)
    expect(pages.every((p) => p.status === 'open')).toBe(true)
    const firstPanel = pages.findIndex((p) => BLOCKS.panel.some((b) => b.id === p.id))
    expect(pages.slice(0, firstPanel).every((p) => BLOCKS.school.some((b) => b.id === p.id))).toBe(true)
    const last = pages[pages.length - 1]
    expect(pageNeighbours(pages, last.id)?.next.id).toBe(pages[0].id)
    expect(pageNeighbours(pages, pages[0].id)?.prev.id).toBe(last.id)
    expect(pageNeighbours(pages, pages[firstPanel - 1].id)?.next.id).toBe(pages[firstPanel].id)
  })
  it('follows the order the traveler chose', () => {
    const pages = pageSequence(tripState([], 'zero'), true, { school: ['ipa', 'grammar'] })
    expect(pages[0].id).toBe('ipa')
  })
  it('gives nothing for a page off the sequence', () => expect(pageNeighbours([{ id: 'a' }, { id: 'b' }], 'x')).toBeNull())
})
