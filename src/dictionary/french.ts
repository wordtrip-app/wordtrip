import type { Sense } from '../content/types.ts'
import { ELIDED } from '../content/fr/elision.ts'
import { adjectiveForms, frenchPlural, participleForms } from '../content/fr/forms.ts'
import { bareVerb, conjugate, PERSONAL_TENSES } from '../content/fr/verbs.ts'
import { plainFrench } from '../study/frenchAnswer.ts'
import { COURSE_ONLY, CourseDictionary } from './courseDictionary.ts'
import { normalizeWord } from './lemmatize.ts'

// The dictionary of the French course: for now only the course's own words, found by any of their
// forms ("habitent" → habiter, "nouvelle" → nouveau) and behind a short word ("j'habite" → habiter).

function formsOf(s: Sense): string[] {
  const verb = s.pos === 'verb' ? conjugate(s.lemma) : null
  if (verb) return [bareVerb(s.lemma), ...PERSONAL_TENSES.flatMap((t) => verb[t]), ...verb.imperatif, verb.gerondif, ...participleForms(verb.participe).map(([, f]) => f)]
  if (s.pos === 'noun') return [frenchPlural(s.lemma)]
  if (s.pos === 'adjective') return adjectiveForms(s.lemma).map(([, f]) => f)
  return Object.keys(ELIDED).filter((short) => ELIDED[short].includes(s.lemma)).map((short) => short.slice(0, -1))
}

const fold = (text: string) => plainFrench(text.replace(/œ/g, 'oe'))

export class FrenchDictionary extends CourseDictionary {
  constructor() {
    super(COURSE_ONLY, formsOf, fold)
  }

  override resolve(word: string): string[] {
    const w = normalizeWord(word)
    const found = this.basesOf(w)
    if (found.length > 0) return found
    // l'ami, qu'on: the short word comes off first.
    const rest = w.replace(/^(?:[cdjlmnst]|(?:jus|lors|puis)?qu)'/, '')
    return rest === w ? [] : this.basesOf(rest)
  }
}

let current: FrenchDictionary | null = null
export const frenchDictionary = (): FrenchDictionary => (current ??= new FrenchDictionary())

/** How surely a word of a text is a form of the lemma: 3 = the lemma itself, 2 = its first base, 1 = another of its bases, 0 = another word. */
export function frenchFormScore(word: string, lemma: string): number {
  const w = normalizeWord(word)
  if (w === lemma) return 3
  if (w === frenchPlural(lemma)) return 2
  const at = frenchDictionary().resolve(w).findIndex((base) => bareVerb(base) === bareVerb(lemma))
  return at < 0 ? 0 : at === 0 ? 2 : 1
}
