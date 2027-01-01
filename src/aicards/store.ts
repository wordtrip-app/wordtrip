import { db, getSettings, type ExplorerEntry } from '../db/db.ts'
import type { AiDraft } from './aicards.ts'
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

/** Keeps the check screen of 📥 Completar palavras (undefined throws it away); a Passeio and a song keep theirs in their own draft. */
export async function saveInboxDraft(draft: AiDraft | undefined): Promise<void> {
  await db.transaction('rw', db.settings, async () => {
    const settings = await getSettings()
    if (draft || settings.aiDraft) await db.settings.put({ ...settings, aiDraft: draft })
  })
}
