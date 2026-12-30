import { describe, expect, it } from 'vitest'
import { trailBossCard } from '../share/cards.ts'
import { BOSS_CAST, bossLine, theBoss, type BossTheme } from './bossCast.ts'

const themes = Object.keys(BOSS_CAST) as BossTheme[]

describe('bosses of the Autoescola', () => {
  it('gives each theme its own character', () => {
    expect(new Set(themes.map((t) => BOSS_CAST[t].name)).size).toBe(themes.length)
    expect(new Set(themes.map((t) => BOSS_CAST[t].icon)).size).toBe(themes.length)
  })

  it('has a line for every moment (the rival of the Oficina names your words instead of greeting)', () => {
    for (const t of themes) {
      if (t !== 'workshop') expect(bossLine(t, 'hello', 7)).not.toBe('')
      expect(bossLine(t, 'beaten', 7)).not.toBe('')
      expect(bossLine(t, 'wins', 7)).not.toBe('')
    }
  })

  it('says the same line in the same challenge and another one in the next', () => {
    expect(bossLine('grammar', 'hello', 1)).toBe(bossLine('grammar', 'hello', 1))
    expect(bossLine('grammar', 'hello', 1)).not.toBe(bossLine('grammar', 'hello', 2))
  })

  it('makes the picture to share with the boss, the challenge and the score', () => {
    expect(theBoss('grammar')).toBe('a Dona Vírgula')
    const card = trailBossCard('grammar', 'Desafio 4 · Past simple', 90)
    expect(card.title).toBe('Venci a Dona Vírgula!')
    expect(card.eyebrow).toBe('Autoescola · Gramática')
    expect(card.lines).toEqual(['🥇 Desafio 4 · Past simple', '90% de acertos'])
    expect(card.file).toBe('wordtrip-chefao-gramatica-desafio-4-past-simple')
    expect(trailBossCard('workshop', 'Desafio 1', 70).eyebrow).toBe('Painel · Oficina')
  })
})
