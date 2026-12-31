import { db, type ExplorerEntry } from '../db/db.ts'
import { wordOfSkeleton, type Skeleton } from '../explorer/skeleton.ts'

/** Saves the cards the learner checked: each waiting word of the Diário becomes a ready one. */
export async function completeInbox(cards: { entry: ExplorerEntry; skeleton: Skeleton }[]): Promise<void> {
  await db.transaction('rw', db.explorer, async () => {
    for (const { entry, skeleton } of cards) {
      // Read again: the word may have been completed or deleted meanwhile.
      const now = await db.explorer.get(entry.id!)
      if (now?.status !== 'inbox') continue
      await db.explorer.put({ ...now, word: skeleton.lemma.trim(), status: 'ready', draft: undefined, senseId: undefined, custom: wordOfSkeleton(skeleton) })
    }
  })
}
