import { hasPassed, reaches } from '../game/score.ts'
import { BOSS_RETRY_HOURS, BOSS_TRIES_IN_A_ROW } from '../game/boss.ts'
import { LETTERS } from '../dictionary/lemmatize.ts'
import { checkAnswer, type AnswerCheck } from '../study/answer.ts'

// The song's mini-boss and "Complete a letra". Pure functions, no React and no database.
// The song's results live in the song itself (detours.song), so they stay out of the trip's
// tests: no ⛽, no Provas, no 💎 Platina and no 💯.

/** Questions of a song's mini-boss (fewer when the deck is smaller). */
export const SONG_BOSS_QUESTIONS = 20

export interface SongTry {
  at: Date
  correct: number
  total: number
}

/** Medals by the best score: 🥇 is the 70% that beats every test; 🥈 and 🥉 reward getting close. */
export const SONG_MEDALS = [
  { medal: '🥇', share: 0.7 },
  { medal: '🥈', share: 0.5 },
  { medal: '🥉', share: 0.3 },
] as const

export const passedTry = (t: SongTry) => hasPassed(t.correct, t.total)

/** Best score of the mini-boss (0–1), or undefined before the first try. */
export function bestShare(tries: SongTry[] = []): number | undefined {
  if (tries.length === 0) return undefined
  return Math.max(...tries.map((t) => (t.total ? t.correct / t.total : 0)))
}

/** The medal of the song's best try, if it reached one. 🥇 also needs the try to pass. */
export function songMedal(tries: SongTry[] = []): string | undefined {
  if (tries.some(passedTry)) return '🥇'
  const best = bestShare(tries)
  if (best === undefined) return undefined
  return SONG_MEDALS.find((m) => m.medal !== '🥇' && reaches(best, m.share))?.medal
}

/**
 * When the next try opens, like every boss: 2 tries in a row, then 24 hours. Null once beaten
 * (the 🥇 is for good).
 */
export function songNextTryAt(tries: SongTry[] = [], now: Date): Date | null {
  if (tries.some(passedTry)) return null
  if (tries.length === 0 || tries.length % BOSS_TRIES_IN_A_ROW !== 0) return now
  const last = tries.reduce((a, b) => (a.at > b.at ? a : b))
  const retry = new Date(last.at.getTime() + BOSS_RETRY_HOURS * 3600_000)
  return retry > now ? retry : now
}

const LETTER = new RegExp(`[${LETTERS}]`)

/** A piece of a verse in "Complete a letra": plain text, or a blank with its answer. */
export type LyricPart = { text: string } | { answer: string }

/**
 * Splits a verse around the words chosen in it (as written there), in the verse's order.
 * Answers that are not in the verse, or overlap an earlier one, are left out.
 */
export function lyricParts(verse: string, answers: string[]): LyricPart[] {
  const lower = verse.toLowerCase()
  const found: { start: number; end: number }[] = []
  for (const answer of answers) {
    const target = answer.toLowerCase()
    let from = 0
    for (let at = lower.indexOf(target, from); at >= 0; at = lower.indexOf(target, from)) {
      const end = at + target.length
      const wholeWord = !LETTER.test(lower[at - 1] ?? '') && !LETTER.test(lower[end] ?? '')
      if (wholeWord && !found.some((f) => at < f.end && end > f.start)) {
        found.push({ start: at, end })
        break
      }
      from = at + 1
    }
  }
  found.sort((a, b) => a.start - b.start)
  const parts: LyricPart[] = []
  let pos = 0
  for (const f of found) {
    if (f.start > pos) parts.push({ text: verse.slice(pos, f.start) })
    parts.push({ answer: verse.slice(f.start, f.end) })
    pos = f.end
  }
  if (pos < verse.length) parts.push({ text: verse.slice(pos) })
  return parts
}

export const blanksOf = (parts: LyricPart[]) => parts.filter((p): p is { answer: string } => 'answer' in p)

/** A typed blank of the lyrics: the same check as the cards (a typo passes only in long answers). */
export function checkBlank(typed: string, answer: string): AnswerCheck {
  return checkAnswer(typed, answer)
}

/** Share of blanks right (a typo counts as right), 0–1. */
export function lyricsScore(checks: AnswerCheck[]): number {
  return checks.length ? checks.filter((c) => c !== 'wrong').length / checks.length : 0
}
