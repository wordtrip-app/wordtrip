import { db, type Deck, type ExplorerEntry } from '../db/db.ts'
import { decksOf, deckName, DECK_SHELVES, type Shelf } from './deck.ts'
import { getSense } from '../content/index.ts'
import { becomesDeck, wordStatus, type SharedWord } from './share.ts'

// Saving the 🧤 Porta-luvas decks (see deck.ts for the rules).

/** Names already used by the shelf's decks, for the default "Baralho N". */
async function shelfNames(shelf: Shelf, except?: number): Promise<string[]> {
  return decksOf(await db.detours.toArray()).filter((d) => d.deck?.shelf === shelf && d.id !== except).map((d) => d.name)
}

/**
 * Creates (or, with `deckId`, changes) a deck with exactly these words. Words taken out go back
 * to the loose list with their history; a draft becomes the deck. Returns the deck's id.
 */
export async function saveDeck(input: { deckId?: number; draftId?: number; name: string; entryIds: number[]; shelf: Shelf; nameMax?: number }): Promise<number> {
  return db.transaction('rw', db.detours, db.explorer, async () => {
    const existing = input.deckId !== undefined ? await db.detours.get(input.deckId) : undefined
    const name = deckName(input.name, await shelfNames(input.shelf, input.deckId), DECK_SHELVES[input.shelf].base, input.nameMax)
    let id: number
    if (existing?.deck) {
      id = input.deckId!
      await db.detours.update(id, { name })
    } else {
      const deck: Deck = { shelf: input.shelf }
      if (input.draftId !== undefined && (await db.detours.get(input.draftId))?.deck?.draft) {
        id = input.draftId
        await db.detours.put({ ...(await db.detours.get(id))!, name, deck })
      } else {
        id = (await db.detours.add({ name, textWords: 0, deck, createdAt: new Date() })) as number
      }
    }
    const chosen = new Set(input.entryIds)
    await db.explorer.where('detourId').equals(id).modify((e) => { if (!chosen.has(e.id!)) delete e.detourId })
    await db.explorer.where('id').anyOf(input.entryIds).modify((e) => { e.detourId = id })
    return id
  })
}

/** Saves the choice as a draft (no words tied to it yet); returns its id. */
export async function saveDeckDraft(draftId: number | undefined, name: string, entryIds: number[], shelf: Shelf): Promise<number> {
  const deck: Deck = { shelf, draft: { entryIds } }
  if (draftId !== undefined && (await db.detours.get(draftId))?.deck?.draft) {
    await db.detours.update(draftId, { name: name.trim(), deck })
    return draftId
  }
  return (await db.detours.add({ name: name.trim(), textWords: 0, deck, createdAt: new Date() })) as number
}

/** Deletes a deck: its words go back to the loose list (a Passeio's, to its 📋 Sobras) with their history (a draft just goes away). */
export async function deleteDeck(id: number): Promise<void> {
  await db.transaction('rw', db.detours, db.explorer, async () => {
    await db.explorer.where('detourId').equals(id).modify((e) => { delete e.detourId })
    await db.detours.delete(id)
  })
}

/** Saves a try of the deck's mini-boss in the deck (outside the trip's tests). */
export async function saveDeckBossTry(id: number, t: { at: Date; correct: number; total: number }): Promise<void> {
  const d = await db.detours.get(id)
  if (!d?.deck) return
  await db.detours.update(id, { deck: { ...d.deck, bossTries: [...(d.deck.bossTries ?? []), t] } })
}

/**
 * Saves the ticked words of a received deck (see share.ts) as a new 🔖 Achados deck, or as loose
 * ready words when they are too few for one. A 📍 word waiting loose in the Diário moves into the
 * deck; one already in a deck stays there. Returns the deck's id, or undefined without a deck.
 */
export async function saveReceivedDeck(input: { name: string; from?: string; words: SharedWord[] }): Promise<number | undefined> {
  return db.transaction('rw', db.detours, db.explorer, async () => {
    const rows = await db.detours.toArray()
    const entries = await db.explorer.toArray()
    const words = input.words.filter((w) => wordStatus(w, entries, rows) !== 'taken')
    const name = deckName(input.name, await shelfNames('finds'), DECK_SHELVES.finds.base)
    const now = new Date()
    const deck: Deck = { shelf: 'finds', from: input.from }
    const detourId = becomesDeck(words.length) ? ((await db.detours.add({ name, textWords: 0, deck, createdAt: now })) as number) : undefined
    const source = `Baralho “${name}”${input.from ? `, de ${input.from}` : ''}`
    const fresh: ExplorerEntry[] = []
    for (const w of words) {
      const loose = w.senseId !== undefined ? entries.find((e) => e.senseId === w.senseId && e.detourId === undefined) : undefined
      if (loose) {
        if (detourId !== undefined) await db.explorer.update(loose.id!, { detourId })
        continue
      }
      const word = w.custom?.lemma ?? getSense(w.senseId!)?.lemma ?? ''
      const entry: ExplorerEntry = { word, source, status: 'ready', createdAt: now, ...(w.custom ? { custom: w.custom } : { senseId: w.senseId }) }
      fresh.push(detourId === undefined ? entry : { ...entry, detourId })
    }
    await db.explorer.bulkAdd(fresh)
    return detourId
  })
}
