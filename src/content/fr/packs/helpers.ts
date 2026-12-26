import type { Explanation, ExplanationBlock, GapSentence, PartOfSpeech, Passage, Sense, Topic } from '../../types.ts'
import { sentenceWithBlank } from '../../../study/passage.ts'
import { frenchSense, x } from '../helpers.ts'

type Tense = Parameters<typeof x>[3]

/** The one sentence of a pack word: text with `____`, the Portuguese, the tense and the answer when it isn't the lemma itself. */
type PackSentence = [text: string, pt: string, tense?: Tense, answer?: string]

interface More extends Pick<GapSentence, 'accepted' | 'wrong'> {
  synonyms?: Record<string, string>
  antonym?: [word: string, pt: string]
  /** Sense number, for a word that shares its id with another one. */
  n?: number
}

/** The "💬 Explicação" of a pack card, shorter than the ones of the cities: the essential and at most one block. */
export const why = (lead: string, ...blocks: ExplanationBlock[]): Explanation => ({ lead, blocks })

/**
 * Compact senses for a shop pack: one example sentence, level A2, like the packs of the other courses.
 * `topics` are the same for the whole pack. `masc` and `fem` are nouns, by gender.
 */
export function packWords(...topics: Topic[]) {
  const word = (pos: PartOfSpeech, gender?: 'm' | 'f') => (
    lemma: string, translationPt: string, english: string, definition: string, definitionPt: string,
    [text, pt, tense = 'p', answer = lemma]: PackSentence, explanation: Explanation, { accepted, wrong, ...more }: More = {},
  ): Sense => frenchSense('A2')(lemma, pos, {
    definition, definitionPt, translationPt, english, gender, topics, explanation,
    examples: [x(text, answer, pt, tense, { ...(accepted && { accepted }), ...(wrong && { wrong }) })], ...more,
  })
  return { masc: word('noun', 'm'), fem: word('noun', 'f'), verb: word('verb'), adj: word('adjective'), adv: word('adverb'), expr: word('expression') }
}

interface PassageFields {
  /** The new word (written as in the dictionary), with its meaning in the passage. */
  lemma: string
  pos: PartOfSpeech
  gender?: 'm' | 'f'
  translationPt: string
  english: string
  definition: string
  definitionPt: string
  topics: Topic[]
  reference: string
  referencePt: string
  text: string
  pt: string
  /** The two blanks, each with the word of `text` and the words of `pt` that translate it (left out until the card is answered). */
  blank: [answer: string, ptWords: string]
  other: [answer: string, ptWords: string, meaning: string, meaningPt: string]
  /** How each verse after the first starts, in `text` and in `pt` (passages of several verses). */
  verseStarts?: [text: string[], pt: string[]]
  explanation: Explanation
}

/**
 * A Bible passage card (packs Bíblia), like the English one: the sense is the passage's new word and
 * the second blank may be any word. The id has its own prefix, because the same word may also be a
 * card on the route.
 */
export function passage({ reference, referencePt, text, pt, blank, other, verseStarts, ...word }: PassageFields): Sense {
  const p: Passage = {
    reference, referencePt, text, pt, verseStarts,
    blanks: [
      { answer: blank[0], isNew: true, meaning: word.definition, meaningPt: word.definitionPt, ptWords: blank[1] },
      { answer: other[0], isNew: false, meaning: other[2], meaningPt: other[3], ptWords: other[1] },
    ],
  }
  const { lemma, pos, ...fields } = word
  const base = frenchSense('B1')(lemma, pos, { ...fields, examples: [{ text: sentenceWithBlank(p, 0), answer: blank[0], pt }] })
  return { ...base, id: base.id.replace(/^fr:/, 'fr:bible:'), kind: 'passage', passage: p }
}
