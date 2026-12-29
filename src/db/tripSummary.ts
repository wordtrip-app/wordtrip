import { routeCities } from '../game/route.ts'
import { roadOf } from '../game/road.ts'
import type { BackupFile } from './backup.ts'
import type { BossAttempt, Profile, StudyCard, StudyDay } from './db.ts'

// What the traveler reads to recognize a trip before saving, loading or going back to it: whose it
// is, the city, how many words and the last day of study. It is worked out from a backup's tables,
// so a file, a copy, the Drive and this device all show the same card.

export interface TripSummary {
  name: string
  motorhomeName: string
  city: string
  words: number
  /** Local date of the last day with study (`YYYY-MM-DD`), or null before the first one. */
  lastStudy: string | null
  /** When the trip was set up (ms): two trips with different values are different trips. */
  startedAt: number
}

/** The summary of a backup, or null when it has no trip inside. */
export function tripSummary(backup: Pick<BackupFile, 'tables'>): TripSummary | null {
  const rows = <T>(table: string) => (backup.tables[table] ?? []) as T[]
  const profile = rows<Profile>('profile')[0]
  if (!profile) return null
  const route = routeCities(profile.homeCity)
  const { stop, last } = roadOf(route, rows<BossAttempt>('bossAttempts'))
  const studied = rows<StudyDay>('days').filter((d) => d.cardsReviewed > 0 || d.activeSeconds > 0 || (d.practiceAnswers ?? 0) > 0)
  return {
    name: profile.name,
    motorhomeName: profile.motorhomeName,
    city: stop.kind === 'city' ? stop.city.name : route[last].name,
    words: rows<StudyCard>('cards').filter((c) => c.fsrs.reps > 0).length,
    lastStudy: studied.reduce<string | null>((max, d) => (!max || d.date > max ? d.date : max), null),
    startedAt: +profile.createdAt,
  }
}

/** Whole days from one local date to another. */
export const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000)

/** From this many days without study, a trip may not be the one the traveler uses (another browser, the iPhone's icon). */
export const STALE_DAYS = 3

export const isStale = (trip: Pick<TripSummary, 'lastStudy'>, today: string) => !!trip.lastStudy && daysBetween(trip.lastStudy, today) >= STALE_DAYS

/** "15/12" */
export const shortDate = (date: string) => date.split('-').slice(1).reverse().join('/')

/** "hoje", "ontem" or "15/12, há 14 dias". */
export function lastStudyText(lastStudy: string | null, today: string): string {
  if (!lastStudy) return 'nenhum ainda'
  const days = daysBetween(lastStudy, today)
  if (days <= 0) return 'hoje'
  return days === 1 ? 'ontem' : `${shortDate(lastStudy)}, há ${days} dias`
}

export const wordsText = (words: number) => `${words} ${words === 1 ? 'palavra' : 'palavras'}`
