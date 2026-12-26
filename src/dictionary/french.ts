import { getSensesByLemma } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { ELIDED } from '../content/fr/elision.ts'
import { adjectiveForms, frenchPlural, genderOf, guessGender, participleForms } from '../content/fr/forms.ts'
import { bareVerb, conjugate, PERSONAL_TENSES } from '../content/fr/verbs.ts'
import { plainFrench } from '../study/frenchAnswer.ts'
import { COURSE_ONLY, CourseDictionary } from './courseDictionary.ts'
import type { DictionaryData } from './dictionary.ts'
import { normalizeWord } from './lemmatize.ts'

// The dictionary of the French course. It always knows the course's own words, found by any of their
// forms ("habitent" → habiter, "nouvelle" → nouveau) and behind a short word ("j'habite" → habiter).
// Once the offline dictionary (French Wiktionary) is downloaded, it also knows the other words in use.

/** Pronouns after a verb: dit-il, donne-moi, vas-y, y a-t-il. */
const PRONOUNS_AFTER = /(?:-t)?(?:-(?:je|tu|ils?|elles?|on|nous|vous|ce|le|la|les|moi|toi|lui|leur|y|en))+$/

function formsOf(s: Sense): string[] {
  const verb = s.pos === 'verb' ? conjugate(s.lemma) : null
  if (verb) return [bareVerb(s.lemma), ...PERSONAL_TENSES.flatMap((t) => verb[t]), ...verb.imperatif, verb.gerondif, ...participleForms(verb.participe).map(([, f]) => f)]
  if (s.pos === 'noun') return [frenchPlural(s.lemma)]
  if (s.pos === 'adjective') return adjectiveForms(s.lemma).map(([, f]) => f)
  return Object.keys(ELIDED).filter((short) => ELIDED[short].includes(s.lemma)).map((short) => short.slice(0, -1))
}

const fold = (text: string) => plainFrench(text.replace(/œ/g, 'oe'))

export class FrenchDictionary extends CourseDictionary {
  private readonly feminine: Set<string>

  constructor(offline: DictionaryData = COURSE_ONLY) {
    super(offline, formsOf, fold)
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
    // l'ami, qu'on: the short word comes off first.
    const rest = w.replace(/^(?:[cdjlmnst]|(?:jus|lors|puis)?qu)'/, '').replace(PRONOUNS_AFTER, '')
    return rest === w ? [] : this.basesOf(rest)
  }
}

let current: FrenchDictionary | null = null
/** The dictionary in use: the course's own words until the offline one is loaded. */
export const frenchDictionary = (): FrenchDictionary => (current ??= new FrenchDictionary())

/** Puts the downloaded dictionary in use, together with the course's words. */
export function loadFrenchData(data: DictionaryData): FrenchDictionary {
  if (current?.data.synsets !== data.synsets) current = new FrenchDictionary(data)
  return current!
}

/** The gender of any noun: from the course, from the offline dictionary or, failing both, from its ending. */
export function frenchGender(noun: string): 'm' | 'f' {
  const word = noun.toLowerCase()
  return genderOf(word) ?? frenchDictionary().gender(word) ?? guessGender(word)
}

/** Whether the word is the plural or the feminine of the base: maisons → maison, belle → beau. */
const isPluralOrFeminine = (word: string, base: string) => frenchPlural(base) === word || adjectiveForms(base).some(([, form]) => form === word)

/** The base form to study: "maisons" → maison, "mangeait" → manger; a word with an entry of its own stays ("vacances"). */
export function pickFrenchLemma(word: string, bases: string[]): string | undefined {
  const w = normalizeWord(word)
  const inCourse = (lemma: string) => getSensesByLemma(lemma).length > 0
  if (inCourse(w)) return w
  // The Wiktionary also has entries such as "belle": the masculine is the word to study.
  return bases.find((b) => b !== w && isPluralOrFeminine(w, b)) ?? bases.find(inCourse) ?? bases[0]
}

/** Whether a text used a form of a verb: mangeait → manger, but not chères → cher. */
export const isFormOfVerb = (word: string, lemma: string) => word !== lemma && /(?:er|ir|re|se .+|s'.+)$/.test(lemma) && !isPluralOrFeminine(word, lemma)

/** How surely a word of a text is a form of the lemma: 3 = the lemma itself, 2 = its first base, 1 = another of its bases, 0 = another word. */
export function frenchFormScore(word: string, lemma: string): number {
  const w = normalizeWord(word)
  if (w === lemma) return 3
  if (w === frenchPlural(lemma)) return 2
  const at = frenchDictionary().resolve(w).findIndex((base) => bareVerb(base) === bareVerb(lemma))
  return at < 0 ? 0 : at === 0 ? 2 : 1
}
