import type { Sense } from '../content/types.ts'

/** The part of speech as the cards' pills say it. */
export const POS_PT: Record<Sense['pos'], string> = {
  noun: 'substantivo',
  verb: 'verbo',
  adjective: 'adjetivo',
  adverb: 'advérbio',
  pronoun: 'pronome',
  preposition: 'preposição',
  conjunction: 'conjunção',
  interjection: 'interjeição',
  expression: 'expressão',
}
