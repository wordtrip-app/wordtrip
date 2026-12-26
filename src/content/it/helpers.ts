import type { Cefr, Dialogue, Explanation, ExplanationBlock, ExplanationRow, GapSentence, PartOfSpeech, Sense, Tense, Topic } from '../types.ts'
import { dialogue } from '../helpers.ts'
import { rememberGender } from './forms.ts'
import { italianIpa } from './ipa.ts'

const POS_CODE: Record<PartOfSpeech, string> = {
  noun: 'n', verb: 'v', adjective: 'adj', adverb: 'adv', pronoun: 'pron', preposition: 'prep', conjunction: 'conj', interjection: 'interj', expression: 'expr',
}

/** Like the English slug, without accents: città → citta. */
export const italianSlug = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const TENSES = {
  p: 'presente', pp: 'passato prossimo', im: 'imperfetto', f: 'futuro', i: 'imperativo', inf: 'infinito', c: 'condizionale', s: 'congiuntivo',
} satisfies Record<string, Tense>

/** An example sentence: text with `____`, the answer, the Portuguese and the tense. */
export const x = (text: string, answer: string, pt: string, tense: keyof typeof TENSES = 'p', more: Pick<GapSentence, 'accepted' | 'wrong'> = {}): GapSentence =>
  ({ text, answer, pt, tense: TENSES[tense], ...more })

/** The block of the "💬 Explicação": a title, a short text and examples with audio, `['io **parlo**', 'eu falo']`. */
export const block = (title: string, text: string, rows: ExplanationRow[]): ExplanationBlock => ({ title, text, rows })

/** The short "💬 Explicação" of the Italian cards: the essential and at most one block of examples. */
export const why = (lead: string, only?: ExplanationBlock): Explanation => ({ lead, blocks: only ? [only] : [] })

interface ItalianFields {
  definition: string
  definitionPt: string
  translationPt: string
  /** The word in English, the bridge between the courses. */
  english: string
  /** Nouns: masculine or feminine, shown with un, uno, una or un'. */
  gender?: 'm' | 'f'
  examples: GapSentence[]
  /** Synonyms and antonym with their Portuguese: `{ guardare: 'olhar' }`. */
  synonyms?: Record<string, string>
  antonym?: [word: string, pt: string]
  topics: Topic[]
  /** Sense number, for words with several. */
  n?: number
  explanation: Explanation
}

/** Builds the Italian senses of a level, with ids like `it:casa:n:1`; the IPA comes from the spelling (ipa.ts). */
export const italianSense = (cefr: Cefr) => (lemma: string, pos: PartOfSpeech, f: ItalianFields): Sense => {
  const key = italianSlug(lemma)
  if (f.gender) rememberGender(lemma, f.gender)
  // One accent only: both slots say the same.
  const ipa = italianIpa(lemma)
  return {
    id: `it:${key}:${POS_CODE[pos]}:${f.n ?? 1}`,
    familyId: `it:fam:${key}`,
    lemma, pos, cefr,
    ipaUS: ipa,
    ipaUK: ipa,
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

interface ItalianPhraseFields {
  /** When the phrase is used, in Italian. */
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

/** An everyday phrase, with an id like `it:phr:buon-viaggio`. */
export const italianPhrase = (cefr: Cefr) => (text: string, f: ItalianPhraseFields): Sense => {
  const key = italianSlug(text)
  const ipa = italianIpa(text)
  return {
    id: `it:phr:${key}`,
    familyId: `it:fam:phr:${key}`,
    lemma: text, pos: 'expression', cefr,
    ipaUS: ipa,
    ipaUK: ipa,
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
  }
}

/** A mini-dialogue, with an id like `it:dlg:massaua-porto`. */
export const italianDialogue = (key: string, title: string, f: { cefr: Cefr; summaryPt: string; topics: Topic[]; dialogue: Dialogue }): Sense => {
  const english = dialogue(key, title, f)
  return { ...english, id: `it:dlg:${italianSlug(key)}`, familyId: `it:fam:dlg:${italianSlug(key)}` }
}
