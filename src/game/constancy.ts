import { isStudyDay, type StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'

// 🔥 Constância in the Dashboard: the calendar of the last weeks, the longest streak and the
// "recomeço" after a long break. Pure functions over the study days, so they are easy to test.

/** Days in a row without study (and not covered by a spare or the hotel) that start the count again. */
export const RESTART_GAP_DAYS = 14

/** Weeks in the calendar. */
export const CALENDAR_WEEKS = 12

export const plusDays = (date: string, n: number) => {
  const [y, m, d] = date.split('-').map(Number)
  return localDate(new Date(y, m - 1, d + n))
}

const studiedDates = (days: StudyDay[]) => [...new Set(days.filter(isStudyDay).map((d) => d.date))].sort()

/**
 * The day the averages count from: the first study day, or the first one after the last break of
 * RESTART_GAP_DAYS or more uncovered days. A comeback starts the count again; nothing is erased.
 */
export function restartDate(days: StudyDay[], covered: Set<string>, now: Date): string | undefined {
  const studied = studiedDates(days).filter((d) => d <= localDate(now))
  let start = studied[0]
  for (let i = 1; i < studied.length; i++) {
    let gap = 0
    for (let d = plusDays(studied[i - 1], 1); d < studied[i]; d = plusDays(d, 1)) if (!covered.has(d)) gap++
    if (gap >= RESTART_GAP_DAYS) start = studied[i]
  }
  return start
}

/** The longest run of study days of the whole history (spares and hotel keep it going without adding). */
export function longestStreak(days: StudyDay[], covered: Set<string>): number {
  const studied = studiedDates(days)
  if (studied.length === 0) return 0
  const set = new Set(studied)
  let best = 0
  let run = 0
  for (let d = studied[0]; d <= studied[studied.length - 1]; d = plusDays(d, 1)) {
    if (set.has(d)) best = Math.max(best, ++run)
    else if (!covered.has(d)) run = 0
  }
  return best
}

export type CalendarKind = 'studied' | 'spare' | 'hotel' | 'missed' | 'empty'

export interface CalendarDay {
  date: string
  kind: CalendarKind
  today: boolean
  /** km driven that day. */
  km: number
  /** Shade of a study day by its km against the best day of the calendar: 1 (up to a quarter) to 4 (more than three quarters). */
  shade: 0 | 1 | 2 | 3 | 4
}

/**
 * The last CALENDAR_WEEKS weeks, Monday to Sunday, one column a week; study days are shaded by the km
 * driven, darker for more (like a contributions chart), against the calendar's best day. Days before the first study
 * and after today are empty; today counts as missed only once it is over, so it shows empty until studied.
 */
export function studyCalendar(days: StudyDay[], spares: Set<string>, hotel: Set<string>, now: Date, weeks = CALENDAR_WEEKS): CalendarDay[] {
  const today = localDate(now)
  const studied = new Set(studiedDates(days))
  const first = studiedDates(days)[0]
  const kmOf = new Map(days.map((d) => [d.date, d.xp]))
  const monday = plusDays(today, -((now.getDay() + 6) % 7) - (weeks - 1) * 7)
  const cells = Array.from({ length: weeks * 7 }, (_, i) => {
    const date = plusDays(monday, i)
    const kind: CalendarKind = studied.has(date) ? 'studied'
      : !first || date < first || date >= today ? 'empty'
      : hotel.has(date) ? 'hotel' : spares.has(date) ? 'spare' : 'missed'
    return { date, kind, today: date === today, km: kmOf.get(date) ?? 0 }
  })
  const best = Math.max(1, ...cells.filter((c) => c.kind === 'studied').map((c) => c.km))
  return cells.map((c) => ({ ...c, shade: c.kind !== 'studied' ? 0 : (Math.min(4, Math.max(1, Math.ceil((c.km / best) * 4))) as CalendarDay['shade']) }))
}

/**
 * Study days in the calendar's weeks, out of the days that could have had study: from the latest of
 * the calendar's first day, the first study day and the last comeback, until today (today only if studied).
 */
export function calendarShare(days: StudyDay[], covered: Set<string>, now: Date, weeks = CALENDAR_WEEKS): { studied: number; total: number } {
  const today = localDate(now)
  const restart = restartDate(days, covered, now)
  if (!restart) return { studied: 0, total: 0 }
  const windowStart = plusDays(today, -((now.getDay() + 6) % 7) - (weeks - 1) * 7)
  const start = restart > windowStart ? restart : windowStart
  const studied = new Set(studiedDates(days))
  let count = 0
  let total = 0
  for (let d = start; d <= today; d = plusDays(d, 1)) {
    if (d === today && !studied.has(d)) continue
    total++
    if (studied.has(d)) count++
  }
  return { studied: count, total }
}
