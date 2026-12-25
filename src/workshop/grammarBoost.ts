import type { BossAttempt, ReviewEntry, SchoolLesson } from '../db/db.ts'
import { getSense } from '../content/index.ts'
import { isFormError, topicOfMistake, type ErrorKind } from '../study/errorKind.ts'

// "Reforço sob medida": when the same form mistake keeps coming back (3rd person without -s, -ed…),
// the Oficina suggests a Gramática round on that rule. The rounds are built from the verbs of the
// route, so there are always new sentences. A training round of that topic with 80% or more clears
// the counter (schoolLessons `boost:<topic>`): only mistakes made after it count again.

export const BOOST_MISTAKES = 5
export const BOOST_DAYS = 2
export const BOOST_WINDOW = 30
/** A training round of the topic with this share right clears the suggestion. */
export const BOOST_CLEAR = 0.8
const DAY = 24 * 60 * 60 * 1000

export const boostLessonId = (topic: string) => `boost:${topic}`

export interface GrammarBoost {
  kind: ErrorKind
  /** The Gramática topic that trains it. */
  topic: string
  count: number
}

type Mistake = { at: Date; kind: ErrorKind; topic?: string }

const topicFor = (kind: ErrorKind, senseId?: string, expected?: string) => topicOfMistake(kind, senseId ? getSense(senseId)?.lemma : undefined, expected)

/**
 * Every form mistake with its date: lesson answers (reviews with an errorKind, outside tests) and
 * test mistakes (saved with the try, since v1.27). Test reviews are skipped so nothing counts twice.
 */
export function formMistakes(reviews: (Pick<ReviewEntry, 'at' | 'errorKind' | 'exam' | 'correct'> & Partial<Pick<ReviewEntry, 'senseId' | 'expected'>>)[], attempts: Pick<BossAttempt, 'at' | 'mistakes'>[]): Mistake[] {
  const fromLessons = reviews.filter((r) => !r.exam && !r.correct && isFormError(r.errorKind)).map((r) => ({ at: r.at, kind: r.errorKind!, topic: topicFor(r.errorKind!, r.senseId, r.expected) }))
  const fromTests = attempts.flatMap((a) => (a.mistakes ?? []).filter((m) => isFormError(m.kind)).map((m) => ({ at: a.at, kind: m.kind, topic: topicFor(m.kind, m.senseId, m.expected) })))
  return [...fromLessons, ...fromTests]
}

/**
 * The rules worth a Gramática round now: 5 or more mistakes of the same kind and topic in the last 30 days,
 * on 2 or more different days, made after the last cleared round of its topic. Most mistakes first.
 */
export function grammarBoosts(mistakes: Mistake[], lessons: Pick<SchoolLesson, 'id' | 'passedAt'>[], now: Date): GrammarBoost[] {
  const cleared = new Map(lessons.filter((l) => l.id.startsWith('boost:') && l.passedAt).map((l) => [l.id, l.passedAt!.getTime()]))
  const since = now.getTime() - BOOST_WINDOW * DAY
  const groups = new Map<string, { kind: ErrorKind; topic: string; list: Mistake[] }>()
  for (const m of mistakes) {
    const { kind, topic } = m
    // A Spanish accent mistake has no Gramática topic.
    if (!topic) continue
    if (m.at.getTime() < since || m.at.getTime() <= (cleared.get(boostLessonId(topic)) ?? 0)) continue
    const key = `${kind} ${topic}`
    groups.set(key, { kind, topic, list: [...(groups.get(key)?.list ?? []), m] })
  }
  return [...groups.values()]
    .filter(({ list }) => list.length >= BOOST_MISTAKES && new Set(list.map((m) => m.at.toDateString())).size >= BOOST_DAYS)
    .map(({ kind, topic, list }) => ({ kind, topic, count: list.length }))
    .sort((a, b) => b.count - a.count)
}
