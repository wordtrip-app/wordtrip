import { PT_BLANKS } from './biblePtBlanks.ts'
import { VERSE_STARTS } from './bibleVerses.ts'
import { sense } from '../../helpers.ts'
import type { PartOfSpeech, Passage, Sense, Tense, Topic } from '../../types.ts'
import { SECOND_BLANK_MEANINGS } from './bibleMeanings.ts'
import { sentenceWithBlank } from '../../../study/passage.ts'

/** Compact sense for a shop pack: one example sentence. Pack words are A2 level. */
export function word(
  lemma: string, pos: PartOfSpeech, ipaUS: string, ipaUK: string, translationPt: string,
  definition: string, definitionPt: string,
  [text, answer, pt, tense]: [string, string, string, Tense?],
  topics: Topic[], synonyms: string[] = [], antonym?: string,
): Sense {
  return sense(lemma, pos, ipaUS, ipaUK, {
    cefr: 'A2', definition, definitionPt, translationPt,
    examples: [{ text, answer, pt, ...(tense ? { tense } : {}) }],
    synonyms, antonym, topics,
  })
}

/**
 * A Bible passage card (packs Bíblia 1 to 5). The sense is the passage's new word (`blanks[0]`,
 * written as in the text); the second blank may be any word,
 * with its meaning in `bibleMeanings.ts`. Its one example is the passage with
 * only the new word open, so every screen that shows a word card still works. The id has its
 * own prefix, because the same word may also be a card on the route.
 */
export function passage(
  lemma: string, pos: PartOfSpeech, ipaUS: string, ipaUK: string, translationPt: string,
  definition: string, definitionPt: string,
  reference: string, referencePt: string, text: string, pt: string, newWord: string, otherWord: string | null,
  topics: Topic[],
): Sense {
  const [meaning, meaningPt] = SECOND_BLANK_MEANINGS[reference] ?? []
  const [newPt, otherPt] = PT_BLANKS[reference] ?? []
  const blanks = [
    { answer: newWord, isNew: true, meaning: definition, meaningPt: definitionPt, ptWords: newPt },
    ...(otherWord ? [{ answer: otherWord, isNew: false, meaning, meaningPt, ptWords: otherPt }] : []),
  ]
  const p: Passage = { reference, referencePt, text, pt, blanks, verseStarts: VERSE_STARTS[reference] }
  const base = sense(lemma, pos, ipaUS, ipaUK, {
    cefr: 'B1', definition, definitionPt, translationPt,
    examples: [{ text: sentenceWithBlank(p, 0), answer: newWord, pt }],
    synonyms: [], topics,
  })
  return { ...base, id: base.id.replace(/^en:/, 'en:bible:'), kind: 'passage', passage: p }
}
