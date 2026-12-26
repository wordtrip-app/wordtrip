import type { Cefr, Explanation, Sense, Topic } from '../../types.ts'
import { frenchSense, x } from '../helpers.ts'
import { bareVerb } from '../verbs.ts'

type Example = Parameters<typeof x>

/** A sense of the verb that already lives on the route (or in a pack), with the trail's own three sentences. */
export const fromRoute = (id: string, examples: Example[]) => ({ id, examples: examples.map((e) => x(...e)) })

interface Extra {
  /** Sense number: the route already has sense 1 of each verb, so the trail starts at 2. */
  n?: number
  topics?: Topic[]
}

/**
 * A card of the 🃏 Palavras-coringa trail: another sense of the verb ("faire", n 2) or an expression
 * with it ("faire peur"). In reflexive ones ("se mettre à") the pronoun stays in the sentence.
 */
export function wild(
  lemma: string, cefr: Cefr, translationPt: string, english: string,
  definition: string, definitionPt: string, examples: Example[], explanation: Explanation, { n, topics = ['actions'] }: Extra = {},
): Sense {
  return frenchSense(cefr)(lemma, bareVerb(lemma).includes(' ') ? 'expression' : 'verb', {
    definition, definitionPt, translationPt, english, topics, n, explanation, examples: examples.map((e) => x(...e)),
  })
}
