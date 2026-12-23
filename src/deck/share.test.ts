import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { db, type ExplorerEntry, type ExplorerWord } from '../db/db.ts'
import { decodeDeck, deckFileName, encodeDeck, wordStatus, type SharedWord } from './share.ts'
import { saveDeck, saveReceivedDeck } from './store.ts'

const [routeA, routeB] = phases[5].senses.map((s) => s.id)

const own = (lemma: string, extra: Partial<ExplorerWord> = {}): ExplorerWord =>
  ({ lemma, pos: 'noun', definition: `meaning of ${lemma}`, gap: { text: 'A ____ here.', answer: lemma, pt: 'Aqui.' }, synonyms: [], ...extra })
const entry = (id: number, extra: Partial<ExplorerEntry>): ExplorerEntry => ({ id, word: `w${id}`, status: 'ready', createdAt: new Date(2026, 11, 1), ...extra })
const customs = (n: number): SharedWord[] => Array.from({ length: n }, (_, i) => ({ custom: own(`word${i}`) }))
const file = (words: unknown[], extra = {}) => JSON.stringify({ app: 'wordtrip', kind: 'deck', version: 1, name: 'X', words, ...extra })

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('deck file', () => {
  it('goes and comes back whole, without where the word was found', () => {
    const verb = own('whisk', {
      pos: 'verb', translationPt: 'bater', meaningPt: 'bater rápido', ipa: 'wɪsk', antonym: 'fold', synonyms: ['beat'], relatedPt: { beat: 'bater' },
      moreGaps: [{ text: '____ it.', answer: 'Whisk' }], forms: { thirdPerson: 'whisks', past: 'whisked', pastParticiple: 'whisked', ing: 'whisking', irregular: false },
    })
    const content = encodeDeck('Cozinha {1}', [entry(1, { custom: verb, source: 'secret place', sentence: 'secret sentence' }), entry(2, { senseId: routeA })], 'Ana')
    expect(content).not.toContain('secret')
    expect(content).toMatch(/^Baralho do WordTrip: Cozinha \{1\}\./)
    expect(decodeDeck(content)).toEqual({ name: 'Cozinha {1}', from: 'Ana', words: [{ custom: verb }, { senseId: routeA }], unknown: 0 })
    // Some apps save text files with a BOM and Windows line ends.
    expect(decodeDeck(`\uFEFF${content.replace(/\n/g, '\r\n')}`).words).toHaveLength(2)
  })

  it('names the file after the deck', () => {
    expect(deckFileName('Café da manhã!')).toBe('wordtrip-baralho-cafe-da-manha.txt')
    expect(deckFileName('🍳')).toBe('wordtrip-baralho.txt')
  })

  it('refuses other files, broken decks and newer versions', () => {
    expect(() => decodeDeck('')).toThrow(/não é um baralho/)
    expect(() => decodeDeck('hello { world')).toThrow(/não é um baralho/)
    expect(() => decodeDeck('{"version":1,"tables":{}}')).toThrow(/não é um baralho/)
    expect(() => decodeDeck(file([{ custom: own('a') }]).slice(0, -5))).toThrow(/estragado/)
    expect(() => decodeDeck(file([{ custom: own('a') }], { version: 2 }))).toThrow(/versão mais nova/)
    expect(() => decodeDeck(file([]))).toThrow(/estragado/)
    expect(() => decodeDeck(file(customs(31)))).toThrow(/estragado/)
    expect(() => decodeDeck(file([{ custom: { ...own('a'), gap: { text: 'no blank', answer: 'a' } } }]))).toThrow(/estragado/)
    expect(() => decodeDeck(file([{ custom: { ...own('a'), pos: 'toString' } }]))).toThrow(/estragado/)
  })

  it('leaves out route words this app does not have', () => {
    expect(decodeDeck(file([{ senseId: 'en:future:n:9' }, { senseId: routeA }, { senseId: routeA }]))).toMatchObject({ words: [{ senseId: routeA }], unknown: 1 })
    expect(() => decodeDeck(file([{ senseId: 'en:future:n:9' }]))).toThrow(/Atualize/)
  })
})

describe('receiving a deck', () => {
  it('tells new, repeated, route and taken words apart', () => {
    const rows = [{ id: 7, name: 'D', textWords: 0, deck: { shelf: 'finds' as const }, createdAt: new Date() }, { id: 8, name: 'S', textWords: 0, createdAt: new Date() }]
    const entries = [entry(1, { custom: own('Grater') }), entry(2, { senseId: routeA, detourId: 7 }), entry(3, { senseId: routeB, detourId: 8 })]
    expect(wordStatus({ custom: own('whisk') }, entries, rows)).toBe('new')
    expect(wordStatus({ custom: own('grater') }, entries, rows)).toBe('repeated')
    expect(wordStatus({ senseId: routeA }, entries, rows)).toBe('taken')
    // In a song or an old text the route word can still join a deck.
    expect(wordStatus({ senseId: routeB }, entries, rows)).toBe('route')
  })

  it('creates the deck, moving a loose route word into it', async () => {
    await db.explorer.add(entry(1, { senseId: routeA }))
    const id = await saveReceivedDeck({ name: 'Cozinha', from: 'Ana', words: [...customs(9), { senseId: routeA }] })
    expect(await db.detours.get(id!)).toMatchObject({ name: 'Cozinha', deck: { shelf: 'finds', from: 'Ana' } })
    expect(await db.explorer.where('detourId').equals(id!).count()).toBe(10)
    expect(await db.explorer.count()).toBe(10)
    expect(await db.cards.count()).toBe(0)
    // Renaming the deck keeps who sent it.
    await saveDeck({ deckId: id, name: 'Panelas', entryIds: (await db.explorer.toArray()).map((e) => e.id!), shelf: 'finds' })
    expect(await db.detours.get(id!)).toMatchObject({ name: 'Panelas', deck: { from: 'Ana' } })
  })

  it('keeps fewer than 10 words loose', async () => {
    expect(await saveReceivedDeck({ name: 'Cozinha', words: customs(3) })).toBeUndefined()
    expect(await db.detours.count()).toBe(0)
    expect((await db.explorer.toArray()).every((e) => e.status === 'ready' && e.detourId === undefined)).toBe(true)
  })
})
