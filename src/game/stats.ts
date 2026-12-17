import type { Sense, Topic } from '../content/types.ts'
import { type ReviewEntry, type StudyCard, type StudyDay, isStudyDay } from '../db/db.ts'
import { addLight, type Light } from '../study/scheduler.ts'
import { addFirm, type FirmCounts } from '../study/lights.ts'
import { localDate } from '../study/session.ts'
import { wordMiss } from '../workshop/workshop.ts'
import { restartDate } from './constancy.ts'

// Numbers for the Painel (stats screen). Pure functions over the local data, so they are easy to test.

const DAY = 86_400_000

export function lightCounts(cards: StudyCard[]): Record<Light, number> {
  const counts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  for (const c of cards) addLight(counts, c.fsrs)
  return counts
}

/** Yellow and green words that are firm (see toneOf); the other ones of each color are fragile. */
export function firmCounts(cards: StudyCard[]): FirmCounts {
  const counts: FirmCounts = { learning: 0, learned: 0 }
  for (const c of cards) addFirm(counts, c.fsrs)
  return counts
}

/** Right and wrong answers of one sense (every answer counts, reviews and training alike). */
export function answerTally(reviews: ReviewEntry[], senseId: string): { right: number; wrong: number } {
  let right = 0
  let wrong = 0
  for (const r of reviews) {
    if (r.senseId !== senseId) continue
    if (r.correct) right++
    else wrong++
  }
  return { right, wrong }
}

/** "4 erros · 2 acertos", leaving out a count of zero ("3 acertos"); empty when there are none. */
export function tallyText({ right, wrong }: { right: number; wrong: number }): string {
  const parts: string[] = []
  if (wrong) parts.push(`${wrong} ${wrong === 1 ? 'erro' : 'erros'}`)
  if (right) parts.push(`${right} ${right === 1 ? 'acerto' : 'acertos'}`)
  return parts.join(' · ')
}

/**
 * Days in a row with study, counting back from today (or from yesterday, if today has none yet).
 * Days covered by a spare tire ("estepe") keep the streak going but do not add to it.
 */
export function streak(days: StudyDay[], now: Date, covered: Set<string> = new Set()): number {
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  let day = new Date(now)
  if (!studied.has(localDate(day))) day = new Date(+day - DAY)
  let count = 0
  for (;;) {
    const date = localDate(day)
    if (studied.has(date)) count++
    else if (!covered.has(date)) break
    day = new Date(+day - DAY)
  }
  return count
}

export interface DayBar {
  date: string
  /** Short label, e.g. "sáb". */
  label: string
  value: number
  /** Part of `value` drawn in a lighter tone: reviews moving from today to tomorrow. */
  carried?: number
}

const WEEKDAY = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']

/** Minutes studied on each of the last `count` days, oldest first. */
export function minutesPerDay(days: StudyDay[], now: Date, count = 7): DayBar[] {
  const byDate = new Map(days.map((d) => [d.date, d]))
  return Array.from({ length: count }, (_, i) => {
    const day = new Date(+now - (count - 1 - i) * DAY)
    const date = localDate(day)
    return { date, label: WEEKDAY[day.getDay()], value: Math.round((byDate.get(date)?.activeSeconds ?? 0) / 60) }
  })
}

/**
 * Minutes a day on average: over the last `count` days, and over the whole history (every day from
 * the first study day until today, days without study included, so both compare fairly). After a
 * break of RESTART_GAP_DAYS or more, the history counts from the comeback (see restartDate).
 */
export function studyAverages(days: StudyDay[], now: Date, count = 7, covered: Set<string> = new Set()): { week: number; history: number } {
  const minutes = (list: StudyDay[]) => list.reduce((sum, d) => sum + d.activeSeconds, 0) / 60
  const week = minutesPerDay(days, now, count).reduce((sum, b) => sum + b.value, 0) / count
  const today = localDate(now)
  const start = restartDate(days, covered, now)
  if (!start) return { week: Math.round(week), history: 0 }
  const counted = days.filter((d) => d.activeSeconds > 0 && d.date >= start && d.date <= today)
  const span = Math.round((Date.parse(today) - Date.parse(start)) / DAY) + 1
  return { week: Math.round(week), history: Math.round(minutes(counted) / span) }
}

/**
 * Reviews due on each of the next `count` days (today includes the overdue ones). With the reviews
 * today's plan brings (`plannedToday`), the ones that don't fit move on: they are the light part
 * of today's bar and are added, also light, to tomorrow's.
 */
/** The forecast column a card falls in: 0 (today) when it is overdue or due today. */
function forecastIndex(card: StudyCard, now: Date, index: Map<string, number>): number | undefined {
  return card.fsrs.due <= now ? 0 : index.get(localDate(card.fsrs.due))
}

export interface OriginCount {
  /** Where the words come from, with its emoji ("📍 Salvador", "🧃 Básicos"). */
  title: string
  count: number
}

/**
 * The reviews of one forecast day (`date`, today with the overdue ones), summed by where the words
 * come from, biggest first (ties in alphabetical order). No word is named: the review stays a surprise.
 */
export function forecastOrigins(cards: StudyCard[], now: Date, date: string, originOf: (card: StudyCard) => string): OriginCount[] {
  const today = localDate(now)
  const counts = new Map<string, number>()
  for (const c of cards) {
    const day = c.fsrs.due <= now ? today : localDate(c.fsrs.due)
    if (day !== date) continue
    const title = originOf(c)
    counts.set(title, (counts.get(title) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([title, count]) => ({ title, count }))
    .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title, 'pt'))
}

export function forecast(cards: StudyCard[], now: Date, plannedToday?: number, count = 7): DayBar[] {
  const bars: DayBar[] = Array.from({ length: count }, (_, i) => {
    const day = new Date(+now + i * DAY)
    return { date: localDate(day), label: i === 0 ? 'hoje' : WEEKDAY[day.getDay()], value: 0 }
  })
  const index = new Map(bars.map((b, i) => [b.date, i]))
  for (const c of cards) {
    const due = forecastIndex(c, now, index)
    if (due !== undefined) bars[due].value++
  }
  const left = plannedToday === undefined ? 0 : Math.max(0, bars[0].value - plannedToday)
  if (left > 0) {
    bars[0].carried = left
    if (bars[1]) bars[1] = { ...bars[1], value: bars[1].value + left, carried: left }
  }
  return bars
}

export interface Accuracy {
  answers: number
  correct: number
  withTranslation: number
}

/** Answers in the last `days` days. */
export function accuracy(reviews: ReviewEntry[], now: Date, days = 30): Accuracy {
  const since = +now - days * DAY
  const recent = reviews.filter((r) => +r.at >= since)
  return {
    answers: recent.length,
    correct: recent.filter((r) => r.correct).length,
    withTranslation: recent.filter((r) => r.usedTranslation).length,
  }
}

export interface HardWord {
  sense: Sense
  card: StudyCard
  mistakes: number
}

/** How many words "Palavras mais difíceis" lists. */
export const HARDEST_LIMIT = 30

/**
 * The words the learner gets wrong most often: forgotten (lapses) plus wrong answers. Form mistakes
 * (-s, -ed… on the right word) are left out: the word was known, the rule was missed.
 */
export function hardestWords(cards: StudyCard[], reviews: ReviewEntry[], senses: Map<string, Sense>, limit = HARDEST_LIMIT): HardWord[] {
  const wrong = new Map<string, number>()
  for (const r of reviews) if (wordMiss(r)) wrong.set(r.cardId, (wrong.get(r.cardId) ?? 0) + 1)
  return cards
    .map((card) => ({ card, sense: senses.get(card.senseId), mistakes: (wrong.get(card.id) ?? 0) + card.fsrs.lapses }))
    .filter((w): w is HardWord => !!w.sense && w.mistakes > 0)
    .sort((a, b) => b.mistakes - a.mistakes || a.card.fsrs.stability - b.card.fsrs.stability)
    .slice(0, limit)
}

/** How groupByTopic orders the themes; with neither option, alphabetical order of their names. */
export interface TopicOrder<T> {
  /** Themes with the most items first. */
  biggestFirst?: boolean
  /** Themes with urgent items come before all others, the most urgent items first. */
  urgent?: (item: T) => boolean
  /** Next, themes whose items weigh the most in total (e.g. the most mistakes), before size. */
  weight?: (item: T) => number
}

/**
 * Items grouped by the first theme of their word; inside a group the order is kept. Themes are
 * sorted by `order` (urgent items, then total weight, then size), then by name; the words without
 * a theme ("Outras") lose every tie.
 */
export function groupByTopic<T>(items: T[], senseOf: (item: T) => Sense, names: Record<Topic, string>, order: TopicOrder<T> = {}): { key: string; name: string; items: T[] }[] {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const key = senseOf(item).topics?.[0] ?? 'other'
    groups.set(key, [...(groups.get(key) ?? []), item])
  }
  const nameOf = (key: string) => (key === 'other' ? 'Outras' : names[key as Topic])
  const urgentCount = (list: T[]) => (order.urgent ? list.filter(order.urgent).length : 0)
  const { weight } = order
  const weightOf = (list: T[]) => (weight ? list.reduce((sum, item) => sum + weight(item), 0) : 0)
  return [...groups.entries()]
    .map(([key, list]) => ({ key, name: nameOf(key), items: list, urgent: urgentCount(list), weight: weightOf(list) }))
    .sort((a, b) =>
      b.urgent - a.urgent ||
      b.weight - a.weight ||
      (order.biggestFirst ? b.items.length - a.items.length : 0) ||
      Number(a.key === 'other') - Number(b.key === 'other') ||
      a.name.localeCompare(b.name, 'pt'))
    .map(({ key, name, items }) => ({ key, name, items }))
}

export interface TopicStats {
  topic: Topic
  total: number
  counts: Record<Light, number>
  answers: number
  correct: number
  /** Firm yellow and green words of the topic (the fragile/firm tones of its bar). */
  firm: FirmCounts
}

/** Cards and answers per topic, the topics with the most cards first. */
export function topicStats(cards: StudyCard[], reviews: ReviewEntry[], senses: Map<string, Sense>): TopicStats[] {
  const stats = new Map<Topic, TopicStats>()
  const get = (topic: Topic) => {
    let s = stats.get(topic)
    if (!s) stats.set(topic, (s = { topic, total: 0, counts: { discovering: 0, learning: 0, learned: 0 }, answers: 0, correct: 0, firm: { learning: 0, learned: 0 } }))
    return s
  }
  for (const card of cards) {
    for (const topic of senses.get(card.senseId)?.topics ?? []) {
      const s = get(topic)
      s.total++
      addLight(s.counts, card.fsrs)
      addFirm(s.firm, card.fsrs)
    }
  }
  for (const r of reviews) {
    for (const topic of senses.get(r.senseId)?.topics ?? []) {
      const s = get(topic)
      s.answers++
      if (r.correct) s.correct++
    }
  }
  return [...stats.values()].filter((s) => s.total > 0).sort((a, b) => b.total - a.total)
}

/** Km and minutes over the last 7 days (today included). */
export function lastWeek(days: StudyDay[], now: Date): { km: number; minutes: number; answers: number } {
  const dates = new Set(Array.from({ length: 7 }, (_, i) => localDate(new Date(+now - i * DAY))))
  const week = days.filter((d) => dates.has(d.date))
  return {
    km: week.reduce((sum, d) => sum + d.xp, 0),
    minutes: Math.round(week.reduce((sum, d) => sum + d.activeSeconds, 0) / 60),
    answers: week.reduce((sum, d) => sum + d.cardsReviewed, 0),
  }
}

export type CalendarStatus = 'done' | 'spare' | 'camp' | 'missed' | 'today' | 'future' | 'before'

export interface CalendarDay {
  date: string
  day: number
  status: CalendarStatus
}

function dayStatuses(days: StudyDay[], covered: Set<string>, now: Date, camp: Set<string> = new Set()) {
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  const first = [...studied].sort()[0]
  const today = localDate(now)
  return (date: string): CalendarStatus => {
    if (studied.has(date)) return 'done'
    if (camp.has(date)) return 'camp'
    if (covered.has(date)) return 'spare'
    if (date === today) return 'today'
    if (date > today) return 'future'
    if (!first || date < first) return 'before'
    return 'missed'
  }
}

/**
 * A month for the streak calendar (0 = this month, -1 = last month…), in weeks starting on
 * Sunday (null = padding). Days before the first study day are 'before', so a new traveler sees
 * no red flags.
 */
export function monthCalendar(days: StudyDay[], covered: Set<string>, now: Date, offset = 0, camp?: Set<string>): (CalendarDay | null)[][] {
  const statusOf = dayStatuses(days, covered, now, camp)
  const year = now.getFullYear()
  const month = now.getMonth() + offset
  const length = new Date(year, month + 1, 0).getDate()
  const cells: (CalendarDay | null)[] = Array.from({ length: new Date(year, month, 1).getDay() }, () => null)
  for (let day = 1; day <= length; day++) {
    const date = localDate(new Date(year, month, day))
    cells.push({ date, day, status: statusOf(date) })
  }
  while (cells.length % 7) cells.push(null)
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
}

/** This week, Sunday to Saturday (it may cross into another month). */
export function weekCalendar(days: StudyDay[], covered: Set<string>, now: Date, camp?: Set<string>): CalendarDay[] {
  const statusOf = dayStatuses(days, covered, now, camp)
  const sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay())
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + i)
    const date = localDate(d)
    return { date, day: d.getDate(), status: statusOf(date) }
  })
}
