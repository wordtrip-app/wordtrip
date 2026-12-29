import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { backedUpTables, type BackupFile } from '../db/backup.ts'
import { db } from '../db/db.ts'
import { routeCities } from '../game/route.ts'
import { mergeTrips } from './merge.ts'
import { same } from './same.ts'

type Row = Record<string, unknown>
type Tables = Record<string, Row[]>
const at = (day: number, hour = 12, ms = 0) => new Date(Date.UTC(2026, 11, day, hour, 0, 0, ms))
const trip = (tables: Tables): BackupFile => ({ app: 'wordtrip', version: 1, exportedAt: at(1), tables: structuredClone(tables) })
const card = (id: string, last: Date, extra: Row = {}) => ({ id: `${id}#meaning`, senseId: id, fsrs: { reps: 1, last_review: last }, createdAt: at(1), ...extra })
const review = (id: number, senseId: string, when: Date) => ({ id, cardId: `${senseId}#meaning`, senseId, at: when, correct: true })
const day = (date: string, xp: number, extra: Row = {}) => ({ date, xp, activeSeconds: xp * 10, cardsReviewed: xp, newCards: 0, ...extra })
const own = (id: number, word: string, createdAt: Date, extra: Row = {}) => ({ id, word, status: 'ready', custom: { lemma: word, definition: word }, createdAt, ...extra })

/** Joins and returns the tables, checking that the other device gets the same trip. */
function join(base: Tables | null, local: Tables, remote: Tables) {
  const b = base && trip(base)
  const joined = mergeTrips(b, trip(local), trip(remote))
  return { ...joined, tables: joined.trip.tables as Tables }
}

describe('joining two devices', () => {
  it("the owner's example: a song set up here and two bosses beaten there", () => {
    const [first, second] = routeCities().map((c) => c.phaseId)
    const base: Tables = { days: [day('2026-12-20', 5)], bossAttempts: [], detours: [], explorer: [] }
    const { tables, mine, theirs, replaced } = join(base, {
      ...base,
      detours: [{ id: 1, name: 'Hey Jude', textWords: 9, song: { artist: 'Beatles', genre: 'rock', verses: [] }, createdAt: at(21) }],
      explorer: [own(1, 'better', at(21), { detourId: 1 })],
    }, {
      ...base,
      bossAttempts: [first, second].map((phaseId, i) => ({ id: i + 1, phaseId, at: at(22 + i), correct: 9, total: 10, passed: true })),
    })
    expect(tables.detours).toHaveLength(1)
    expect(tables.explorer).toMatchObject([{ id: 1, detourId: 1 }])
    expect(tables.bossAttempts).toHaveLength(2)
    expect(mine).toMatchObject({ songs: 1, bosses: 0, words: 0 })
    expect(theirs).toMatchObject({ songs: 0, bosses: 2 })
    expect(replaced).toBe(false)
  })

  it('adds the answers of both sides, without repeating the ones they share', () => {
    const shared = review(1, 'en:a', at(20))
    const { tables } = join(null, { reviews: [shared, review(2, 'en:b', at(23))] }, { reviews: [shared, review(2, 'en:c', at(21)), review(3, 'en:d', at(22))] })
    expect(tables.reviews.map((r) => [r.id, r.senseId])).toEqual([[1, 'en:a'], [2, 'en:c'], [3, 'en:d'], [4, 'en:b']])
  })

  it('a word answered on both follows the latest answer', () => {
    const { tables } = join({ cards: [card('en:a', at(1))] }, { cards: [card('en:a', at(5), { mode: 'typing', typedRight: true })] }, { cards: [card('en:a', at(6), { mode: 'choice' })] })
    expect(tables.cards).toHaveLength(1)
    expect(tables.cards[0]).toMatchObject({ mode: 'choice', typedRight: true, fsrs: { last_review: at(6) } })
  })

  it('adds up a day studied on both sides, counting what they share only once', () => {
    const base = { days: [day('2026-12-20', 10)] }
    const local = { days: [day('2026-12-20', 15, { sessionDone: true }), day('2026-12-21', 4)] }
    const remote = { days: [day('2026-12-20', 12), day('2026-12-21', 3)] }
    expect(join(base, local, remote).tables.days).toMatchObject([{ xp: 17, activeSeconds: 170, sessionDone: true }, { xp: 7 }])
    // The first sync on a device doesn't know what is shared: the larger one, never twice.
    expect(join(null, local, remote).tables.days).toMatchObject([{ xp: 15 }, { xp: 4 }])
  })

  it('what was deleted on one side goes, unless the other side changed it', () => {
    const base = { favorites: [{ senseId: 'a', at: at(1) }, { senseId: 'b', at: at(1) }], mnemonics: [{ senseId: 'a', text: 'x', updatedAt: at(1) }] }
    const { tables } = join(base, { favorites: [base.favorites[0]], mnemonics: [] }, { favorites: base.favorites, mnemonics: [{ senseId: 'a', text: 'y', updatedAt: at(2) }] })
    expect(tables.favorites.map((f) => f.senseId)).toEqual(['a'])
    expect(tables.mnemonics).toMatchObject([{ text: 'y' }])
    expect(join(null, { favorites: [] }, base).tables.favorites).toHaveLength(2)
  })

  it('a table the other version of the app does not know was not emptied', () => {
    const base = { customizations: [{ senseId: 'a', markedAt: at(1) }] }
    expect(join(base, base, {}).tables.customizations).toHaveLength(1)
  })

  it("two devices' own words with the same number both stay, each with its card and history", () => {
    const base: Tables = { explorer: [own(1, 'old', at(1))], cards: [card('ex:1', at(2))], reviews: [], favorites: [] }
    const local: Tables = {
      ...base, explorer: [...base.explorer, own(2, 'cozy', at(3))], cards: [...base.cards, card('ex:2', at(4))], reviews: [review(1, 'ex:2', at(4))],
    }
    const remote: Tables = {
      ...base,
      explorer: [...base.explorer, own(2, 'rusty', at(5), { detourId: 1 })],
      cards: [...base.cards, card('ex:2', at(6))],
      reviews: [review(1, 'ex:2', at(6))],
      favorites: [{ senseId: 'ex:2', at: at(6) }],
      bossAttempts: [{ id: 1, phaseId: 'x', at: at(7), passed: false, mistakes: [{ senseId: 'ex:2' }] }],
      detours: [{ id: 1, name: 'Baralho 1', deck: { shelf: 'finds', draft: { entryIds: [1, 2] } }, createdAt: at(5) }],
    }
    const { tables } = join(base, local, remote)
    expect(tables.explorer.map((w) => [w.id, w.word])).toEqual([[1, 'old'], [2, 'cozy'], [3, 'rusty']])
    expect(tables.cards.map((c) => c.id)).toEqual(['ex:1#meaning', 'ex:2#meaning', 'ex:3#meaning'])
    expect(tables.reviews.map((r) => [r.senseId, r.cardId])).toEqual([['ex:2', 'ex:2#meaning'], ['ex:3', 'ex:3#meaning']])
    expect(tables.favorites[0].senseId).toBe('ex:3')
    expect(tables.bossAttempts[0].mistakes).toEqual([{ senseId: 'ex:3' }])
    expect(tables.detours[0].deck).toMatchObject({ draft: { entryIds: [1, 3] } })
  })

  it('decks and texts with the same number both stay, with their words', () => {
    const deck = (id: number, name: string, createdAt: Date, extra: Row = {}) => ({ id, name, deck: { shelf: 'trips', ...extra }, createdAt })
    const { tables } = join({}, {
      detours: [deck(1, 'Mine', at(1))], explorer: [own(1, 'a', at(1), { detourId: 1 })],
    }, {
      detours: [{ id: 1, name: 'Text', trip: { leftovers: [] }, createdAt: at(2) }, deck(2, 'Text 1', at(2), { tripId: 1 })],
      explorer: [own(1, 'b', at(2), { detourId: 2, tripId: 1 })],
    })
    const [mine, text, theirs] = tables.detours
    expect([mine, text, theirs].map((d) => d.name)).toEqual(['Mine', 'Text', 'Text 1'])
    expect(new Set(tables.detours.map((d) => d.id)).size).toBe(3)
    expect((theirs.deck as Row).tripId).toBe(text.id)
    expect(tables.explorer[1]).toMatchObject({ word: 'b', detourId: theirs.id, tripId: text.id })
  })

  it('a deleted word whose number is still in the history is never mixed with a new word', () => {
    const { tables } = join({}, { explorer: [own(1, 'mine', at(3))], reviews: [review(1, 'ex:1', at(3))] }, { explorer: [], reviews: [review(1, 'ex:1', at(1))] })
    expect(new Set(tables.reviews.map((r) => r.senseId)).size).toBe(2)
  })

  it('a deck renamed here and tested there keeps both changes; renamed on both, the newest name', () => {
    const base = { detours: [{ id: 1, name: 'A', deck: { shelf: 'finds' }, createdAt: at(1) }] }
    const row = base.detours[0]
    const tested = { ...row, deck: { shelf: 'finds', bossTries: [{ at: at(4), correct: 9, total: 10 }] }, updatedAt: at(4) }
    const one = join(base, { detours: [{ ...row, name: 'B', updatedAt: at(3) }] }, { detours: [tested] })
    expect(one.tables.detours[0]).toMatchObject({ name: 'B', deck: { bossTries: [{ correct: 9 }] } })
    expect(one.replaced).toBe(false)
    const two = join(base, { detours: [{ ...row, name: 'B', updatedAt: at(3) }] }, { detours: [{ ...tested, name: 'C' }] })
    expect(two.tables.detours[0].name).toBe('C')
    expect(two.replaced).toBe(true)
  })

  it('a word deleted here and studied there comes back whole', () => {
    const base: Tables = {
      detours: [{ id: 1, name: 'Song', song: { verses: [] }, createdAt: at(1) }], explorer: [own(1, 'a', at(1), { detourId: 1 })], cards: [card('ex:1', at(2))],
    }
    const { tables } = join(base, { detours: [], explorer: [], cards: [] }, { ...base, cards: [card('ex:1', at(5))] })
    expect([tables.detours.length, tables.explorer.length, tables.cards.length]).toEqual([1, 1, 1])
    // Not studied there: it stays deleted.
    const gone = join(base, { detours: [], explorer: [], cards: [] }, base).tables
    expect([gone.detours.length, gone.explorer.length, gone.cards.length]).toEqual([0, 0, 0])
  })

  it('the same pack is paid once, and a spare tire comes back when the other side studied that day', () => {
    const pack = (id: number, when: Date) => ({ id, itemId: 'en:pack:sports', cost: 100, at: when })
    const spare = { id: 1, itemId: 'spare-tire', cost: 50, at: at(1) }
    const { tables } = join({ purchases: [spare], days: [] }, {
      purchases: [{ ...spare, usedFor: '2026-12-20' }, pack(2, at(21))], days: [],
    }, {
      purchases: [spare, pack(2, at(22))], days: [day('2026-12-20', 90, { exerciseDone: true })],
    })
    expect(tables.purchases.map((p) => [p.itemId, p.usedFor])).toEqual([['spare-tire', undefined], ['en:pack:sports', undefined]])
  })

  it('settings changed on each side are both kept, and what opened stays open', () => {
    const base = { settings: [{ id: 'app', cardsPerDay: 15, accent: 'US', openedBosses: ['a'] }] }
    const { tables } = join(base, { settings: [{ id: 'app', cardsPerDay: 20, accent: 'US', openedBosses: ['a', 'b'] }] }, { settings: [{ id: 'app', cardsPerDay: 15, accent: 'UK', openedBosses: ['a', 'c'] }] })
    expect(tables.settings[0]).toMatchObject({ cardsPerDay: 20, accent: 'UK' })
    expect(tables.settings[0].openedBosses).toEqual(['a', 'b', 'c'])
  })

  it('joining again changes nothing', () => {
    const base: Tables = { explorer: [own(1, 'old', at(1))], days: [day('2026-12-20', 10)], reviews: [] }
    const local: Tables = { explorer: [...base.explorer, own(2, 'mine', at(2))], days: [day('2026-12-20', 12)], reviews: [review(1, 'ex:2', at(3))] }
    const remote: Tables = { explorer: [...base.explorer, own(2, 'theirs', at(2, 13))], days: [day('2026-12-20', 11)], reviews: [review(1, 'ex:2', at(4))] }
    const once = join(base, local, remote).tables
    expect(once.days[0].xp).toBe(13)
    // Joined here but the upload failed: the Drive is still as it was, and is now the base.
    expect(same(join(remote, once, remote).tables, once)).toBe(true)
    expect(same(join(once, once, once).tables, once)).toBe(true)
    // The other device, with something new since, joins what this one sent.
    const other = join(remote, { ...remote, days: [day('2026-12-20', 14)] }, once).tables
    expect(other.days[0].xp).toBe(16)
    expect(other.explorer.map((w) => w.word).sort()).toEqual(['mine', 'old', 'theirs'])
    expect(other.reviews.map((r) => (other.explorer.find((w) => `ex:${w.id}` === r.senseId))?.word)).toEqual(['mine', 'theirs'])
  })
})

it('every table of the backup has a rule for joining', () => {
  const row = (x: string, day: number) => ({ id: x, senseId: x, phaseId: x, date: x, itemId: x, at: at(day), createdAt: at(day) })
  for (const { name } of backedUpTables(db)) expect(join({}, { [name]: [row('a', 1)] }, { [name]: [row('b', 2)] }).tables[name], `${name} needs a rule in merge.ts`).toHaveLength(2)
})
