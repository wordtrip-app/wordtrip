import type { GapSentence, Sense } from '../content/types.ts'
import { wordPattern } from '../dictionary/lemmatize.ts'
import { makeGap } from '../explorer/explorer.ts'

// A personalized card also goes into the tests, where the meaning and the sentence show before the
// answer. So neither may bring the word of the card or one of its forms (depends, depended).

const wordsOf = (text: string) => [...text.matchAll(wordPattern())].map((m) => m[0].toLowerCase())

const hasPhrase = (text: string, phrase: string) => ` ${wordsOf(text).join(' ')} `.includes(` ${phrase.toLowerCase()} `)

/** The first word (or expression) of the text that is the answer or a form of it, if any. */
export function answerIn(text: string, lemma: string, answers: string[] = []): string | undefined {
  return makeGap(text, lemma)?.answer ?? answers.find((a) => a && hasPhrase(text, a))
}

type Meaning = Pick<Sense, 'definition' | 'definitionPt'>

/**
 * The word that gives the card away in the learner's meaning, if any. What the app's own meaning
 * already says is fine: there it is another word that only looks like a form of the card's.
 */
export function meaningGiveaway(original: Meaning & { lemma: string; examples: { answer: string }[] }, meaning: Meaning, answers: string[] = []): string | undefined {
  const all = [original.lemma, ...original.examples.map((e) => e.answer), ...answers]
  let text = meaning.definition === original.definition ? '' : meaning.definition
  for (let found = answerIn(text, original.lemma, all); found; found = answerIn(text, original.lemma, all)) {
    if (!hasPhrase(original.definition, found)) return found
    text = text.replace(new RegExp(found.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), ' · ')
  }
  // In Portuguese only the very same word counts; short ones ("a", "no") exist in both languages.
  const pt = meaning.definitionPt ?? ''
  return all.find((a) => a.length > 3 && hasPhrase(pt, a) && !hasPhrase(original.definitionPt ?? '', a))
}

/** Whether the learner's sentence shows the answer outside the blank. */
export const sentenceGivesAway = (lemma: string, e: GapSentence) => !!answerIn(e.text.replace('____', ' · '), lemma, [e.answer])
