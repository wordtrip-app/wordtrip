import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { db, type ExplorerWord } from '../db/db.ts'
import { deleteDeck } from '../deck/store.ts'
import { leftoverCount, looseEntries, tripLooseEntries } from '../deck/deck.ts'
import { buildQueue } from '../study/session.ts'
import { createTripDeck, deleteTrip, discardTripDraft, saveTripDraft } from './store.ts'
import { countWords, cutWords, rankWords, tripDeckName, tripTitle } from './trip.ts'

const now = new Date('2026-12-17T10:00:00')

beforeEach(async () => {
  await db.delete()
  await db.open()
})

const own = (lemma: string): ExplorerWord => ({
  lemma, pos: 'noun', definition: `a ${lemma}`, gap: { text: 'A ____ here.', answer: lemma }, synonyms: [],
})

describe('trip rules', () => {
  it('counts and cuts the text at the word limit', () => {
    expect(countWords("It's a long night. Sleep well!")).toBe(6)
    const text = Array.from({ length: 20 }, (_, i) => `w${i}`).join(' ') + '.'
    expect(cutWords(text, 30)).toEqual({ text, cut: false })
    const cut = cutWords(text, 5)
    expect(cut).toEqual({ text: 'w0 w1 w2 w3 w4', cut: true })
    expect(cutWords('one two three.', 3)).toEqual({ text: 'one two three.', cut: false })
  })

  it('ranks by count, then translation known, then commonness, then name', () => {
    const words = [
      { lemma: 'zeal', count: 2, sentence: '' },
      { lemma: 'nap', count: 2, sentence: '' },
      { lemma: 'insomnia', count: 6, sentence: '' },
      { lemma: 'apnea', count: 2, sentence: '' },
      { lemma: 'bed', count: 2, sentence: '' },
    ]
    const ranked = rankWords(words, (l) => l === 'nap' || l === 'bed', (l) => (l === 'bed' ? 5 : 1))
    expect(ranked.map((w) => w.lemma)).toEqual(['insomnia', 'bed', 'nap', 'apnea', 'zeal'])
  })

  it('names the Passeio and its decks', () => {
    expect(tripTitle(' ', ['Passeio 1', 'Sono'])).toBe('Passeio 2')
    expect(tripTitle('Sono e saúde', [])).toBe('Sono e saúde')
    expect(tripDeckName('Sono e saúde', [])).toBe('Sono e saúde 1')
    expect(tripDeckName('Sono e saúde', ['Sono e saúde 1'])).toBe('Sono e saúde 2')
    expect(tripDeckName('Mr. (X)', ['Mr. (X) 1'])).toBe('Mr. (X) 2')
  })
})

describe('trip store', () => {
  it('makes decks from a text and keeps the rest in its Sobras', async () => {
    const route = phases[0].senses[0]
    const leftovers = [{ lemma: 'apnea', count: 1, sentence: 'Sleep apnea is common.' }]
    const deckId = await createTripDeck({
      title: 'Sono', textWords: 120, entryIds: [], leftovers,
      picks: [
        { lemma: 'nap', sentence: 'A short nap helps.', custom: own('nap') },
        { lemma: route.lemma, sentence: 'x', routeSenseId: route.id },
      ],
    })
    const deck = await db.detours.get(deckId)
    expect(deck?.name).toBe('Sono 1')
    const tripId = deck!.deck!.tripId!
    const trip = await db.detours.get(tripId)
    expect(trip?.name).toBe('Sono')
    expect(trip?.trip?.leftovers).toEqual(leftovers)
    const entries = await db.explorer.toArray()
    expect(entries.map((e) => [e.word, e.detourId, e.tripId, e.source])).toEqual([
      ['nap', deckId, tripId, '🛣️ Sono'],
      [route.lemma, deckId, tripId, '🛣️ Sono'],
    ])

    // Trip words never go to the 🔖 Achados, nor to the daily session.
    expect(looseEntries(entries)).toEqual([])
    expect((await buildQueue('new', now)).some((q) => q.sense.id.startsWith('ex:'))).toBe(false)
    expect((await buildQueue('detour', now, deckId)).map((q) => q.sense.lemma).sort()).toEqual(['nap', route.lemma].sort())

    // A deck deleted sends its words to the Passeio's Sobras.
    await deleteDeck(deckId)
    const after = await db.explorer.toArray()
    expect(tripLooseEntries(after, tripId)).toHaveLength(2)
    expect(leftoverCount((await db.detours.get(tripId))!, after)).toBe(3)

    // The next deck takes words from the Sobras.
    const second = await createTripDeck({
      tripId, title: 'ignored', textWords: 0, leftovers: [],
      entryIds: after.map((e) => e.id!),
      picks: [{ lemma: 'apnea', sentence: 'Sleep apnea is common.', custom: own('apnea') }],
    })
    expect((await db.detours.get(second))?.name).toBe('Sono 1')
    expect(await db.explorer.where('detourId').equals(second).count()).toBe(3)
    expect((await db.detours.get(tripId))?.name).toBe('Sono')

    await deleteTrip(tripId)
    expect(await db.explorer.count()).toBe(0)
    expect(await db.detours.count()).toBe(0)
  })

  it('keeps a draft and discards it', async () => {
    const id = await saveTripDraft(undefined, 'Rascunho', 50, { text: 'x' })
    expect((await db.detours.get(id))?.trip?.draft).toEqual({ text: 'x' })
    expect(await saveTripDraft(id, 'Outro', 50, { text: 'y' })).toBe(id)
    expect((await db.detours.get(id))?.name).toBe('Outro')
    // A draft that becomes the first deck keeps the row, with the title typed then.
    const deckId = await createTripDeck({ tripId: id, title: 'Final', textWords: 50, entryIds: [], leftovers: [], picks: [{ lemma: 'nap', sentence: 'A nap.', custom: own('nap') }] })
    expect((await db.detours.get(id))?.name).toBe('Final')
    expect((await db.detours.get(id))?.trip?.draft).toBeUndefined()
    expect((await db.detours.get(deckId))?.deck?.tripId).toBe(id)
    // Discarding a later draft keeps the Passeio.
    await saveTripDraft(id, '', 0, { more: true })
    await discardTripDraft(id)
    expect((await db.detours.get(id))?.trip).toEqual({ leftovers: [] })
    const lone = await saveTripDraft(undefined, '', 10, {})
    await discardTripDraft(lone)
    expect(await db.detours.get(lone)).toBeUndefined()
  })
})
