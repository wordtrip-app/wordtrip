import { describe, expect, it, vi } from 'vitest'

// The language is read once, when language.ts loads.
vi.hoisted(() => {
  const store: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  globalThis.localStorage = { getItem: (k: string) => store[k] ?? null, setItem: () => {}, removeItem: () => {} } as unknown as Storage
})

import { DECKS, deckById } from '../../en/whoami/index.ts'
import { releasedShopDecks, SHOP_DECKS, shopDeckItemId } from '../../en/whoami/shop.ts'
import { deckPicture } from '../../../components/pictures.ts'
import { CHOICE_MILESTONES, CLUES_PER_CARD, deckAccess, isRightGuess, LAST_DECK } from '../../../whoami/game.ts'
import { answerIpa } from '../../../whoami/ipa.ts'
import { canonicalItalian, plainItalian } from '../../../study/italianAnswer.ts'
import { FOREIGN_IPA } from './ipa.ts'
import { isCityId } from '../../../language.ts'

const all = [...DECKS, ...SHOP_DECKS]
const cards = all.flatMap((d) => d.cards)
const cardOf = (id: string) => cards.find((c) => c.id === id)!

/** Words without accent marks, to look for an answer inside a clue. */
const words = (text: string) => ` ${plainItalian(canonicalItalian(text.toLowerCase())).replace(/[^a-z0-9]+/g, ' ').trim()} `

describe('Chi sono? content', () => {
  it('has the six map decks and the seven shop decks, with 30 cards of 10 different clues', () => {
    expect(DECKS.map((d) => d.id)).toEqual(['food', 'home', 'jobs', 'screen', 'business', 'places'])
    expect(SHOP_DECKS.map((d) => `${d.id}:${d.shelf}`)).toEqual([
      'countries-1:basic', 'countries-2:daily', 'countries-3:special', 'countries-4:premium', 'capitals-1:special', 'capitals-2:premium', 'literature-2:premium',
    ])
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length)
    for (const d of all) {
      expect(deckById(d.id)).toBe(d)
      expect(d.cards, d.id).toHaveLength(30)
      expect(new Set(d.cards.map((c) => c.answer)).size, d.id).toBe(30)
      for (const c of d.cards) {
        expect(c.id, c.id).toMatch(/^[a-z0-9-]+:[a-z0-9-]+$/)
        expect(new Set(c.clues).size, c.id).toBe(CLUES_PER_CARD)
        expect(c.clues, c.id).toHaveLength(CLUES_PER_CARD)
        for (const clue of c.clues) expect(clue, `${c.id}: ${clue}`).toMatch(/^["“]?[A-ZÀÈÉÌÒÙ0-9].*[.!?]["”]?\.?$/)
        expect(isRightGuess(c.answer, c), c.id).toBe(true)
        expect(c.answerPt, c.id).toBeTruthy()
        for (const accent of ['US', 'UK'] as const) expect(answerIpa(c.answer, accent), c.id).toBeTruthy()
      }
    }
  })

  it('translates the clues of the shop decks only, and shows the flag of countries and capitals', () => {
    for (const d of DECKS) expect(d.cards.every((c) => !c.cluesPt), d.id).toBe(true)
    for (const c of SHOP_DECKS.flatMap((d) => d.cards)) {
      expect(new Set(c.cluesPt).size, c.id).toBe(CLUES_PER_CARD)
      if (c.id.startsWith('literature')) expect(c.flag, c.id).toBeUndefined()
      else expect(c.flag, c.id).toMatch(/^[\u{1F1E6}-\u{1F1FF}]{2}$/u)
    }
  })

  it('never gives an answer, nor one of its other names, away in a clue', () => {
    const leaks = cards.flatMap((c) => c.clues.filter((clue) => [c.answer, ...c.accepted]
      .some((a) => words(clue).includes(` ${words(a).trim().replace(/^(il|lo|la|i|gli|le|l|un|una) /, '')} `))).map((clue) => `${c.id}: ${clue}`))
    expect(leaks).toEqual([])
  })

  it('keeps the decks in developer mode and has its own picture of the places deck', () => {
    expect(releasedShopDecks).toEqual([])
    expect(shopDeckItemId('countries-1')).toBe('it:whoami:countries-1')
    expect(deckPicture(LAST_DECK)).toContain('baralhos/it/places.webp')
    expect(deckPicture('food')).toBeTruthy()
  })
})

describe('Chi sono? guesses', () => {
  it('takes the answer with or without the article and the accent marks, and the other names', () => {
    expect(isRightGuess('stati uniti', cardOf('countries-1:united-states'))).toBe(true)
    expect(isRightGuess('gli Stati Uniti', cardOf('countries-1:united-states'))).toBe(true)
    expect(isRightGuess('avana', cardOf('capitals-1:cuba'))).toBe(true)
    expect(isRightGuess('il frigo', cardOf('home:refrigerator'))).toBe(true)
    expect(isRightGuess("un'infermiera", cardOf('jobs:nurse'))).toBe(true)
    expect(isRightGuess("l'uovo", cardOf('food:egg'))).toBe(true)
    expect(isRightGuess('ET', cardOf('screen:et'))).toBe(true)
    expect(isRightGuess('Iraq', cardOf('countries-3:iran'))).toBe(false)
    // One slip is forgiven in a long name, but never when it names another card of the same deck.
    for (const d of all) for (const c of d.cards) for (const other of d.cards) {
      if (other !== c) expect(isRightGuess(other.answer, c), `${other.answer} for ${c.id}`).toBe(false)
    }
  })

  it('has a written IPA only for answers of the decks', () => {
    const answers = new Set(cards.map((c) => c.answer))
    expect(Object.keys(FOREIGN_IPA).filter((a) => !answers.has(a))).toEqual([])
  })

  it('gives a deck to pick at the cities of the Italian route', () => {
    expect(CHOICE_MILESTONES.every(isCityId)).toBe(true)
    expect(deckAccess(new Set(['customs:B1', 'it:b2:06']), [], false, DECKS).choosable).toEqual(['home'])
  })
})
