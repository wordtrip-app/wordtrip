import { db } from '../db/db.ts'

// 🚨 "Tenho dificuldade": the traveler marks a word on the card (after answering), on the card
// opened from Favoritos or in the Dictionary, and it goes to the Oficina, first in line. The mark
// goes away by itself when the word is repaired.

/** Marks or unmarks a sense with 🚨. */
export async function toggleStruggle(senseId: string, now = new Date()) {
  await db.transaction('rw', db.struggles, async () => {
    if (await db.struggles.get(senseId)) await db.struggles.delete(senseId)
    else await db.struggles.put({ senseId, at: now })
  })
}

/** The words just repaired in the Oficina lose their 🚨. */
export async function clearStruggles(senseIds: string[]) {
  if (senseIds.length) await db.struggles.bulkDelete(senseIds)
}
