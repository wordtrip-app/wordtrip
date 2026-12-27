import { getSensesByLemma } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { ELIDED } from '../content/it/elision.ts'
import { adjectiveForms, genderOf, guessGender, italianPlural, participleForms } from '../content/it/forms.ts'
import { bareVerb, conjugate, isReflexive, PERSONAL_TENSES, reflexiveInfinitives } from '../content/it/verbs.ts'
import { plainItalian } from '../study/italianAnswer.ts'
import { COURSE_ONLY, CourseDictionary } from './courseDictionary.ts'
import type { DictionaryData } from './dictionary.ts'
import { normalizeWord } from './lemmatize.ts'

// The dictionary of the Italian course: it always knows the course's own words, found by any of
// their forms ("abitano" → abitare, "nuova" → nuovo) and behind a short word ("l'amico" → amico). Once
// the offline dictionary (Italian Wiktionary) is downloaded, it also knows the other words in use.

/** Pronouns glued to an infinitive or a gerund: vederti, parlargli, dirmelo, guardandolo. */
const PRONOUNS_AFTER = /(?<=[aei]r|[ae]ndo)(?:mi|ti|si|ci|vi|gli|ne|l[aeio]|(?:me|te|ce|ve|glie)(?:l[aeio]|ne))$/

function formsOf(s: Sense): string[] {
  const verb = s.pos === 'verb' ? conjugate(s.lemma) : null
  if (verb) {
    return [
      bareVerb(s.lemma), ...(isReflexive(s.lemma) ? reflexiveInfinitives(s.lemma) : []), ...PERSONAL_TENSES.flatMap((t) => verb[t]),
      ...verb.imperativo, verb.gerundio, ...participleForms(verb.participio).map(([, f]) => f),
    ]
  }
  if (s.pos === 'noun') return [italianPlural(s.lemma)]
  if (s.pos === 'adjective') return adjectiveForms(s.lemma).map(([, f]) => f.replace(/'$/, ''))
  return Object.keys(ELIDED).filter((short) => ELIDED[short].includes(s.lemma)).map((short) => short.replace(/'$/, ''))
}

export class ItalianDictionary extends CourseDictionary {
  private readonly feminine: Set<string>

  constructor(offline: DictionaryData = COURSE_ONLY) {
    super(offline, formsOf, plainItalian)
    this.feminine = new Set(offline.feminine)
  }

  /** The gender of a noun of the offline dictionary; undefined when it doesn't have the noun. */
  gender(noun: string): 'm' | 'f' | undefined {
    if (this.feminine.has(noun)) return 'f'
    return this.lookup(noun).some((s) => s.pos === 'n') ? 'm' : undefined
  }

  override resolve(word: string): string[] {
    const w = normalizeWord(word)
    const found = this.basesOf(w)
    if (found.length > 0) return found
    // l'amico, dell'anno: the short word comes off first; vederti is vedere.
    const rest = w.replace(/^[a-z]+'(?=.)/, '').replace(PRONOUNS_AFTER, '').replace(/(?<=[aei]r)$/, 'e')
    if (rest !== w && this.basesOf(rest).length > 0) return this.basesOf(rest)
    // The Wiktionary misses some feminines and plurals: furba, precarie.
    const masculine = rest.replace(/(?:h?e|a|h?i)$/, 'o')
    return this.lookup(masculine).some((s) => s.pos === 'a') ? [masculine] : []
  }
}

let current: ItalianDictionary | null = null
/** The dictionary in use: the course's own words until the offline one is loaded. */
export const italianDictionary = (): ItalianDictionary => (current ??= new ItalianDictionary())

/** Puts the downloaded dictionary in use, together with the course's words. */
export function loadItalianData(data: DictionaryData): ItalianDictionary {
  if (current?.data.synsets !== data.synsets) current = new ItalianDictionary(data)
  return current!
}

/** The gender of any noun: from the course, from the offline dictionary or, failing both, from its ending. */
export function italianGender(noun: string): 'm' | 'f' {
  const word = noun.toLowerCase()
  return genderOf(word) ?? italianDictionary().gender(word) ?? guessGender(word)
}

/** Whether the word is the plural or the feminine of the base: case → casa, nuova → nuovo. */
const isPluralOrFeminine = (word: string, base: string) => italianPlural(base) === word || adjectiveForms(base).some(([, form]) => form.replace(/'$/, '') === word)

/** The base form to study: "case" → casa, "mangiava" → mangiare; a word of the course stays as it is. */
export function pickItalianLemma(word: string, bases: string[]): string | undefined {
  const w = normalizeWord(word)
  const inCourse = (lemma: string) => getSensesByLemma(lemma).length > 0
  if (inCourse(w)) return w
  return bases.find((b) => b !== w && isPluralOrFeminine(w, b)) ?? bases.find(inCourse) ?? bases[0]
}

/** Whether a text used a form of a verb: mangiava → mangiare, but not case → casa. */
export const isFormOfItalianVerb = (word: string, lemma: string) => word !== lemma && /(?:[aei]re|rre|rsi)$/.test(lemma) && !isPluralOrFeminine(word, lemma)

/** How surely a word of a text is a form of the lemma: 3 = the lemma itself, 2 = its first base, 1 = another of its bases, 0 = another word. */
export function italianFormScore(word: string, lemma: string): number {
  const w = normalizeWord(word)
  if (w === lemma) return 3
  if (w === italianPlural(lemma)) return 2
  const at = italianDictionary().resolve(w).findIndex((base) => bareVerb(base) === bareVerb(lemma))
  return at < 0 ? 0 : at === 0 ? 2 : 1
}
