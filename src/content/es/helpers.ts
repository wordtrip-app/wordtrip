import type { Cefr, Dialogue, GapSentence, PartOfSpeech, Sense, Tense, Topic } from '../types.ts'
import { dialogue } from '../helpers.ts'
import { spanishIpa } from './ipa.ts'

const POS_CODE: Record<PartOfSpeech, string> = {
  noun: 'n', verb: 'v', adjective: 'adj', adverb: 'adv', pronoun: 'pron', preposition: 'prep', conjunction: 'conj', interjection: 'interj', expression: 'expr',
}

/** Like the English slug, but ñ is a letter of its own: año → anho. */
export const spanishSlug = (text: string) =>
  text.toLowerCase().replace(/ñ/g, 'nh').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const TENSES = {
  p: 'presente', i: 'imperativo', inf: 'infinitivo', pp: 'pretérito', im: 'imperfecto', pf: 'pretérito perfecto', f: 'futuro',
  s: 'subjuntivo', c: 'condicional',
} satisfies Record<string, Tense>

/** An example sentence: text with `____`, the answer, the Portuguese and the tense. */
export const x = (text: string, answer: string, pt: string, tense: keyof typeof TENSES = 'p', more: Pick<GapSentence, 'accepted' | 'wrong'> = {}): GapSentence =>
  ({ text, answer, pt, tense: TENSES[tense], ...more })

interface SpanishFields {
  definition: string
  definitionPt: string
  translationPt: string
  /** The word in English, the bridge between the courses. */
  english: string
  /** Nouns: masculine or feminine, shown with the article. */
  gender?: 'm' | 'f'
  examples: GapSentence[]
  /** Synonyms and antonym with their Portuguese: `{ mirar: 'olhar' }`. */
  synonyms?: Record<string, string>
  antonym?: [word: string, pt: string]
  topics: Topic[]
  /** Sense number, for words with several. */
  n?: number
  note?: string
}

/** Builds the Spanish senses of a level, with ids like `es:casa:n:1`; the IPA comes from the spelling (ipa.ts). */
export const spanishSense = (cefr: Cefr) => (lemma: string, pos: PartOfSpeech, f: SpanishFields): Sense => {
  const key = spanishSlug(lemma)
  return {
    id: `es:${key}:${POS_CODE[pos]}:${f.n ?? 1}`,
    familyId: `es:fam:${key}`,
    lemma, pos, cefr,
    ipaUS: spanishIpa(lemma, 'latin'),
    ipaUK: spanishIpa(lemma, 'spain'),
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
    note: f.note,
  }
}

interface SpanishPhraseFields {
  /** When the phrase is used, in Spanish. */
  definition: string
  /** The situation in Portuguese, shown from the start. */
  definitionPt: string
  translationPt: string
  english: string
  /** The phrase in a sentence: the blank is one word of the phrase, with its own three wrong options. */
  example: Omit<GapSentence, 'tense'> & { wrong: string[] }
  note?: string
  topics: Topic[]
}

/** An everyday phrase, with an id like `es:phr:queda-lejos-de-aqui`. */
export const spanishPhrase = (cefr: Cefr) => (text: string, f: SpanishPhraseFields): Sense => ({
  id: `es:phr:${spanishSlug(text)}`,
  familyId: `es:fam:phr:${spanishSlug(text)}`,
  lemma: text, pos: 'expression', cefr,
  ipaUS: spanishIpa(text, 'latin'),
  ipaUK: spanishIpa(text, 'spain'),
  definition: f.definition,
  definitionPt: f.definitionPt,
  translationPt: f.translationPt,
  english: f.english,
  examples: [f.example],
  synonyms: [],
  topics: f.topics,
  area: 'general',
  kind: 'phrase',
  note: f.note,
})

/** A city's mini-dialogue, one card with an id like `es:dlg:quito-centro`. */
export const spanishDialogue = (key: string, title: string, f: { cefr: Cefr; summaryPt: string; topics: Topic[]; dialogue: Dialogue }): Sense => {
  const english = dialogue(key, title, f)
  return { ...english, id: `es:dlg:${spanishSlug(key)}`, familyId: `es:fam:dlg:${spanishSlug(key)}` }
}
