import type { Pack, Sense } from '../content/types.ts'
import { plain, wordStarts } from '../favorites/favorites.ts'

// The search of the lojinha: a word the traveler wants to learn (in the course's language or in
// Portuguese) finds the packs that teach it, and a theme finds the packs with that title.
// Kept free of React and of the database so it is easy to test.

/** Anything on the shelves: a pack with its words, a Who am I? deck or a dictation (only their names count, so no answer is given away). */
export interface ShopEntry {
  kind: 'pack' | 'deck' | 'dictation'
  id: string
  icon: string
  name: string
  /** Theme, title and subtitle. */
  titles: string[]
  words: Sense[]
}

export interface ShopHit {
  entry: ShopEntry
  /** The word that matched; undefined when it was the title. */
  word?: Sense
}

export const packEntry = (p: Pack): ShopEntry => ({ kind: 'pack', id: p.id, icon: p.icon, name: p.name, titles: [p.theme, p.title, p.subtitle], words: p.senses })

/** The packs for what was typed: a title first, then the whole word, then words that start like it. */
export function searchShop(query: string, entries: ShopEntry[], limit = 8): ShopHit[] {
  const q = plain(query)
  if (!q) return []
  const hits: { hit: ShopHit; rank: number }[] = []
  for (const entry of entries) {
    if (entry.titles.some((t) => wordStarts(t, q))) {
      hits.push({ hit: { entry }, rank: 0 })
      continue
    }
    const whole = entry.words.find((s) => plain(s.lemma) === q || (s.translationPt ?? '').split(/[,;(]/).some((t) => plain(t) === q))
    const word = whole ?? entry.words.find((s) => wordStarts(s.lemma, q) || (s.translationPt !== undefined && wordStarts(s.translationPt, q)))
    if (word) hits.push({ hit: { entry, word }, rank: whole ? 1 : 2 })
  }
  return hits.sort((a, b) => a.rank - b.rank).slice(0, limit).map((h) => h.hit)
}
