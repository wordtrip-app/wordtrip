import type { ReviewEntry } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { BANDS } from '../study/scoring.ts'

// 🎯 Acertos in the Dashboard: how the answers spread over the five grades, over the whole history
// and over the last study days (days without study left out, so a long break does not empty it).
// Pure functions over the saved answers, so they are easy to test.

export type GradeId = 'again' | 'hard' | 'good' | 'easy' | 'superEasy'

export const GRADES: { id: GradeId; label: string }[] = [
  { id: 'again', label: 'Errei' },
  { id: 'hard', label: 'Difícil' },
  { id: 'good', label: 'Bom' },
  { id: 'easy', label: 'Fácil' },
  { id: 'superEasy', label: 'Super Fácil' },
]

/** How many study days the "recent" side looks at. */
export const RECENT_STUDY_DAYS = 30

const BAND_GRADE: GradeId[] = ['again', 'hard', 'good', 'easy']

/**
 * The grade an answer got. ⭐ Super Fácil is the automatic grade of a new card typed with no help
 * (saved as knownShortcut); the rest come from the final score, in the bands of the old buttons.
 * A word caught in a test is not an answer of the study and has no grade.
 */
export function gradeOf(r: ReviewEntry): GradeId | null {
  if (r.exam) return null
  if (r.autoGraded && r.knownShortcut) return 'superEasy'
  const i = BANDS.findIndex((b) => r.finalScore >= b.min && r.finalScore <= b.max)
  return BAND_GRADE[i < 0 ? 0 : i]
}

export type GradeCounts = Record<GradeId, number>

const emptyCounts = (): GradeCounts => ({ again: 0, hard: 0, good: 0, easy: 0, superEasy: 0 })

export interface GradeReport {
  history: GradeCounts
  recent: GradeCounts
  /** First and last day of the recent side (`YYYY-MM-DD`), when there is one. */
  from?: string
  to?: string
  /** The recent side: answers, right ones and ones that opened the translation. */
  answers: number
  correct: number
  withTranslation: number
}

/** Every graded answer of the history, and the ones of the last `studyDays` days with answers. */
export function gradeReport(reviews: ReviewEntry[], studyDays = RECENT_STUDY_DAYS): GradeReport {
  const graded = reviews.flatMap((r) => {
    const grade = gradeOf(r)
    return grade ? [{ r, grade, date: localDate(r.at) }] : []
  })
  const dates = [...new Set(graded.map((g) => g.date))].sort()
  const recentDates = new Set(dates.slice(-studyDays))
  const report: GradeReport = { history: emptyCounts(), recent: emptyCounts(), from: [...recentDates][0], to: dates[dates.length - 1], answers: 0, correct: 0, withTranslation: 0 }
  for (const { r, grade, date } of graded) {
    report.history[grade]++
    if (!recentDates.has(date)) continue
    report.recent[grade]++
    report.answers++
    if (r.correct) report.correct++
    if (r.usedTranslation) report.withTranslation++
  }
  return report
}

export const countTotal = (counts: GradeCounts) => GRADES.reduce((sum, g) => sum + counts[g.id], 0)
