import { Rating } from 'ts-fsrs'
import { db } from '../db/db.ts'
import { applyReview } from './scheduler.ts'
import type { ExamMistake } from './errorKind.ts'

/**
 * The words a boss or mini-boss caught count as wrong answers: the card goes back to 🔴 with an
 * FSRS "Again" (review in minutes) and the mistake is logged, so it shows up in "Palavras mais
 * difíceis" and in the Oficina. Call it inside a transaction that includes db.cards and db.reviews.
 */
export async function markExamMisses(senseIds: string[], now: Date, mistakes: Pick<ExamMistake, 'senseId' | 'kind'>[] = []) {
  if (!senseIds.length) return
  // The kind of each mistake goes with it: a form mistake (-s, -ed…) does not send the word to the Oficina.
  const kindOf = new Map(mistakes.map((m) => [m.senseId, m.kind]))
  for (const card of await db.cards.where('senseId').anyOf(senseIds).toArray()) {
    const kind = kindOf.get(card.senseId)
    await db.cards.put(applyReview(card, Rating.Again, 0, false, now))
    await db.reviews.add({
      cardId: card.id, senseId: card.senseId, at: now, mode: card.mode, selfScore: 0, finalScore: 0, correct: false,
      typo: false, usedTranslation: false, usedHint: false, knownShortcut: false, durationMs: 0, exam: true,
      ...(kind ? { errorKind: kind } : {}),
    })
  }
}
