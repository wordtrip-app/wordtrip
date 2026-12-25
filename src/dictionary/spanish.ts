import { allSenses, getSensesByLemma } from '../content/index.ts'
import { adjectiveForms, spanishPlural } from '../content/es/forms.ts'
import { bareVerb, conjugate, PERSONAL_TENSES } from '../content/es/verbs.ts'
import { Dictionary, type DictionaryData, type DictSense } from './dictionary.ts'
import { normalizeWord } from './lemmatize.ts'

// The dictionary of the Spanish course. It always knows the course's own words, found by any of
// their forms ("tengo" → tener, "nuevas" → nuevo). Once the offline dictionary (Spanish Wiktionary)
// is downloaded, it also knows the other words in use, with their forms.

const COURSE_ONLY: DictionaryData = { v: 1, synsets: [], lemmas: {} }

/** Pronouns glued to a verb: verlo, dámelo, diciéndonos. */
const GLUED_PRONOUNS = /(?:me|te|se|nos|os)?(?:me|te|se|nos|os|l[aeo]s?)$/

/** Without accents, for the search box ("arbol" finds árbol). The ñ is a letter, not an accent. */
const fold = (text: string) => text.replace(/[áéíóúü]/g, (c) => 'aeiouu'['áéíóúü'.indexOf(c)])

export class SpanishDictionary extends Dictionary {
  private readonly courseForms = new Map<string, string[]>()
  private searchIndex: { lemma: string; folded: string }[] | null = null

  constructor(offline: DictionaryData = COURSE_ONLY) {
    const senses = allSenses().filter((s) => !s.kind)
    super({ ...offline, lemmas: { ...Object.fromEntries(senses.map((s) => [s.lemma, []])), ...offline.lemmas } })
    for (const s of senses) {
      const verb = s.pos === 'verb' ? conjugate(s.lemma) : null
      const forms = verb
        ? [...PERSONAL_TENSES.flatMap((t) => verb[t].flatMap((f) => f.split(' / '))), verb.gerundio, verb.participio, verb.imperativo]
        : s.pos === 'noun' || s.pos === 'adjective' ? adjectiveForms(s.lemma).map(([, f]) => f) : []
      for (const form of new Set([s.lemma, ...forms])) this.courseForms.set(form, [...(this.courseForms.get(form) ?? []), s.lemma])
    }
  }

  override resolve(word: string): string[] {
    const w = normalizeWord(word)
    const found = this.basesOf(w)
    return found.length > 0 ? found : this.withoutPronouns(w)
  }

  /** The Spanish Wiktionary numbers some words ("rápida₁"): the card doesn't need it. */
  override lookup(lemma: string): DictSense[] {
    return super.lookup(lemma).map((s) => ({ ...s, definition: s.definition.replace(/[₀-₉]+/g, '') }))
  }

  override search(text: string, limit = 20): string[] {
    const typed = fold(text.trim().toLowerCase())
    if (!typed) return []
    this.searchIndex ??= Object.keys(this.data.lemmas)
      .map((lemma) => ({ lemma, folded: fold(lemma) }))
      .sort((a, b) => (a.folded < b.folded ? -1 : a.folded > b.folded ? 1 : 0))
    const out: string[] = []
    for (const { lemma, folded } of this.searchIndex) {
      if (folded.startsWith(typed)) out.push(lemma)
      if (out.length === limit) break
    }
    return out
  }

  /** The word itself, if it is an entry, then the words it is a form of (the course's first). */
  private basesOf(w: string): string[] {
    const forms = this.data.forms && Object.hasOwn(this.data.forms, w) ? this.data.forms[w] : []
    return [...new Set([...(this.has(w) ? [w] : []), ...(this.courseForms.get(w) ?? []), ...(typeof forms === 'string' ? [forms] : forms)])]
  }

  /** "dámelo" → dar: takes the glued pronouns off, then the accent they brought. */
  private withoutPronouns(w: string): string[] {
    const verb = w.replace(GLUED_PRONOUNS, '')
    if (verb === w || verb.length < 2) return []
    // Only the infinitive, the gerund and the orders take glued pronouns, so the base is a verb.
    for (const candidate of [verb, fold(verb)]) {
      const verbs = this.basesOf(candidate).filter((b) => /(?:[aeií]r|rse)$/.test(b))
      if (verbs.length > 0) return verbs
    }
    return []
  }
}

let current: SpanishDictionary | null = null

/** The dictionary in use: the course's own words until the offline one is loaded. */
export const spanishDictionary = (): SpanishDictionary => (current ??= new SpanishDictionary())

/** Puts the downloaded dictionary in use, together with the course's words. */
export function loadSpanishData(data: DictionaryData): SpanishDictionary {
  if (current?.data.synsets !== data.synsets) current = new SpanishDictionary(data)
  return current!
}

/**
 * How surely a word of a text is a form of the lemma: 3 = the lemma itself, 2 = its first base
 * ("dámelo" → dar), 1 = another of its bases ("para" → parar), 0 = another word.
 */
export function spanishFormScore(word: string, lemma: string): number {
  const w = normalizeWord(word)
  if (w === lemma) return 3
  if (w === spanishPlural(lemma)) return 2
  const at = spanishDictionary().resolve(w).findIndex((base) => bareVerb(base) === bareVerb(lemma))
  return at < 0 ? 0 : at === 0 ? 2 : 1
}

/** The base form to study: "casas" → casa, "hablando" → hablar; a word with an entry of its own stays ("vino", "vacaciones"). */
export function pickSpanishLemma(word: string, bases: string[]): string | undefined {
  const w = normalizeWord(word)
  const inCourse = (lemma: string) => getSensesByLemma(lemma).length > 0
  if (inCourse(w)) return w
  // The Wiktionary also has entries such as "casas": the singular is the word to study.
  const singular = bases.find((b) => b !== w && (spanishPlural(b) === w || adjectiveForms(b).some(([, form]) => form === w)))
  // "enseña" is also a rare word for a flag: a form of a course word is the likelier one.
  return singular ?? bases.find(inCourse) ?? bases[0]
}
