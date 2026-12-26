import type { Sense, Topic } from '../content/types.ts'
import { type ReviewEntry, type StudyCard, type StudyDay, isStudyDay } from '../db/db.ts'
import { addLight, lightOf, type Light } from '../study/scheduler.ts'
import { addFirm, type FirmCounts } from '../study/lights.ts'
import { localDate } from '../study/session.ts'
import { wordMiss } from '../workshop/workshop.ts'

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
 * Minutes per study day on average: over the study days of the last `count` days, and over every
 * study day of the history. Days without study stay out of both, so a long break does not pull them down.
 */
export function studyAverages(days: StudyDay[], now: Date, count = 7): { week: number; history: number } {
  const today = localDate(now)
  const weekStart = localDate(new Date(+now - (count - 1) * DAY))
  const studied = days.filter((d) => d.activeSeconds > 0 && d.date <= today)
  const average = (list: StudyDay[]) => (list.length ? Math.round(list.reduce((sum, d) => sum + d.activeSeconds, 0) / 60 / list.length) : 0)
  return { week: average(studied.filter((d) => d.date >= weekStart)), history: average(studied) }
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

/**
 * The tone (1 to 4) of a day in the forecast's heat map, 0 without reviews. Each tone holds about a
 * quarter of the days with reviews: the first days are so full that a scale up to the biggest one
 * would leave the rest of the calendar in a single tone.
 */
export function heatShades(values: number[]): number[] {
  const filled = values.filter((n) => n > 0)
  return values.map((n) => (n === 0 ? 0 : Math.ceil((filled.filter((v) => v <= n).length / filled.length) * 4)))
}

/** The cards that only come back after `date`, the last day of the forecast shown. */
export const dueAfter = (cards: StudyCard[], date: string): number => cards.filter((c) => localDate(c.fsrs.due) > date).length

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
 * The words the learner gets wrong most often. Every miss, forgotten words and exams included, is
 * one wrong answer in the history (FSRS lapses would count it twice). Form mistakes (-s, -ed… on
 * the right word) and synonyms of the card are left out: the word was known.
 */
export function hardestWords(cards: StudyCard[], reviews: ReviewEntry[], senses: Map<string, Sense>, limit = HARDEST_LIMIT): HardWord[] {
  const wrong = new Map<string, number>()
  for (const r of reviews) if (wordMiss(r)) wrong.set(r.cardId, (wrong.get(r.cardId) ?? 0) + 1)
  return cards
    .map((card) => ({ card, sense: senses.get(card.senseId), mistakes: wrong.get(card.id) ?? 0 }))
    .filter((w): w is HardWord => !!w.sense && w.mistakes > 0)
    .sort((a, b) => b.mistakes - a.mistakes || a.card.fsrs.stability - b.card.fsrs.stability)
    .slice(0, limit)
}

/** Which hard word needs attention first: the red ones, then the ones with the most mistakes. */
export function worstFirst(a: HardWord, b: HardWord): number {
  const red = (w: HardWord) => Number(lightOf(w.card.fsrs) === 'discovering')
  return red(b) - red(a) || b.mistakes - a.mistakes
}

/** Compares two sorted lists by their first items, then the second ones…; if all tie, the longer list comes first. */
function compareLists<T>(a: T[], b: T[], compare: (a: T, b: T) => number): number {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const order = compare(a[i], b[i])
    if (order) return order
  }
  return b.length - a.length
}

/**
 * Items grouped by the first theme of their word. Without `compare`, the items keep their order
 * and the themes are alphabetical. With it, the items of each theme are sorted and each theme
 * takes the place of its first item (ties: the second item…, then the bigger theme, then the
 * name), so the size of a theme never pushes it up or down. "Outras" (no theme) loses every tie.
 */
export function groupByTopic<T>(items: T[], senseOf: (item: T) => Sense, names: Record<Topic, string>, compare?: (a: T, b: T) => number): { key: string; name: string; items: T[] }[] {
  const groups = new Map<string, T[]>()
  for (const item of compare ? [...items].sort(compare) : items) {
    const key = senseOf(item).topics?.[0] ?? 'other'
    groups.set(key, [...(groups.get(key) ?? []), item])
  }
  return [...groups.entries()]
    .map(([key, list]) => ({ key, name: key === 'other' ? 'Outras' : names[key as Topic], items: list }))
    .sort((a, b) =>
      (compare ? compareLists(a.items, b.items, compare) : 0) ||
      Number(a.key === 'other') - Number(b.key === 'other') ||
      a.name.localeCompare(b.name, 'pt'))
}

export interface TopicStats {
  topic: Topic | 'other'
  total: number
  counts: Record<Light, number>
  answers: number
  correct: number
  /** Firm yellow and green words of the topic (the fragile/firm tones of its bar). */
  firm: FirmCounts
}

/** Cards and answers per topic, the topics with the most cards first. A word counts once, in its main (first) topic, so the topics add up to the words; the ones without a topic (the learner's own) go in 'other'. */
export function topicStats(cards: StudyCard[], reviews: ReviewEntry[], senses: Map<string, Sense>): TopicStats[] {
  const stats = new Map<Topic | 'other', TopicStats>()
  const get = (topic: Topic | 'other') => {
    let s = stats.get(topic)
    if (!s) stats.set(topic, (s = { topic, total: 0, counts: { discovering: 0, learning: 0, learned: 0 }, answers: 0, correct: 0, firm: { learning: 0, learned: 0 } }))
    return s
  }
  for (const card of cards) {
    const sense = senses.get(card.senseId)
    if (!sense) continue
    const s = get(sense.topics?.[0] ?? 'other')
    s.total++
    addLight(s.counts, card.fsrs)
    addFirm(s.firm, card.fsrs)
  }
  for (const r of reviews) {
    const sense = senses.get(r.senseId)
    if (!sense) continue
    const s = get(sense.topics?.[0] ?? 'other')
    s.answers++
    if (r.correct) s.correct++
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
