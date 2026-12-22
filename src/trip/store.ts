import { db, type ExplorerEntry, type ExplorerWord, type TripWord } from '../db/db.ts'
import { decksOf, tripsOf } from '../deck/deck.ts'
import { explorerSenseId } from '../explorer/explorer.ts'
import { tripDeckName, tripTitle } from './trip.ts'

// Saving the 🛣️ Passeios (see trip.ts for the rules).

/** A word chosen for a Passeio deck: the route's card (📍, studied early) or the learner's own card. */
export interface TripPick {
  lemma: string
  sentence: string
  routeSenseId?: string
  custom?: ExplorerWord
}

export interface NewTripDeck {
  /** The Passeio, when it already exists (a deck from its 📋 Sobras, or a draft). */
  tripId?: number
  title: string
  textWords: number
  /** New words of the text, chosen for the deck. */
  picks: TripPick[]
  /** Words of the Passeio already set up and waiting in its Sobras, chosen for the deck. */
  entryIds: number[]
  /** Words of the text not chosen: they stay in the Sobras. */
  leftovers: TripWord[]
}

/** Whether the Passeio already has words (in decks or in its Sobras), not just a draft. */
const hasWords = async (tripId: number) => (await db.explorer.filter((e) => e.tripId === tripId).count()) > 0

/** Creates the Passeio (if new) and its next deck; returns the deck's id. */
export async function createTripDeck(input: NewTripDeck): Promise<number> {
  const now = new Date()
  return db.transaction('rw', db.detours, db.explorer, async () => {
    const rows = await db.detours.toArray()
    const existing = input.tripId !== undefined ? rows.find((d) => d.id === input.tripId && d.trip) : undefined
    let tripId: number
    let title: string
    if (existing) {
      tripId = existing.id!
      title = existing.name
      // A draft of a new Passeio (no words yet) still takes the title typed now.
      if (!(await hasWords(tripId))) {
        title = tripTitle(input.title, tripsOf(rows).filter((d) => d.id !== tripId).map((d) => d.name))
      }
      await db.detours.put({ ...existing, name: title, textWords: input.textWords || existing.textWords, trip: { leftovers: input.leftovers } })
    } else {
      title = tripTitle(input.title, tripsOf(rows).map((d) => d.name))
      tripId = (await db.detours.add({ name: title, textWords: input.textWords, trip: { leftovers: input.leftovers }, createdAt: now })) as number
    }
    const name = tripDeckName(title, decksOf(rows).filter((d) => d.deck?.tripId === tripId).map((d) => d.name))
    const deckId = (await db.detours.add({ name, textWords: 0, deck: { shelf: 'trips', tripId }, createdAt: now })) as number
    const source = `🛣️ ${title}`
    const entries: ExplorerEntry[] = input.picks.map((p) => ({
      word: p.lemma,
      sentence: p.sentence,
      source,
      status: 'ready',
      detourId: deckId,
      tripId,
      createdAt: now,
      ...(p.routeSenseId ? { senseId: p.routeSenseId } : { custom: p.custom }),
    }))
    await db.explorer.bulkAdd(entries)
    await db.explorer.where('id').anyOf(input.entryIds).modify((e) => { if (e.tripId === tripId) e.detourId = deckId })
    return deckId
  })
}

/** Keeps the choice screen as a draft of the Passeio (a new one, or the next deck of one); returns the Passeio's id. */
export async function saveTripDraft(tripId: number | undefined, title: string, textWords: number, draft: unknown): Promise<number> {
  const existing = tripId !== undefined ? await db.detours.get(tripId) : undefined
  if (existing?.trip) {
    await db.detours.update(tripId!, { ...((await hasWords(tripId!)) ? {} : { name: title.trim() }), trip: { ...existing.trip, draft } })
    return tripId!
  }
  return (await db.detours.add({ name: title.trim(), textWords, trip: { leftovers: [], draft }, createdAt: new Date() })) as number
}

/** Drops the draft of a Passeio (a Passeio with no deck goes away with it). */
export async function discardTripDraft(tripId: number): Promise<void> {
  const row = await db.detours.get(tripId)
  if (!row?.trip) return
  if (await hasWords(tripId)) await db.detours.update(tripId, { trip: { leftovers: row.trip.leftovers } })
  else await db.detours.delete(tripId)
}

/** Deletes a Passeio: its decks, its own words and their cards (📍 route words stay on the route). */
export async function deleteTrip(tripId: number): Promise<void> {
  await db.transaction('rw', db.detours, db.explorer, db.cards, db.cardPictures, async () => {
    const entries = await db.explorer.filter((e) => e.tripId === tripId).toArray()
    const ownIds = entries.filter((e) => e.custom && e.id !== undefined).map((e) => explorerSenseId(e.id!))
    await db.cards.where('senseId').anyOf(ownIds).delete()
    await db.cardPictures.bulkDelete(ownIds)
    await db.explorer.bulkDelete(entries.map((e) => e.id!))
    const decks = (await db.detours.toArray()).filter((d) => d.deck?.tripId === tripId)
    await db.detours.bulkDelete([tripId, ...decks.map((d) => d.id!)])
  })
}
