import type { GapSentence } from '../content/types.ts'
import { COURSE_FORMS, isVerbSlot, type CourseSlot } from '../study/courseForms.ts'
import { formSlot } from '../study/examples.ts'
import type { ErrorKind } from '../study/errorKind.ts'

// The other side of a form mistake, for the mixed rounds of the 🩺 Reforço (ownSentences.ts): which
// other forms of a card make a fair pair with the missed one, what the round is called, and what in
// the sentence says which form it needs ("Every" asks for the singular).

/** The question each round asks, as its title. */
export const CONTRAST_TITLE: Partial<Record<ErrorKind, string>> = {
  'third-person': 'Com -s ou sem -s?', 'extra-s': 'Com -s ou sem -s?',
  plural: 'Singular ou plural?', singular: 'Singular ou plural?',
  agreement: 'Qual forma combina?',
}
export const contrastTitle = (kind: ErrorKind) => CONTRAST_TITLE[kind] ?? 'Qual é a forma certa?'

/** Kinds that mix tenses: "The bank ____ the sale" takes more than one, so the translation comes first. */
export const NEEDS_TRANSLATION: ErrorKind[] = ['past', 'irregular-past', 'participle', 'ing', 'base-form', 'conjugation']

/** The kinds about nouns; the other English ones are about verbs. */
const isNounKind = (kind: ErrorKind) => kind === 'plural' || kind === 'singular'

/** Whether a sense can train a kind: "drink" is a noun in one card and a verb in another. */
export const fitsKind = (kind: ErrorKind, pos?: string) => !!COURSE_FORMS || !pos || (isNounKind(kind) ? pos === 'noun' : /verb$/.test(pos) && pos !== 'adverb')

/** The form of a card's answer, as the noun or the verb the kind is about. */
export const slotFor = (kind: ErrorKind, lemma: string, answer: string) => formSlot(lemma, answer, isNounKind(kind))

/** Whether another sentence of the card (one not in the missed form) belongs in the round. */
export function contrasts(kind: ErrorKind, lemma: string, answer: string): boolean {
  const base = answer.toLowerCase() === lemma
  const slot = slotFor(kind, lemma, answer)
  switch (kind) {
    case 'third-person': return base
    case 'extra-s': return slot === 'thirdPerson'
    case 'plural': return base
    case 'singular': return slot === 'plural'
    // An answer that is neither the lemma nor one of its forms is another word: nothing to compare.
    default: return base || slot !== null
  }
}

const PEOPLE_ONE = /^(he|she|it)$/i
const PRONOUN_MANY = /^(I|you|we|they)$/i
const ADVERB = '(?: (?:usually|often|always|never|sometimes|also|really|still|rarely|only|just))?'
const SUBJECT = new RegExp(`(?:^|[.!?,] )((?:(?:My|The|This|That|These|Those|Our|Your|His|Her|Their) )?[A-Za-z]+)${ADVERB} ____`)
const HELPERS = "do|does|did|can|could|will|would|should|must|may|might|don't|doesn't|didn't|can't|couldn't|won't|wouldn't|shouldn't"
const AFTER_HELPER = new RegExp(`\\b(${HELPERS}|to|let's|\\w+'ll)${ADVERB} ____`, 'i')
const QUESTION = new RegExp(`\\b(${HELPERS}) (?:\\w+ ){1,3}____[^.!]*\\?`, 'i')

interface Why { cue?: string; /** Empty: better to say nothing than the rule of the topic. */ note?: string }

/** Why the verb has -s or not: a helper before it, or who does the action. */
function whyVerb(text: string, third: boolean): Why {
  const helper = AFTER_HELPER.exec(text) ?? QUESTION.exec(text)
  if (helper) return third ? {} : { cue: helper[1], note: `A pista é "${helper[1].toLowerCase()}": com ele, o verbo fica sem -s.` }
  const subject = SUBJECT.exec(text)?.[1]
  if (!subject || /^(please|and|but|or|so|then|who|that|which)$/i.test(subject)) return {}
  if (PEOPLE_ONE.test(subject)) return third ? { cue: subject, note: `A pista é "${subject}": com he, she, it, o verbo ganha -s.` } : {}
  if (PRONOUN_MANY.test(subject)) return third ? {} : { cue: subject, note: `A pista é "${subject}": com I, you, we, they, o verbo fica sem -s.` }
  // "My dog", "The bus", "Paulo": the subject the learner has to turn into he, she, it or they.
  return third
    ? { cue: subject, note: `"${subject}" é um só (he, she ou it): o verbo ganha -s.` }
    : / /.test(subject) ? { cue: subject, note: `"${subject}" são vários (they): o verbo fica sem -s.` } : {}
}

const ONE = /\b(a|an|one|this|that|each|every|another)(?: (?!of\b|is\b|was\b|few\b|couple\b)[a-z-]+)? ____/i
const MANY = /\b(two|three|four|five|six|seven|eight|nine|ten|twenty|many|few|several|both|these|those|some|all)(?: (?!of\b|are\b|were\b)[a-z-]+)? ____/i
const VERB_ONE = /____ (is|was|has)\b/
const VERB_MANY = /____ (are|were|have)\b/

/** Why the noun is singular or plural: the word before it, or the verb after it. */
function whyNoun(text: string, many: boolean): Why {
  const word = (many ? MANY : ONE).exec(text)?.[1]
  const number = many ? 'plural' : 'singular'
  if (word) return { cue: word, note: `A pista é "${word.toLowerCase()}": pede o ${number}.` }
  const verb = (many ? VERB_MANY : VERB_ONE).exec(text)?.[1]
  return verb ? { cue: verb, note: `A pista é o verbo "${verb}": ele pede o ${number}.` } : {}
}

const TENSE: Record<string, string> = {
  thirdPerson: 'presente com he, she ou it', past: 'passado', pastParticiple: 'particípio', ing: 'forma com -ing', base: 'forma base',
}

/** The tense or the gender of a form in the other courses. The person stays out: "entre" is je and il. */
function courseNote(slot: CourseSlot | null, lemma: string, { text, answer }: Pick<GapSentence, 'text' | 'answer'>): string {
  if (!slot) return `Nesta frase: ${COURSE_FORMS!.isVerb(lemma.split(' ')[0]) ? 'infinitivo' : 'a palavra como está no dicionário'}.`
  // "¡____ de tus días!": an order often looks like the present, so the form is not named.
  if (isVerbSlot(slot) && /^\W*____/.test(text) && answer[0] !== answer[0].toLowerCase()) return ''
  const name = COURSE_FORMS!.slotText(slot).split(', com ')[0]
  return `Nesta frase: ${name.charAt(0).toLowerCase()}${name.slice(1)}.`
}

/** What in a card sentence asks for its form; nothing when no clear clue is found (the topic's rule is shown). */
export function whyThisForm(kind: ErrorKind, lemma: string, example: Pick<GapSentence, 'text' | 'answer'>): Why {
  const slot = slotFor(kind, lemma, example.answer)
  if (COURSE_FORMS) {
    return { note: courseNote(slot as CourseSlot | null, lemma, example) }
  }
  const text = example.text.replace(/’/g, "'")
  switch (kind) {
    case 'third-person': case 'extra-s': return whyVerb(text, slot === 'thirdPerson')
    case 'plural': case 'singular': return whyNoun(text, slot === 'plural')
    default: return { note: `Nesta frase: ${TENSE[slot ?? 'base']} (${example.answer.toLowerCase()}).` }
  }
}
