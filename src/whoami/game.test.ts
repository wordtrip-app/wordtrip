import { describe, expect, it } from 'vitest'
import { DECKS, deckById } from '../content/en/whoami/index.ts'
import { ownedShopDecks, SHOP_DECKS, shopDeckItemId } from '../content/en/whoami/shop.ts'
import { canonical } from '../study/answer.ts'
import {
  canScore, CHOICE_MILESTONES, CLUES_PER_CARD, deckAccess, deckCeiling, deckMedal, deckScore, isLost, isRightGuess, kmGain, milestoneCityNumber,
  pointsLeft, roundCards, shuffledOrder, winPoints, type CardRecord,
} from './game.ts'

const places = DECKS.find((d) => d.id === 'places')!
const day = 86_400_000

describe('Who am I? content', () => {
  it('has six decks with stable unique ids, and 30 cards of 10 clues in each deck with cards', () => {
    expect(DECKS).toHaveLength(6)
    expect(new Set(DECKS.map((d) => d.id)).size).toBe(6)
    const ids = DECKS.flatMap((d) => d.cards.map((c) => c.id))
    expect(new Set(ids).size).toBe(ids.length)
    for (const d of DECKS.filter((x) => x.cards.length)) {
      expect(d.cards).toHaveLength(30)
      for (const c of d.cards) {
        expect(c.id.startsWith(`${d.id}:`)).toBe(true)
        expect(c.clues).toHaveLength(CLUES_PER_CARD)
        expect(new Set(c.clues).size).toBe(CLUES_PER_CARD)
      }
    }
  })

  it('sells four Países decks on the four shelves and two Capitais decks on the top two and Literatura 2 on Premium, with 30 cards each and ids that never clash with the map decks', () => {
    expect(SHOP_DECKS.map((d) => `${d.id}:${d.shelf}`)).toEqual([
      'countries-1:basic', 'countries-2:daily', 'countries-3:special', 'countries-4:premium', 'capitals-1:special', 'capitals-2:premium', 'literature-2:premium',
    ])
    const all = [...DECKS, ...SHOP_DECKS]
    expect(new Set(all.map((d) => d.id)).size).toBe(all.length)
    const ids = all.flatMap((d) => d.cards.map((c) => c.id))
    expect(new Set(ids).size).toBe(ids.length)
    const answers = SHOP_DECKS.flatMap((d) => d.cards.map((c) => c.answer))
    expect(new Set(answers).size).toBe(answers.length)
    for (const d of SHOP_DECKS) {
      expect(deckById(d.id)).toBe(d)
      expect(d.cards).toHaveLength(30)
      for (const c of d.cards) {
        expect(c.id.startsWith(`${d.id}:`)).toBe(true)
        expect(c.clues).toHaveLength(CLUES_PER_CARD)
        expect(new Set(c.clues).size).toBe(CLUES_PER_CARD)
        expect(isRightGuess(c.answer, c), c.id).toBe(true)
        if (d.id.startsWith('countries') || d.id.startsWith('capitals')) expect(c.flag, c.id).toMatch(/^[\u{1F1E6}-\u{1F1FF}]{2}$/u)
        else expect(c.flag, c.id).toBeUndefined()
      }
    }
  })

  it('translates every clue and answer of the shop decks into Portuguese', () => {
    for (const d of SHOP_DECKS) {
      for (const c of d.cards) {
        expect(c.answerPt, c.id).toBeTruthy()
        expect(c.cluesPt, c.id).toHaveLength(CLUES_PER_CARD)
        for (const pt of c.cluesPt ?? []) expect(pt.trim(), c.id).not.toBe('')
        expect(new Set(c.cluesPt).size, c.id).toBe(CLUES_PER_CARD)
      }
    }
    const germany = SHOP_DECKS[0].cards.find((c) => c.id === 'countries-1:germany')
    expect(germany?.answerPt).toBe('Alemanha')
    expect(germany?.cluesPt?.[1]).toBe('As feiras de Natal começaram aqui.')
  })

  it('keeps the map decks without translation (B1)', () => {
    for (const d of DECKS) expect(d.cards.every((c) => !c.cluesPt), d.id).toBe(true)
  })

  it('turns a country code into its flag', () => {
    expect(SHOP_DECKS[0].cards.find((c) => c.id === 'countries-1:brazil')?.flag).toBe('🇧🇷')
    expect(SHOP_DECKS[0].cards.find((c) => c.id === 'countries-1:united-kingdom')?.flag).toBe('🇬🇧')
  })

  it('opens a shop deck only once bought (or in developer mode)', () => {
    expect(ownedShopDecks([])).toEqual([])
    expect(ownedShopDecks([shopDeckItemId('countries-2')]).map((d) => d.id)).toEqual(['countries-2'])
    expect(ownedShopDecks([], true)).toHaveLength(SHOP_DECKS.length)
  })

  it('never gives the whole answer away in a clue', () => {
    for (const c of [...DECKS, ...SHOP_DECKS].flatMap((d) => d.cards)) {
      for (const clue of c.clues) {
        for (const a of [c.answer, ...c.accepted]) expect(canonical(clue), `${c.id}: ${clue}`).not.toContain(canonical(a).replace(/^the /, ''))
      }
    }
  })
})

describe('Who am I? points', () => {
  it('starts at 10: the first clue is free, each extra clue costs 1 and each wrong guess 2', () => {
    expect(winPoints(1, 0)).toBe(10)
    expect(winPoints(3, 1)).toBe(6)
    expect(pointsLeft(10, 0)).toBe(1)
    expect(winPoints(10, 0)).toBe(1)
  })

  it('loses the card after 3 wrong guesses or with nothing left', () => {
    expect(isLost(1, 2)).toBe(false)
    expect(isLost(1, 3)).toBe(true)
    expect(isLost(7, 2)).toBe(true) // 10 - 6 - 4 = 0
    expect(isLost(6, 2)).toBe(false)
  })

  it('accepts the name with or without "the", other names and one slip in a long name', () => {
    const alamo = places.cards.find((c) => c.id === 'places:the-alamo')!
    expect(isRightGuess('alamo', alamo)).toBe(true)
    expect(isRightGuess('The Alamo', alamo)).toBe(true)
    const helens = places.cards.find((c) => c.id === 'places:mount-st-helens')!
    expect(isRightGuess('mount saint helens', helens)).toBe(true)
    expect(isRightGuess('Grand Canyn', places.cards.find((c) => c.id === 'places:grand-canyon')!)).toBe(true)
    expect(isRightGuess('Yosemite', places.cards.find((c) => c.id === 'places:grand-canyon')!)).toBe(false)
    expect(isRightGuess('', alamo)).toBe(false)
  })

  it('shuffles the 10 clues into a new order', () => {
    const order = shuffledOrder(() => 0.3)
    expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
  })
})

describe('Who am I? records', () => {
  const now = new Date('2026-12-14T12:00:00')
  const old = (days: number, best: number): CardRecord => ({ best, playedAt: new Date(now.getTime() - days * day) })

  it('pays only what goes past the best mark', () => {
    expect(kmGain(7, undefined)).toBe(7)
    expect(kmGain(9, old(8, 7))).toBe(2)
    expect(kmGain(5, old(8, 7))).toBe(0)
  })

  it('lets a card improve only 7 days after it last counted, and never past 10', () => {
    expect(canScore(undefined, now)).toBe(true)
    expect(canScore(old(6, 4), now)).toBe(false)
    expect(canScore(old(7, 4), now)).toBe(true)
    expect(canScore(old(30, 10), now)).toBe(false)
  })

  it('scores the deck as the sum of the best marks, with medals at 70%, 50% and 30% of 300', () => {
    expect(deckCeiling(places)).toBe(300)
    const records = new Map(places.cards.slice(0, 21).map((c) => [c.id, { best: 10 }]))
    expect(deckScore(places, records)).toBe(210)
    expect(deckMedal(210, places)).toBe('🥇')
    expect(deckMedal(209, places)).toBe('🥈')
    expect(deckMedal(90, places)).toBe('🥉')
    expect(deckMedal(89, places)).toBeUndefined()
  })

  it('plays first the cards that can still score; when none can, the round is training', () => {
    const fresh = roundCards(places, new Map([[places.cards[0].id, old(1, 3)]]), now)
    expect(fresh.training).toBe(false)
    expect(fresh.cards).toHaveLength(29)
    const all = new Map(places.cards.map((c) => [c.id, old(1, 5)]))
    expect(roundCards(places, all, now)).toMatchObject({ training: true })
  })
})

describe('Who am I? decks', () => {
  it('opens the first deck at the Aduana do B1 and gives one pick at cities 56, 62, 68, 74 and 80', () => {
    expect(deckAccess(new Set(), []).open.size).toBe(0)
    const b1 = deckAccess(new Set(['customs:B1']), [])
    expect([...b1.open]).toEqual(['food'])
    expect(b1.choices).toBe(0)
    expect(milestoneCityNumber(b1.nextChoiceAt!)).toBe(56)
    expect(CHOICE_MILESTONES.map(milestoneCityNumber)).toEqual([56, 62, 68, 74, 80])
    const two = deckAccess(new Set(['customs:B1', 'en:b2:06', 'en:b2:12']), ['jobs'])
    expect(two.choices).toBe(1)
    expect(two.open.has('jobs')).toBe(true)
  })

  it('goes from the easiest theme to the hardest: Comida, Objetos de casa, … and Lugares dos EUA last', () => {
    expect(DECKS.map((d) => d.id)).toEqual(['food', 'home', 'jobs', 'screen', 'business', 'places'])
    const beaten = new Set(['customs:B1', ...CHOICE_MILESTONES])
    const next = (picked: string[]) => deckAccess(beaten, picked, false, DECKS).choosable
    expect(next([])).toEqual(['home'])
    expect(next(['home'])).toEqual(['jobs', 'screen', 'business'])
    expect(next(['home', 'jobs', 'screen'])).toEqual(['business'])
    expect(next(['home', 'jobs', 'screen', 'business'])).toEqual(['places'])
    expect(next(['home', 'jobs', 'screen', 'business', 'places'])).toEqual([])
    // Objetos de casa bought with a voucher: the first pick is free among the others.
    expect(deckAccess(beaten, [], false, DECKS, { game: false, decks: ['home'] }).choosable).toEqual(['jobs', 'screen', 'business'])
    expect(deckAccess(new Set(['customs:B1']), [], false, DECKS).choosable).toEqual([])
  })

  it('keeps Lugares dos EUA open for who already played it', () => {
    const played = new Map([['places:the-alamo', { best: 5 }]])
    expect([...deckAccess(new Set(['customs:B1']), [], false, DECKS, undefined, played).open]).toEqual(['food', 'places'])
    expect(deckAccess(new Set(), [], false, DECKS, undefined, played).open.size).toBe(0)
  })
})
