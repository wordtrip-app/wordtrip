import { allSenses } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { Dictionary, type DictionaryData } from './dictionary.ts'

// What the Spanish, the French and the Italian dictionaries share: they always know the course's own words, found
// by any of their forms, and the search box ignores the accents.

export const COURSE_ONLY: DictionaryData = { v: 1, synsets: [], lemmas: {} }

export abstract class CourseDictionary extends Dictionary {
  private readonly courseForms = new Map<string, string[]>()
  private searchIndex: { lemma: string; folded: string }[] | null = null
  private readonly fold: (text: string) => string

  constructor(offline: DictionaryData, formsOf: (sense: Sense) => string[], fold: (text: string) => string) {
    const senses = allSenses().filter((s) => !s.kind)
    super({ ...offline, lemmas: { ...Object.fromEntries(senses.map((s) => [s.lemma, []])), ...offline.lemmas } })
    this.fold = fold
    for (const s of senses) {
      for (const form of new Set([s.lemma, ...formsOf(s)])) this.courseForms.set(form, [...(this.courseForms.get(form) ?? []), s.lemma])
    }
  }

  override search(text: string, limit = 20): string[] {
    const typed = this.fold(text.trim().toLowerCase())
    if (!typed) return []
    this.searchIndex ??= Object.keys(this.data.lemmas)
      .map((lemma) => ({ lemma, folded: this.fold(lemma) }))
      .sort((a, b) => (a.folded < b.folded ? -1 : a.folded > b.folded ? 1 : 0))
    const out: string[] = []
    for (const { lemma, folded } of this.searchIndex) {
      if (folded.startsWith(typed)) out.push(lemma)
      if (out.length === limit) break
    }
    return out
  }

  /** The word itself, if it is an entry, then the words it is a form of (the course's first). */
  protected basesOf(w: string): string[] {
    const forms = this.data.forms && Object.hasOwn(this.data.forms, w) ? this.data.forms[w] : []
    return [...new Set([...(this.has(w) ? [w] : []), ...(this.courseForms.get(w) ?? []), ...(typeof forms === 'string' ? [forms] : forms)])]
  }
}
