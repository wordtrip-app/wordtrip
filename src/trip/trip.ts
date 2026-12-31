import type { TripWord } from '../db/db.ts'
import { defaultDeckName, DECK_MAX, DECK_MIN, DECK_NAME_MAX } from '../deck/deck.ts'

// 🛣️ Passeio: the learner imports a text (or PDF), the app leaves out the words they know, and the
// rest become decks of the 🧤 Porta-luvas named after the text. Words not chosen wait in the text's
// 📋 Sobras for its next deck. Pure rules, no React and no database.

/** Longest text a Passeio takes, in words (a longer one is cut). */
export const TRIP_WORD_LIMIT = 1500
export const TRIP_TITLE_MAX = DECK_NAME_MAX
/** A Passeio's deck name has the title and its number ("… · baralho 12"). */
export const TRIP_DECK_NAME_MAX = TRIP_TITLE_MAX + 14
/** Default title of a Passeio left without one ("Passeio N"). */
export const TRIP_BASE = 'Passeio'
/** Quick choices of the choice screen. */
export const TRIP_PRESETS = [10, 15, 20, 30]
/** The choice list shows this many words before "Ver mais". */
export const TRIP_LIST_STEP = 30

const WORD = /[A-Za-z0-9À-ÿ][A-Za-z0-9À-ÿ'’-]*/g

export const countWords = (text: string) => text.match(WORD)?.length ?? 0

/** The text up to its `limit`-th word (the rest is cut), and whether it was cut. */
export function cutWords(text: string, limit = TRIP_WORD_LIMIT): { text: string; cut: boolean } {
  let n = 0
  for (let m = WORD.exec(text); m; m = WORD.exec(text)) {
    if (++n === limit) {
      const end = m.index + m[0].length
      WORD.lastIndex = 0
      const rest = text.slice(end)
      return { text: text.slice(0, end) + (/^[.!?]/.test(rest) ? rest[0] : ''), cut: countWords(rest) > 0 }
    }
  }
  WORD.lastIndex = 0
  return { text, cut: false }
}

/**
 * The choice order: more times in the text first, then words the app already translates, then the
 * more common in the language (more dictionary meanings), then alphabetical.
 */
export function rankWords<T extends TripWord>(words: T[], translates: (lemma: string) => boolean, commonness: (lemma: string) => number): T[] {
  const facts = new Map(words.map((w) => [w.lemma, { pt: translates(w.lemma) ? 1 : 0, common: commonness(w.lemma) }]))
  return [...words].sort((a, b) => {
    const fa = facts.get(a.lemma)!
    const fb = facts.get(b.lemma)!
    return b.count - a.count || fb.pt - fa.pt || fb.common - fa.common || a.lemma.localeCompare(b.lemma)
  })
}

/** The Passeio's title as typed (trimmed, cut at TRIP_TITLE_MAX), or "Passeio N" after the ones already used. */
export function tripTitle(typed: string, titles: string[]): string {
  return typed.trim().slice(0, TRIP_TITLE_MAX).trim() || defaultDeckName(titles, TRIP_BASE)
}

/**
 * The name of the Passeio's next deck: "<title> · baralho N", one after the biggest N used
 * (decks made before 1.295 are called "<title> N" and count too).
 */
export function tripDeckName(title: string, deckNames: string[]): string {
  const base = `${title} · baralho`
  return defaultDeckName(deckNames.map((n) => (n.startsWith(`${title} `) && /^\d+$/.test(n.slice(title.length + 1)) ? `${base} ${n.slice(title.length + 1)}` : n)), base)
}

/** Which words of the text the choice screen shows: the new ones, the ones of the route (📍), or both. */
export interface TripKinds { fresh: boolean; route: boolean }
export const wordsOfKinds = <T extends TripWord>(words: T[], kinds: TripKinds): T[] => words.filter((w) => (w.routeSenseId ? kinds.route : kinds.fresh))

/** The top line of the choice screen: how many are ready, and how many cards the deck still lacks (as in the Rádio). */
export function tripCount(chosen: number, incomplete: number): { ready: number; lacking: number; tooMany: number } {
  const ready = chosen - incomplete
  return { ready, lacking: Math.max(DECK_MIN, Math.min(chosen, DECK_MAX)) - Math.min(ready, DECK_MAX), tooMany: Math.max(0, chosen - DECK_MAX) }
}
