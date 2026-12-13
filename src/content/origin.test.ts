import { describe, expect, it } from 'vitest'
import { packs, phases, wildcards } from './index.ts'
import { diaryOrigin, wordOrigin } from './origin.ts'

describe('wordOrigin', () => {
  it('names the city, its number and leg for a route word', () => {
    const salvador = phases.find((p) => p.city === 'Salvador')!
    expect(wordOrigin(salvador.senses[0].id)).toEqual({ title: '📍 Salvador', detail: `cidade ${salvador.number} de 80 · A1` })
  })

  it('names the shelf and the pack for a pack word', () => {
    const pack = packs.find((p) => p.shelf === 'basic')!
    expect(wordOrigin(pack.senses[0].id)).toEqual({ title: '🧃 Básicos', detail: `${pack.icon} ${pack.name}` })
  })

  it('names the Palavras-coringa challenge', () => {
    const take = wildcards[1]
    expect(wordOrigin(take.senses[0].id)).toEqual({ title: '🃏 Palavras-coringa', detail: `Desafio 2: ${take.verb}` })
  })

  it('has nothing for an unknown word, and the Diário shows where it was found', () => {
    expect(wordOrigin('ex:7')).toBeUndefined()
    expect(diaryOrigin('Card de travel')).toEqual({ title: '📓 Diário de bordo', detail: 'achada em: Card de travel' })
    expect(diaryOrigin().detail).toBeUndefined()
  })
})
