import { liveQuery } from 'dexie'
import { db } from '../db/db.ts'
import { isBritish, TRIP } from '../language.ts'
import { hasChanges, onThisTrip, type Customization, type Draft } from './bodyshop.ts'
import { applyCustomizations } from './overlay.ts'

// Saving the 🖌 Funilaria changes. The cards follow the table by themselves (startCustomizations),
// so a backup or a Drive sync that brings other changes shows up on the cards too.

/** Keeps the cards in step with the learner's changes; called once when the app starts. */
export function startCustomizations() {
  liveQuery(() => db.customizations.toArray()).subscribe({ next: applyCustomizations, error: () => {} })
}

/** 🖌 on an unchanged card: marks it for the Funilaria, or takes the mark off. Returns whether it is marked now. */
export async function toggleMark(senseId: string, now = new Date()): Promise<boolean> {
  return db.transaction('rw', db.customizations, async () => {
    const row = await db.customizations.get(senseId)
    if (row?.editedAt || row?.draft) return true
    if (row) {
      await db.customizations.delete(senseId)
      return false
    }
    await db.customizations.put({ senseId, markedAt: now })
    return true
  })
}

/** Saves the learner's version of a card; with nothing changed, the card goes back to only marked. */
export async function saveCustomization(c: Customization, now = new Date()) {
  const { editedAt: _, draft: _draft, ...rest } = c
  // The other trip's sentences stay with the card.
  const row = await db.customizations.get(c.senseId)
  const other = row && onThisTrip(row).otherSentences
  const next: Customization = { ...rest, ...(isBritish ? { trip: TRIP } : {}), ...(other ? { otherSentences: other } : {}) }
  await db.customizations.put(hasChanges(next) ? { ...next, editedAt: now } : { senseId: c.senseId, markedAt: c.markedAt })
}

/** Keeps an unfinished edit to continue later; the card itself doesn't change. */
export async function saveCustomizationDraft(senseId: string, fields: Draft, anchor: string, now = new Date()) {
  await db.transaction('rw', db.customizations, async () => {
    const row = onThisTrip((await db.customizations.get(senseId)) ?? { senseId, markedAt: now })
    await db.customizations.put({ ...row, draft: { fields, anchor, at: now } })
  })
}
