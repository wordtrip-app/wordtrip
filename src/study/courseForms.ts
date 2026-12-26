import { frenchIpa } from '../content/fr/ipa.ts'
import * as fr from '../content/fr/forms.ts'
import { conjugate as conjugateFrench } from '../content/fr/verbs.ts'
import * as es from '../content/es/forms.ts'
import { spanishIpa } from '../content/es/ipa.ts'
import { conjugate as conjugateSpanish } from '../content/es/verbs.ts'
import * as it from '../content/it/forms.ts'
import { italianIpa } from '../content/it/ipa.ts'
import { conjugate as conjugateItalian } from '../content/it/verbs.ts'
import type { Accent } from '../db/db.ts'
import { byLanguage } from '../language.ts'

// The words of the other languages change much more than the English ones (persons, tenses, gender),
// so each of these courses has its own rules for the forms (es/forms.ts, fr/forms.ts, it/forms.ts). This is what
// the cards, the answers and the tips ask of them, whatever the language.

export type CourseSlot = es.SpanishSlot | fr.FrenchSlot | it.ItalianSlot

export interface CourseForms {
  /** Which form of the lemma the answer is; null when it is the lemma itself or another word. */
  slotOf: (lemma: string, answer: string) => CourseSlot | null
  /** Another word in the same form; null when it has none. */
  inSlot: (word: string, slot: CourseSlot | null) => string | null
  /** The form in Portuguese: "Presente, com je". */
  slotText: (slot: CourseSlot | null) => string
  isVerbForm: (word: string) => boolean
  isVerb: (lemma: string) => boolean
  /** Words never offered as a wrong option for another one. */
  functionWords: Set<string>
  ipa: (text: string, accent: Accent, verb?: boolean) => string
}

const spanish: CourseForms = {
  slotOf: es.spanishSlot,
  inSlot: (word, slot) => es.inSpanishSlot(word, slot as es.SpanishSlot | null),
  slotText: (slot) => es.slotText(slot as es.SpanishSlot | null),
  isVerbForm: es.isSpanishVerbForm,
  isVerb: (lemma) => conjugateSpanish(lemma) !== null,
  functionWords: es.FUNCTION_WORDS,
  ipa: (text, accent) => spanishIpa(text, accent === 'US' ? 'latin' : 'spain'),
}

const french: CourseForms = {
  slotOf: fr.frenchSlot,
  inSlot: (word, slot) => fr.inFrenchSlot(word, slot as fr.FrenchSlot | null),
  slotText: (slot) => fr.slotText(slot as fr.FrenchSlot | null),
  isVerbForm: fr.isFrenchVerbForm,
  isVerb: (lemma) => conjugateFrench(lemma) !== null,
  functionWords: fr.FUNCTION_WORDS,
  ipa: (text, accent, verb) => frenchIpa(text, accent === 'US' ? 'france' : 'quebec', verb),
}

const italian: CourseForms = {
  slotOf: it.italianSlot,
  inSlot: (word, slot) => it.inItalianSlot(word, slot as it.ItalianSlot | null),
  slotText: (slot) => it.slotText(slot as it.ItalianSlot | null),
  isVerbForm: it.isItalianVerbForm,
  isVerb: (lemma) => conjugateItalian(lemma) !== null,
  functionWords: it.FUNCTION_WORDS,
  ipa: italianIpa,
}

/** The forms of the course in use; null in English, whose few forms live in examples.ts. */
export const COURSE_FORMS = byLanguage<CourseForms | null>({ en: null, es: spanish, fr: french, it: italian })

export const isCourseSlot = (slot: string): slot is CourseSlot => /^(?:es|fr|it):/.test(slot)
/** Whether a form is one of a verb (person, tense), not of an adjective or a noun. */
export const isVerbSlot = (slot: CourseSlot | null): boolean => /^(?:es|fr|it):v:/.test(slot ?? '')
