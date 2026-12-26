import type { Cefr, Dialogue, Explanation, ExplanationBlock, ExplanationRow, GapSentence, PartOfSpeech, Sense, Tense, Topic } from '../types.ts'
import { dialogue } from '../helpers.ts'
import { rememberGender } from './forms.ts'
import { frenchIpa } from './ipa.ts'

const POS_CODE: Record<PartOfSpeech, string> = {
  noun: 'n', verb: 'v', adjective: 'adj', adverb: 'adv', pronoun: 'pron', preposition: 'prep', conjunction: 'conj', interjection: 'interj', expression: 'expr',
}

/** Like the English slug: no accents, and œ → oe (sœur → soeur). */
export const frenchSlug = (text: string) =>
  text.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const TENSES = {
  p: 'présent', pc: 'passé composé', im: 'imparfait', f: 'futur', i: 'impératif', inf: 'infinitif', c: 'conditionnel', s: 'subjonctif',
} satisfies Record<string, Tense>

/** An example sentence: text with `____`, the answer, the Portuguese and the tense. */
export const x = (text: string, answer: string, pt: string, tense: keyof typeof TENSES = 'p', more: Pick<GapSentence, 'accepted' | 'wrong'> = {}): GapSentence =>
  ({ text, answer, pt, tense: TENSES[tense], ...more })

/** A block of the "💬 Explicação": a title, a short text and examples with audio, `['je **parle**', 'eu falo']`. */
export const block = (title: string, text: string, rows: ExplanationRow[]): ExplanationBlock => ({ title, text, rows })

interface FrenchFields {
  definition: string
  definitionPt: string
  translationPt: string
  /** The word in English, the bridge between the courses. */
  english: string
  /** Nouns: masculine or feminine, shown with un or une. */
  gender?: 'm' | 'f'
  examples: GapSentence[]
  /** Synonyms and antonym with their Portuguese: `{ regarder: 'olhar' }`. */
  synonyms?: Record<string, string>
  antonym?: [word: string, pt: string]
  topics: Topic[]
  /** Sense number, for words with several. */
  n?: number
  explanation: Explanation
}

/** Builds the French senses of a level, with ids like `fr:maison:n:1`; the IPA comes from the spelling (ipa.ts). */
export const frenchSense = (cefr: Cefr) => (lemma: string, pos: PartOfSpeech, f: FrenchFields): Sense => {
  const key = frenchSlug(lemma)
  if (f.gender) rememberGender(lemma, f.gender)
  return {
    id: `fr:${key}:${POS_CODE[pos]}:${f.n ?? 1}`,
    familyId: `fr:fam:${key}`,
    lemma, pos, cefr,
    ipaUS: frenchIpa(lemma, 'france'),
    ipaUK: frenchIpa(lemma, 'quebec'),
    definition: f.definition,
    definitionPt: f.definitionPt,
    translationPt: f.translationPt,
    english: f.english,
    gender: f.gender,
    examples: f.examples,
    synonyms: Object.keys(f.synonyms ?? {}),
    antonym: f.antonym?.[0],
    relatedPt: { ...f.synonyms, ...(f.antonym && { [f.antonym[0]]: f.antonym[1] }) },
    topics: f.topics,
    area: 'general',
    explanation: f.explanation,
  }
}

interface FrenchPhraseFields {
  /** When the phrase is used, in French. */
  definition: string
  /** The situation in Portuguese, shown from the start. */
  definitionPt: string
  translationPt: string
  english: string
  /** The phrase in a sentence: the blank is one word of the phrase, with its own three wrong options. */
  example: Omit<GapSentence, 'tense'> & { wrong: string[] }
  explanation: Explanation
  topics: Topic[]
}

/** An everyday phrase, with an id like `fr:phr:ca-va-aller`. */
export const frenchPhrase = (cefr: Cefr) => (text: string, f: FrenchPhraseFields): Sense => ({
  id: `fr:phr:${frenchSlug(text)}`,
  familyId: `fr:fam:phr:${frenchSlug(text)}`,
  lemma: text, pos: 'expression', cefr,
  ipaUS: frenchIpa(text, 'france'),
  ipaUK: frenchIpa(text, 'quebec'),
  definition: f.definition,
  definitionPt: f.definitionPt,
  translationPt: f.translationPt,
  english: f.english,
  examples: [f.example],
  synonyms: [],
  topics: f.topics,
  area: 'general',
  kind: 'phrase',
  explanation: f.explanation,
})

/** A mini-dialogue, with an id like `fr:dlg:trois-rivieres-quai`. */
export const frenchDialogue = (key: string, title: string, f: { cefr: Cefr; summaryPt: string; topics: Topic[]; dialogue: Dialogue }): Sense => {
  const english = dialogue(key, title, f)
  return { ...english, id: `fr:dlg:${frenchSlug(key)}`, familyId: `fr:fam:dlg:${frenchSlug(key)}` }
}
