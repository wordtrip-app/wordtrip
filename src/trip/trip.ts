import type { TripWord } from '../db/db.ts'
import { defaultDeckName, DECK_NAME_MAX } from '../deck/deck.ts'

// 🛣️ Passeio: the learner imports a text (or PDF), the app leaves out the words they know, and the
// rest become decks of the 🧤 Porta-luvas named after the text. Words not chosen wait in the text's
// 📋 Sobras for its next deck. Pure rules, no React and no database.

/** Longest text a Passeio takes, in words (a longer one is cut). */
export const TRIP_WORD_LIMIT = 1500
export const TRIP_TITLE_MAX = DECK_NAME_MAX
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

/** The name of the Passeio's next deck: "<title> N", one after the biggest N used ("Sono e saúde 2"). */
export const tripDeckName = (title: string, deckNames: string[]) => defaultDeckName(deckNames, title)
