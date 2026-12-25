import { PT_BLANKS } from './biblePtBlanks.ts'
import { VERSE_STARTS } from './bibleVerses.ts'
import type { GapSentence, PartOfSpeech, Passage, Sense, Topic } from '../../types.ts'
import { sentenceWithBlank } from '../../../study/passage.ts'
import { spanishSense, x } from '../helpers.ts'

type Tense = Parameters<typeof x>[3]

/** The one sentence of a pack word: text with `____`, the Portuguese, the tense and the answer when it isn't the lemma itself. */
type PackSentence = [text: string, pt: string, tense?: Tense, answer?: string]

interface More extends Pick<GapSentence, 'accepted' | 'wrong'> {
  synonyms?: Record<string, string>
  antonym?: [word: string, pt: string]
  note?: string
  /** Sense number, for a word that shares its id with another one. */
  n?: number
}

/**
 * Compact senses for a shop pack: one example sentence, level A2, like the English packs. `topics`
 * are the same for the whole pack. `masc` and `fem` are nouns, by gender.
 */
export function packWords(...topics: Topic[]) {
  const word = (pos: PartOfSpeech, gender?: 'm' | 'f') => (
    lemma: string, translationPt: string, english: string, definition: string, definitionPt: string,
    [text, pt, tense = 'p', answer = lemma]: PackSentence, { accepted, wrong, ...more }: More = {},
  ): Sense => spanishSense('A2')(lemma, pos, {
    definition, definitionPt, translationPt, english, gender, topics,
    examples: [x(text, answer, pt, tense, { ...(accepted && { accepted }), ...(wrong && { wrong }) })], ...more,
  })
  return { masc: word('noun', 'm'), fem: word('noun', 'f'), verb: word('verb'), adj: word('adjective'), adv: word('adverb'), expr: word('expression') }
}

/**
 * A Bible passage card (packs Bíblia), like the English one: the sense is the passage's new word
 * (written as in the text) and the second blank may be any word, with its own meaning. The id has
 * its own prefix, because the same word may also be a card on the route.
 */
export function passage(
  lemma: string, pos: PartOfSpeech, gender: 'm' | 'f' | undefined, translationPt: string, english: string, definition: string, definitionPt: string,
  reference: string, referencePt: string, text: string, pt: string, newWord: string,
  [otherWord, meaning, meaningPt]: [word: string, meaning: string, meaningPt: string], topics: Topic[],
): Sense {
  const [newPt, otherPt] = PT_BLANKS[reference] ?? []
  const p: Passage = {
    verseStarts: VERSE_STARTS[reference],
    reference, referencePt, text, pt,
    blanks: [
      { answer: newWord, isNew: true, meaning: definition, meaningPt: definitionPt, ptWords: newPt },
      { answer: otherWord, isNew: false, meaning, meaningPt, ptWords: otherPt },
    ],
  }
  const base = spanishSense('B1')(lemma, pos, {
    definition, definitionPt, translationPt, english, gender, topics, examples: [{ text: sentenceWithBlank(p, 0), answer: newWord, pt }],
  })
  return { ...base, id: base.id.replace(/^es:/, 'es:bible:'), kind: 'passage', passage: p }
}
