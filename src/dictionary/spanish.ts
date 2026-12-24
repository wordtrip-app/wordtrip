import { allSenses } from '../content/index.ts'
import { adjectiveForms } from '../content/es/forms.ts'
import { conjugate, PERSONAL_TENSES } from '../content/es/verbs.ts'
import { Dictionary } from './dictionary.ts'
import { normalizeWord } from './lemmatize.ts'

// The dictionary of the Spanish course: there is no offline Spanish WordNet in the app, so it knows
// the course's own words, found by any of their forms ("tengo" → tener, "nuevas" → nuevo).

export class SpanishDictionary extends Dictionary {
  private readonly lemmaOf = new Map<string, string[]>()

  constructor() {
    const senses = allSenses().filter((s) => !s.kind)
    super({ v: 1, synsets: [], lemmas: Object.fromEntries(senses.map((s) => [s.lemma, []])) })
    for (const s of senses) {
      const verb = s.pos === 'verb' ? conjugate(s.lemma) : null
      const forms = verb
        ? [...PERSONAL_TENSES.flatMap((t) => verb[t].flatMap((f) => f.split(' / '))), verb.gerundio, verb.participio, verb.imperativo]
        : s.pos === 'noun' || s.pos === 'adjective' ? adjectiveForms(s.lemma).map(([, f]) => f) : []
      for (const form of new Set([s.lemma, ...forms])) this.lemmaOf.set(form, [...(this.lemmaOf.get(form) ?? []), s.lemma])
    }
  }

  override resolve(word: string): string[] {
    const w = normalizeWord(word)
    return [...new Set([...(this.has(w) ? [w] : []), ...(this.lemmaOf.get(w) ?? [])])]
  }
}
