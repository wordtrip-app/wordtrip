import { db } from '../db/db.ts'

/** New words per training session of a deck, song or old Desvio (due reviews come on top). */
export const DETOUR_NEW_PER_SESSION = 10

/** Deletes a song or an old Desvio, its words and their cards (route words stay on the route). */
export async function deleteDetour(detourId: number): Promise<void> {
  await db.transaction('rw', db.detours, db.explorer, db.cards, db.cardPictures, async () => {
    const entries = await db.explorer.where('detourId').equals(detourId).toArray()
    const ownIds = entries.filter((e) => e.custom && e.id !== undefined).map((e) => `ex:${e.id}`)
    await db.cards.where('senseId').anyOf(ownIds).delete()
    await db.cardPictures.bulkDelete(ownIds)
    await db.explorer.where('detourId').equals(detourId).delete()
    await db.detours.delete(detourId)
  })
}
