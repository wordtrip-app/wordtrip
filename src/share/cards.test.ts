import { describe, expect, it } from 'vitest'
import { achievementCard, APP_URL, deckCard, postcardCard, stampCard, weeklyCard, withAppLink } from './cards.ts'

describe('share cards', () => {
  it('adds the link of the app to a message without one, and only then', () => {
    expect(withAppLink('Foto do álbum!')).toBe(`Foto do álbum! ${APP_URL}`)
    expect(withAppLink(`Duelo: ${APP_URL}#/duelo?d=x`)).toBe(`Duelo: ${APP_URL}#/duelo?d=x`)
  })

  it('builds a postcard with the boss and a link to the app', () => {
    const card = postcardCard({ name: 'Buenos Aires', icon: '💃', landmark: 'Tango em San Telmo', number: 13 }, 'Don Carlitos', 'Montevidéu')
    expect(card.title).toBe('Partindo de Buenos Aires rumo a Montevidéu!')
    expect(postcardCard({ name: 'Nova York', icon: '🗽', landmark: 'Times Square', number: 80 }).title).toBe('Cheguei em Nova York!')
    expect(card.lines).toContain('Venci o chefão: Don Carlitos ⚔️')
    expect(card.text).toContain(APP_URL)
    expect(card.file).toBe('wordtrip-buenos-aires')
  })

  it('builds the stamp of a shop pack with its mini boss', () => {
    const card = stampCard({ id: 'en:pack:pets', name: 'Esportes 1 · Na quadra', icon: '⚽', boss: { name: 'Bruna' } })
    expect(card.title).toBe('Ganhei o selo Esportes 1 · Na quadra!')
    expect(card.text).toContain(APP_URL)
    expect(card.file).toBe('wordtrip-selo-esportes-1-na-quadra')
  })

  it('builds the weekly summary with four numbers', () => {
    const card = weeklyCard({ city: 'Lima', minutes: 95, answers: 300, streak: 1, learned: 40, km: 2100 })
    expect(card.stats).toHaveLength(4)
    expect(card.stats?.[1].label).toBe('dia seguido')
    expect(card.text).toContain('2100 km')
  })

  it('has a card for every achievement', () => {
    expect(achievementCard('license').title).toContain('CNH')
    expect(achievementCard('leg', 'América do Sul').file).toBe('wordtrip-trecho-america-do-sul')
  })

  it('draws a deck with how many words it has and a few of them', () => {
    const card = deckCard('Porto antigo', ['ledge', 'crane', 'tide', 'grab', 'toll', 'cling'])
    expect(card.lines).toEqual(['6 palavras de inglês', 'ledge · crane · tide · grab · toll e mais 1'])
    expect(card).toMatchObject({ title: 'Porto antigo', file: 'wordtrip-baralho-porto-antigo' })
    expect(card.text).toContain('6 palavras')
    expect(deckCard('🎈', ['tide'])).toMatchObject({ lines: ['1 palavra de inglês', 'tide'], file: 'wordtrip-baralho-novo' })
  })
})
