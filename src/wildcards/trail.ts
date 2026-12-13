// 🃏 Palavras-coringa: a trail of the Autoescola with the other senses of the do-it-all verbs
// (get, take…) and their phrasal verbs. Unlike the other trails, its words are real cards: they
// are studied and reviewed like a shop pack's (same daily quota of new words, same 🔴🟡🟢), for
// free. Each challenge has a mini boss of written questions (70%) that opens once every word of
// the challenge was seen; beating it opens the next challenge, without waiting for the map.

import { wildcards } from '../content/index.ts'
import type { WildcardChallenge } from '../content/types.ts'
import type { StudyCard } from '../db/db.ts'
import { lightOf, type Light } from '../study/scheduler.ts'

/** The verbs still being written, shown at the end of the trail as "em breve". */
export const COMING_SOON = ['make', 'have', 'go', 'put', 'keep', 'come']

export const BOSS_QUESTIONS = 10
export const BOSS_PASS = 0.7

/** The schoolLessons row that keeps a challenge's mini boss record. */
export const wildcardLessonId = (challengeId: string) => `wild:${challengeId}`

/** The verb in links: `en:wild:get` → `get`. */
export const wildcardSlug = (c: WildcardChallenge) => c.id.replace(/^en:wild:/, '')

/** Whether a challenge is open: the first one always, the next ones after the mini boss before them. */
export const challengeOpen = (index: number, beaten: (id: string) => boolean, list = wildcards) =>
  index === 0 || beaten(list[index - 1].id)

export interface WildcardProgress {
  total: number
  /** Words already studied (they have a card). */
  seen: number
  counts: Record<Light, number>
  /** The light of each studied word, by sense id. */
  lights: Map<string, Light>
  /** Every word was seen (or the boss was faced before): the mini boss is open. */
  bossReady: boolean
}

export function wildcardProgress(c: WildcardChallenge, cards: StudyCard[], faced = false): WildcardProgress {
  const bySense = new Map(cards.map((card) => [card.senseId, card]))
  const counts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  const lights = new Map<string, Light>()
  for (const s of c.senses) {
    const card = bySense.get(s.id)
    const light = card && lightOf(card.fsrs)
    if (!light) continue
    counts[light]++
    lights.set(s.id, light)
  }
  const seen = lights.size
  return { total: c.senses.length, seen, counts, lights, bossReady: faced || seen === c.senses.length }
}
