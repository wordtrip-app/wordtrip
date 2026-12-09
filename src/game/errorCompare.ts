import type { BossAttempt, ReviewEntry } from '../db/db.ts'
import { ERROR_KINDS, type ErrorKind } from '../study/errorKind.ts'

// "Padrões de erros" on the Dashboard: the grammar mistakes (3rd person, plural, -ed…) and the
// spelling slips of the tests side by side with the ones of everyday study, so the learner sees
// whether a weak spot shows up in both or only in one, and can train it before the next test.
// Each side is shown as shares of its own mistakes, so 18 test mistakes compare with 46 everyday
// ones. "Palavra trocada" (the word was not known) and the dialogue choices stay out: forgotten
// words already have "Palavras mais difíceis" and the Oficina.

export type MissSource = 'exam' | 'daily'

export interface GrammarMiss {
  at: Date
  kind: ErrorKind
  source: MissSource
  /** The answer that was asked. */
  expected: string
  /** What was typed, when it was saved (tests since v1.27, everyday answers since v1.66). */
  typed?: string
  /** The test it happened in (BossAttempt.phaseId); none for everyday answers. */
  testId?: string
}

export interface KindComparison {
  kind: ErrorKind
  exam: number
  daily: number
  /** Whole percent of the test mistakes in the period. */
  examShare: number
  /** Whole percent of the everyday mistakes in the period. */
  dailyShare: number
  /** The latest mistakes of this kind that have the word saved, newest first. */
  recent: GrammarMiss[]
}

export interface ErrorComparison {
  examTotal: number
  dailyTotal: number
  /** Most mistakes (both sides together) first. */
  kinds: KindComparison[]
}

/** Shown when a kind is opened. */
export const RECENT_MISSES = 4
/** The short period of the switch ("Últimos 30 dias"). */
export const COMPARE_DAYS = 30
const DAY = 24 * 60 * 60 * 1000

/** Grammar mistakes and spelling slips; another word or a dialogue choice is not a pattern. */
export const isPatternKind = (kind: ErrorKind | undefined): kind is ErrorKind => !!kind && (!!ERROR_KINDS[kind].topic || kind === 'spelling')

/**
 * Every pattern mistake with its date and source: everyday answers (reviews with an errorKind,
 * outside tests) and test mistakes (saved with the try). Test reviews are skipped so nothing
 * counts twice; tries skipped by a placement test have no mistakes.
 */
export function grammarMisses(
  reviews: Pick<ReviewEntry, 'at' | 'errorKind' | 'exam' | 'correct' | 'typed' | 'expected'>[],
  attempts: Pick<BossAttempt, 'at' | 'phaseId' | 'mistakes'>[],
): GrammarMiss[] {
  const daily = reviews
    .filter((r) => !r.exam && !r.correct && isPatternKind(r.errorKind))
    .map((r): GrammarMiss => ({ at: r.at, kind: r.errorKind!, source: 'daily', expected: r.expected ?? '', ...(r.typed ? { typed: r.typed } : {}) }))
  const exam = attempts.flatMap((a) => (a.mistakes ?? [])
    .filter((m) => isPatternKind(m.kind))
    .map((m): GrammarMiss => ({ at: a.at, kind: m.kind, source: 'exam', expected: m.expected, typed: m.typed, testId: a.phaseId })))
  return [...daily, ...exam]
}

const share = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

/** The mistakes since `since` (all of them without it), compared kind by kind. */
export function compareErrors(misses: GrammarMiss[], since?: Date): ErrorComparison {
  const inPeriod = since ? misses.filter((m) => m.at.getTime() >= since.getTime()) : misses
  const examTotal = inPeriod.filter((m) => m.source === 'exam').length
  const dailyTotal = inPeriod.length - examTotal
  const groups = new Map<ErrorKind, GrammarMiss[]>()
  for (const m of inPeriod) groups.set(m.kind, [...(groups.get(m.kind) ?? []), m])
  const kinds = [...groups.entries()].map(([kind, list]) => {
    const exam = list.filter((m) => m.source === 'exam').length
    const daily = list.length - exam
    // Everyday answers saved before v1.66 have no word to show.
    const recent = list.filter((m) => m.expected).sort((a, b) => b.at.getTime() - a.at.getTime()).slice(0, RECENT_MISSES)
    return { kind, exam, daily, examShare: share(exam, examTotal), dailyShare: share(daily, dailyTotal), recent }
  })
  kinds.sort((a, b) => b.exam + b.daily - (a.exam + a.daily))
  return { examTotal, dailyTotal, kinds }
}

/** Start of the short period: `COMPARE_DAYS` days before `now`. */
export const compareSince = (now: Date) => new Date(now.getTime() - COMPARE_DAYS * DAY)
