import { sense } from '../../helpers.ts'
import type { Cefr, Sense, Tense, Topic } from '../../types.ts'

type Example = [text: string, answer: string, pt: string, tense?: Tense, accepted?: string[]]

/**
 * A verb card of the 🃏 Palavras-coringa trail. `n` numbers the senses of a lemma: the route
 * already has sense 1 of each verb, so the trail starts at 2; phrasal verbs are their own lemma (n 1).
 */
export function wild(
  lemma: string, n: number, cefr: Cefr, ipaUS: string, ipaUK: string, translationPt: string,
  definition: string, definitionPt: string, examples: Example[], topics: Topic[] = ['actions'],
): Sense {
  return sense(lemma, 'verb', ipaUS, ipaUK, {
    n, cefr, definition, definitionPt, translationPt, topics, synonyms: [],
    examples: examples.map(([text, answer, pt, tense, accepted]) => ({ text, answer, pt, ...(tense ? { tense } : {}), ...(accepted ? { accepted } : {}) })),
  })
}
