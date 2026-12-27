import type { Cefr } from '../content/types.ts'
import type { StudyCard } from '../db/db.ts'
import { newStudyCard } from './scheduler.ts'

// The words a placement test skipped: yellow cards the learner never really saw. They wait in a
// line of their own (never in the overdue reviews) and come back a few a day, sharing one ceiling
// however many tests were passed. The first time one shows up it is answered as a new card.

/** Share of the day's review slots the skipped words can take, at most. */
export const SKIPPED_SHARE = 1 / 3

/** Skipped words a day brings, from its review slots: 10 → 3, 21 → 7, 35 → 11. */
export const skippedPerDay = (reviewSlots: number) => Math.floor(reviewSlots * SKIPPED_SHARE)

/**
 * A word skipped by a placement test and never answered since: its only FSRS step is the one made
 * when the card was created. Reading it from the card also catches the tests passed before 1.248.
 */
export function isSkipped(card: StudyCard): boolean {
  const { fsrs } = card
  return card.source === 'side-trip' && fsrs.reps <= 1 && !fsrs.missed && !!fsrs.last_review
    && new Date(fsrs.last_review).getTime() === new Date(card.createdAt).getTime()
}

/** The card to answer: a skipped word starts over as a new one; any other stays as it is. */
export const cardToAnswer = (card: StudyCard, now: Date): StudyCard => (isSkipped(card) ? newStudyCard(card.senseId, 'route', now) : card)

const LEVELS: Cefr[] = ['A1', 'A2', 'B1', 'B2']

/** The line: the highest leg first (its words are the likeliest to be unknown), drawn inside each leg. */
export function skippedLine(cards: StudyCard[], levelOf: (senseId: string) => Cefr | undefined, rng: () => number = Math.random): StudyCard[] {
  return cards
    .filter(isSkipped)
    .map((card) => ({ card, level: LEVELS.indexOf(levelOf(card.senseId) ?? 'A1'), roll: rng() }))
    .sort((a, b) => b.level - a.level || a.roll - b.roll)
    .map(({ card }) => card)
}
