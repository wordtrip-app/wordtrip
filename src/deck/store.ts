import { db, type Deck } from '../db/db.ts'
import { decksOf, deckName, DECK_SHELVES, type Shelf } from './deck.ts'

// Saving the 🧤 Porta-luvas decks (see deck.ts for the rules).

/** Names already used by the shelf's decks, for the default "Baralho N". */
async function shelfNames(shelf: Shelf, except?: number): Promise<string[]> {
  return decksOf(await db.detours.toArray()).filter((d) => d.deck?.shelf === shelf && d.id !== except).map((d) => d.name)
}

/**
 * Creates (or, with `deckId`, changes) a deck with exactly these words. Words taken out go back
 * to the loose list with their history; a draft becomes the deck. Returns the deck's id.
 */
export async function saveDeck(input: { deckId?: number; draftId?: number; name: string; entryIds: number[]; shelf: Shelf; base?: string }): Promise<number> {
  return db.transaction('rw', db.detours, db.explorer, async () => {
    const existing = input.deckId !== undefined ? await db.detours.get(input.deckId) : undefined
    const name = deckName(input.name, await shelfNames(input.shelf, input.deckId), input.base ?? DECK_SHELVES[input.shelf].base)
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
