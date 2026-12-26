import type { Sense } from '../content/types.ts'
import { ELIDED } from '../content/it/elision.ts'
import { adjectiveForms, italianPlural, participleForms } from '../content/it/forms.ts'
import { bareVerb, conjugate, isReflexive, PERSONAL_TENSES, reflexiveInfinitives } from '../content/it/verbs.ts'
import { plainItalian } from '../study/italianAnswer.ts'
import { COURSE_ONLY, CourseDictionary } from './courseDictionary.ts'
import { normalizeWord } from './lemmatize.ts'

// The dictionary of the Italian course: for now only the course's own words, found by any of their
// forms ("abitano" → abitare, "nuova" → nuovo) and behind a short word ("l'amico" → amico).

/** Pronouns glued to an infinitive: vederti, parlargli, dirmelo. */
const PRONOUNS_AFTER = /(?<=[aei]r)(?:mi|ti|si|ci|vi|gli|ne|l[aeio]|(?:me|te|ce|ve|glie)(?:l[aeio]|ne))$/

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
  constructor() {
    super(COURSE_ONLY, formsOf, plainItalian)
  }

  override resolve(word: string): string[] {
    const w = normalizeWord(word)
    const found = this.basesOf(w)
    if (found.length > 0) return found
    // l'amico, dell'anno: the short word comes off first; vederti is vedere.
    const rest = w.replace(/^[a-z]+'(?=.)/, '').replace(PRONOUNS_AFTER, 'e')
    return rest === w ? [] : this.basesOf(rest)
  }
}

let current: ItalianDictionary | null = null
export const italianDictionary = (): ItalianDictionary => (current ??= new ItalianDictionary())

/** How surely a word of a text is a form of the lemma: 3 = the lemma itself, 2 = its first base, 1 = another of its bases, 0 = another word. */
export function italianFormScore(word: string, lemma: string): number {
  const w = normalizeWord(word)
  if (w === lemma) return 3
  if (w === italianPlural(lemma)) return 2
  const at = italianDictionary().resolve(w).findIndex((base) => bareVerb(base) === bareVerb(lemma))
  return at < 0 ? 0 : at === 0 ? 2 : 1
}
