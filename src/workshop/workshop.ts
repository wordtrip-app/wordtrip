import { withoutReleases } from '../game/released.ts'
import { LETTERS } from '../dictionary/lemmatize.ts'
import { isCityId } from '../language.ts'
import type { BossAttempt, ReviewEntry, Struggle, StudyCard, WorkshopSession } from '../db/db.ts'
import { knewTheWord } from '../study/errorKind.ts'

// "Oficina" 🔧: a reinforcement session for the words the learner really struggles with, using other
// memory techniques (a memory hook, producing the word from Portuguese, dictation and writing
// an own sentence). Each word is repaired once; then Zé Ferrugem tests it (rival.ts) and the
// Revisões can train it. It is suggested every month and after each city is completed.

export const WORKSHOP_SIZE = 10
/** Fewer weak words than this and there is nothing worth fixing yet. */
export const MIN_WEAK_WORDS = 3
export const DAYS_BETWEEN_WORKSHOPS = 30
const DAY = 24 * 60 * 60 * 1000

/**
 * Who goes to the Oficina. One slip (distraction, a wrong tap, a new word) is not a struggle:
 * FSRS already brings the word back sooner. A word only goes when it keeps going wrong:
 * - stubborn: missed on 3 different days in the last 30 days, or
 * - forgotten: known (right answer on an earlier day) and then missed, on 2 days in the last 60.
 * Only word mistakes count: a typo is a right answer, and a form mistake (-s, -ed…) means the word
 * was known (knewTheWord). Many misses on the same day count once. Words marked with 🚨 always go.
 */
export const STUBBORN_DAYS = 3
export const STUBBORN_WINDOW = 30
export const FORGOTTEN_DAYS = 2
export const FORGOTTEN_WINDOW = 60

type Answer = Pick<ReviewEntry, 'cardId' | 'at' | 'correct' | 'errorKind'>

/** A miss that says the word itself is hard (not a form mistake). */
export const wordMiss = (r: Pick<ReviewEntry, 'correct' | 'errorKind'>): boolean => !r.correct && !knewTheWord(r.errorKind)

const localDay = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`

export interface Struggling {
  /** Different days with a word miss in the last 30 days. */
  missDays: number
  /** Different days the word was forgotten in the last 60 days. */
  forgotDays: number
  /** Meets the rule above. */
  struggling: boolean
}

/**
 * How one card is doing, from its answers (any order). Only answers after `since` count (the last
 * repair in the Oficina), but an earlier right answer still shows that the word was known.
 */
export function struggling(answers: Answer[], now: Date, since = 0): Struggling {
  const sorted = [...answers].sort((a, b) => a.at.getTime() - b.at.getTime())
  const missDays = new Set<string>()
  const forgotDays = new Set<string>()
  let lastRight: Date | undefined
  let previous: Answer | undefined
  for (const r of sorted) {
    const t = r.at.getTime()
    if (t > since && wordMiss(r)) {
      if (t >= now.getTime() - STUBBORN_WINDOW * DAY) missDays.add(localDay(r.at))
      const knewIt = previous?.correct && lastRight && localDay(lastRight) !== localDay(r.at)
      if (knewIt && t >= now.getTime() - FORGOTTEN_WINDOW * DAY) forgotDays.add(localDay(r.at))
    }
    if (r.correct) lastRight = r.at
    previous = r
  }
  return {
    missDays: missDays.size,
    forgotDays: forgotDays.size,
    struggling: missDays.size >= STUBBORN_DAYS || forgotDays.size >= FORGOTTEN_DAYS,
  }
}

type Repair = Pick<WorkshopSession, 'at' | 'senseIds'>

/** When each word last went through the Oficina (finished its four stations). */
export function lastRepairs(workshops: Repair[]): Map<string, number> {
  const last = new Map<string, number>()
  for (const w of workshops) for (const id of w.senseIds) last.set(id, Math.max(last.get(id) ?? 0, w.at.getTime()))
  return last
}

/**
 * A word waiting in the Oficina; `returned` = it was repaired before and is struggling again (🔙);
 * `marked` = the traveler marked it with 🚨.
 */
export interface WorkshopWord { senseId: string; returned: boolean; marked: boolean }

/**
 * The Oficina's queue: the 🚨 words first (oldest mark first), then the struggling words, worst
 * first (forgotten days weigh 2, miss days 1); ties go to the card least likely to be remembered.
 * A word is repaired once: after its four stations it leaves at once and only comes back (🔙) if it
 * meets the rule again with answers given after that repair. It stays in Zé Ferrugem's bank.
 */
export function workshopQueue(
  cards: StudyCard[], reviews: Answer[], now: Date, size = WORKSHOP_SIZE, workshops: Repair[] = [], marks: Pick<Struggle, 'senseId' | 'at'>[] = [],
): WorkshopWord[] {
  const repaired = lastRepairs(workshops)
  const byCard = new Map<string, Answer[]>()
  for (const r of reviews) byCard.set(r.cardId, [...(byCard.get(r.cardId) ?? []), r])
  const markedAt = new Map(marks.map((m) => [m.senseId, m.at.getTime()]))
  return cards
    .map((card) => {
      const repairedAt = repaired.get(card.senseId)
      const s = struggling(byCard.get(card.id) ?? [], now, repairedAt ?? 0)
      const mark = markedAt.get(card.senseId)
      return { card, returned: repairedAt !== undefined, mark, s, score: s.forgotDays * 2 + s.missDays }
    })
    .filter((x) => x.mark !== undefined || x.s.struggling)
    .sort((a, b) =>
      (a.mark ?? Infinity) - (b.mark ?? Infinity) || b.score - a.score || a.card.fsrs.stability - b.card.fsrs.stability)
    .slice(0, size)
    .map((x) => ({ senseId: x.card.senseId, returned: x.returned, marked: x.mark !== undefined }))
}

/** Just the ids of the Oficina's queue (see workshopQueue). */
export const pickWeakWords = (...args: Parameters<typeof workshopQueue>): string[] =>
  workshopQueue(...args).map((w) => w.senseId)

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
  if (withoutReleases(bosses).some((b) => b.passed && b.at > last.at && isCityId(b.phaseId))) return 'city'
  if (now.getTime() - last.at.getTime() >= DAYS_BETWEEN_WORKSHOPS * DAY) return 'monthly'
  return null
}

const NOT_WORD = new RegExp(`[^${LETTERS}' -]`, 'g')

/** Does the learner's own sentence use the word (any of its forms)? */
export function usesWord(sentence: string, forms: string[]): boolean {
  const text = ` ${sentence.toLowerCase().replace(NOT_WORD, ' ')} `
  return forms.some((f) => f && text.includes(` ${f.toLowerCase()} `))
}
