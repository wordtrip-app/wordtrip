import type { BossAttempt, ReviewEntry, StudyCard, WorkshopSession } from '../db/db.ts'

// "Oficina" 🔧: a reinforcement session for the words the learner forgets the most, using other
// memory techniques (a memory hook, producing the word from Portuguese, dictation and writing
// an own sentence). Each word is repaired once; then Zé Ferrugem tests it (rival.ts) and the
// Revisões can train it. It is suggested every month and after each city is completed.

export const WORKSHOP_SIZE = 10
/** Fewer weak words than this and there is nothing worth fixing yet. */
export const MIN_WEAK_WORDS = 3
export const DAYS_BETWEEN_WORKSHOPS = 30
const RECENT_DAYS = 60
const DAY = 24 * 60 * 60 * 1000

/**
 * How badly a word is going: each lapse (forgot after learning) weighs 3, each wrong answer in
 * the last 60 days weighs 1. Words never answered wrong score 0 and are left out.
 */
export function weakness(card: StudyCard, reviews: ReviewEntry[], now: Date): number {
  const since = now.getTime() - RECENT_DAYS * DAY
  const wrong = reviews.filter((r) => r.cardId === card.id && !r.correct && r.at.getTime() >= since).length
  return card.fsrs.lapses * 3 + wrong
}

type Repair = Pick<WorkshopSession, 'at' | 'senseIds'>

/** When each word last went through the Oficina (finished its four stations). */
export function lastRepairs(workshops: Repair[]): Map<string, number> {
  const last = new Map<string, number>()
  for (const w of workshops) for (const id of w.senseIds) last.set(id, Math.max(last.get(id) ?? 0, w.at.getTime()))
  return last
}

/** A word waiting in the Oficina; `returned` = it was repaired before and missed again (🔙). */
export interface WorkshopWord { senseId: string; returned: boolean }

/**
 * The Oficina's queue, worst first; ties go to the card least likely to be remembered (lowest
 * stability). A word is repaired once: after its four stations it leaves at once and only comes
 * back (🔙) if it is answered wrong again after that repair. It stays in Zé Ferrugem's bank.
 */
export function workshopQueue(cards: StudyCard[], reviews: ReviewEntry[], now: Date, size = WORKSHOP_SIZE, workshops: Repair[] = []): WorkshopWord[] {
  const repaired = lastRepairs(workshops)
  const missedSince = new Map<string, number>()
  for (const r of reviews) if (!r.correct) missedSince.set(r.cardId, Math.max(missedSince.get(r.cardId) ?? 0, r.at.getTime()))
  return cards
    .map((card) => {
      const repairedAt = repaired.get(card.senseId)
      const returned = repairedAt !== undefined
      const waiting = !returned || (missedSince.get(card.id) ?? 0) > repairedAt
      return { card, returned, score: waiting ? weakness(card, reviews, now) : 0 }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.card.fsrs.stability - b.card.fsrs.stability)
    .slice(0, size)
    .map((x) => ({ senseId: x.card.senseId, returned: x.returned }))
}

/** Just the ids of the Oficina's queue (see workshopQueue). */
export const pickWeakWords = (cards: StudyCard[], reviews: ReviewEntry[], now: Date, size = WORKSHOP_SIZE, workshops: Repair[] = []): string[] =>
  workshopQueue(cards, reviews, now, size, workshops).map((w) => w.senseId)

export type WorkshopReason = 'first' | 'monthly' | 'city'

/**
 * Whether the Home screen should invite the learner to the Oficina, and why: there must be
 * enough weak words, and either it was never done, a month has passed, or a city was completed
 * (a boss beaten) since the last one.
 */
export function workshopReason(
  weakCount: number,
  last: WorkshopSession | undefined,
  bosses: BossAttempt[],
  now: Date,
): WorkshopReason | null {
  if (weakCount < MIN_WEAK_WORDS) return null
  if (!last) return 'first'
  // Only city bosses count (not the driving test or the placement test).
  if (bosses.some((b) => b.passed && b.at > last.at && b.phaseId.startsWith('en:'))) return 'city'
  if (now.getTime() - last.at.getTime() >= DAYS_BETWEEN_WORKSHOPS * DAY) return 'monthly'
  return null
}

/** Does the learner's own sentence use the word (any of its forms)? */
export function usesWord(sentence: string, forms: string[]): boolean {
  const text = ` ${sentence.toLowerCase().replace(/[^a-z' -]/g, ' ')} `
  return forms.some((f) => f && text.includes(` ${f.toLowerCase()} `))
}
