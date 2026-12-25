import type { Cefr, Sense, Topic } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

type Example = Parameters<typeof x>

/** A sense of the verb that already lives on the route (or in a pack), with the trail's own three sentences. */
export const fromRoute = (id: string, examples: Example[]) => ({ id, examples: examples.map((e) => x(...e)) })

interface Extra {
  /** Sense number: the route already has sense 1 of each verb, so the trail starts at 2. */
  n?: number
  note?: string
  synonyms?: Record<string, string>
  topics?: Topic[]
}

/**
 * A card of the 🃏 Palavras-coringa trail: another sense of the verb ("dejar", n 2) or an expression
 * with it ("dejar de"). In reflexive ones ("ponerse a") the pronoun stays in the sentence.
 */
export function wild(
  lemma: string, cefr: Cefr, translationPt: string, english: string,
  definition: string, definitionPt: string, examples: Example[], { topics = ['actions'], ...extra }: Extra = {},
): Sense {
  return spanishSense(cefr)(lemma, lemma.includes(' ') ? 'expression' : 'verb', {
    definition, definitionPt, translationPt, english, topics, ...extra,
    examples: examples.map((e) => x(...e)),
  })
}
