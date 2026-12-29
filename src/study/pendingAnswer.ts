import { useEffect } from 'react'
import { DB_NAME, type ReviewEntry, type StudyCard } from '../db/db.ts'
import { saveAnswer, type QueueItem } from './session.ts'

// An answered card is saved on "Continuar". Leaving the screen before that must not throw the grade
// away (it would be a second chance after seeing the answer), so the answer waits here and is saved
// when the card leaves the screen or, if the phone closed the app, the next time it opens.

export interface PendingAnswer {
  card: StudyCard
  review: Omit<ReviewEntry, 'id'>
  isNew: boolean
  skipped?: QueueItem['skipped']
}

/** One per database, so another language or the test profile never receives this answer. */
const KEY = `${DB_NAME}:pending-answer`

/** Kept in memory too: localStorage can be blocked or full. */
let kept: PendingAnswer | null = null

const ISO_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/

function stored(): PendingAnswer | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null', (_, value: unknown) =>
      typeof value === 'string' && ISO_DATE.test(value) ? new Date(value) : value) as PendingAnswer | null
  } catch {
    return null
  }
}

export function keepPendingAnswer(answer: PendingAnswer): void {
  kept = answer
  try { localStorage.setItem(KEY, JSON.stringify(answer)) } catch { /* private mode */ }
}

/** Forgets the waiting answer, unless another one took its place meanwhile. */
function forget(answer: PendingAnswer): void {
  const same = (other: PendingAnswer | null) => other?.card.id === answer.card.id && other.review.at.getTime() === answer.review.at.getTime()
  if (same(kept)) kept = null
  try { if (same(stored())) localStorage.removeItem(KEY) } catch { /* private mode */ }
}

/** Saves an answer and stops waiting for it; returns the km gained (0 when it was already saved). */
export async function commitAnswer(answer: PendingAnswer): Promise<number> {
  const km = await saveAnswer(answer.card, answer.review, answer.isNew, answer.skipped)
  forget(answer)
  return km
}

/** Saves the answer left behind, if there is one. */
export async function savePendingAnswer(): Promise<void> {
  const answer = kept ?? stored()
  if (answer) await commitAnswer(answer)
}

/** Keeps the answer on screen waiting (null while there is none) and saves it if the card is left. */
export function usePendingAnswer(answer: PendingAnswer | null): void {
  // On every render: the grade can still change on the slider.
  useEffect(() => { if (answer) keepPendingAnswer(answer) })
  useEffect(() => () => void savePendingAnswer(), [])
}
