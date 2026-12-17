import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, type ExplorerEntry } from '../db/db.ts'
import { deckName, deckProblem, defaultDeckName, looseEntries, pickShortcut, readyNoticeStep, shelfGroups } from './deck.ts'
import { deleteDeck, saveDeck, saveDeckDraft } from './store.ts'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

const entry = (id: number, day: number, extra: Partial<ExplorerEntry> = {}): ExplorerEntry =>
  ({ id, word: `w${id}`, status: 'ready', createdAt: new Date(2026, 11, day), ...extra })

describe('deck rules', () => {
  it('names an unnamed deck after the biggest default number', () => {
    expect(defaultDeckName([], 'Baralho')).toBe('Baralho 1')
    expect(defaultDeckName(['Baralho 1', 'Cozinha', 'Baralho 2'], 'Baralho')).toBe('Baralho 3')
    expect(defaultDeckName(['Cozinha', 'Viagem'], 'Baralho')).toBe('Baralho 1')
    expect(defaultDeckName(['Baralho 4'], 'Baralho')).toBe('Baralho 5')
    expect(deckName('  ', ['Baralho 1'], 'Baralho')).toBe('Baralho 2')
    expect(deckName('x'.repeat(50), [], 'Baralho')).toHaveLength(40)
  })

  it('takes 10 to 30 words', () => {
    expect(deckProblem(9)).toMatch(/faltam 1/)
    expect(deckProblem(10)).toBeUndefined()
    expect(deckProblem(30)).toBeUndefined()
    expect(deckProblem(31)).toMatch(/tire 1/)
  })

  it('lists only ready words outside decks, songs and texts', () => {
    const list = [entry(1, 1), entry(2, 2, { detourId: 9 }), entry(3, 3, { status: 'inbox' })]
    expect(looseEntries(list).map((e) => e.id)).toEqual([1])
  })

  it('picks the oldest or newest words', () => {
    const list = [entry(1, 5), entry(2, 1), entry(3, 9)]
    expect(pickShortcut(list, 'oldest', 2)).toEqual([2, 1])
    expect(pickShortcut(list, 'newest', 2)).toEqual([3, 1])
  })

  it('splits a big shelf by letter', () => {
    expect(shelfGroups([{ name: 'b' }, { name: 'A' }])).toEqual([{ decks: [{ name: 'A' }, { name: 'b' }] }])
    const many = Array.from({ length: 16 }, (_, i) => ({ name: `${i % 2 ? 'Árvore' : 'Casa'} ${i}` }))
    expect(shelfGroups(many).map((g) => g.letter)).toEqual(['A', 'C'])
  })

  it('notices every full ten of loose words', () => {
    expect([9, 10, 19, 20].map(readyNoticeStep)).toEqual([0, 1, 1, 2])
  })
})

describe('deck store', () => {
  it('creates, edits and deletes a deck; words taken out go back loose', async () => {
    await db.explorer.bulkAdd(Array.from({ length: 12 }, (_, i) => entry(i + 1, i + 1)))
    const id = await saveDeck({ name: '', entryIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], shelf: 'finds' })
    expect((await db.detours.get(id))?.name).toBe('Baralho 1')
    expect(await db.explorer.where('detourId').equals(id).count()).toBe(10)

    await saveDeck({ deckId: id, name: 'Cozinha', entryIds: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], shelf: 'finds' })
    expect((await db.detours.get(id))?.name).toBe('Cozinha')
    expect((await db.explorer.get(1))?.detourId).toBeUndefined()
    expect((await db.explorer.get(12))?.detourId).toBe(id)

    await deleteDeck(id)
    expect(await db.detours.count()).toBe(0)
    expect(await db.explorer.where('detourId').equals(id).count()).toBe(0)
    expect(await db.explorer.count()).toBe(12)
  })

  it('keeps a draft without tying the words, then turns it into the deck', async () => {
    await db.explorer.bulkAdd(Array.from({ length: 10 }, (_, i) => entry(i + 1, i + 1)))
    const draft = await saveDeckDraft(undefined, 'Rascunho', [1, 2], 'finds')
    expect((await db.explorer.get(1))?.detourId).toBeUndefined()
    const id = await saveDeck({ draftId: draft, name: 'Pronto', entryIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], shelf: 'finds' })
    expect(id).toBe(draft)
    expect((await db.detours.get(id))?.deck?.draft).toBeUndefined()
  })
})
