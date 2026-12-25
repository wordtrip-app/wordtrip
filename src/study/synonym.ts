import type { Sense } from '../content/types.ts'
import { VERB_FORMS } from '../content/en/verbForms.ts'
import { guessVerbForms } from '../explorer/skeleton.ts'
import { canonical } from './answer.ts'
import { isCourseSlot } from './courseForms.ts'
import { formSlot, inSlot, type Slot } from './examples.ts'

// A synonym typed in a lesson ("client" on the card of "customer"): not the word the card teaches,
// but not a mistake either, so it counts as "Difícil". Exams still ask for the card's word.

/** The synonym in the form the sentence asks for ("clients" where the answer is "customers"). */
function inForm(synonym: string, slot: Slot): string[] {
  if (isCourseSlot(slot)) return [inSlot(synonym, slot) ?? synonym]
  if (slot === 'plural') return [inSlot(synonym, 'plural')!]
  const forms = VERB_FORMS[synonym] ? undefined : guessVerbForms(synonym)
  return [inSlot(synonym, slot) ?? forms![slot]]
}

/** Whether a wrong answer is one of the synonyms on the card, as it is there or in the sentence's form. */
export function isCardSynonym(sense: Pick<Sense, 'lemma' | 'pos' | 'synonyms'>, typedRaw: string, expected: string): boolean {
  const typed = canonical(typedRaw)
  if (!typed) return false
  const lemma = sense.lemma.toLowerCase()
  const answer = canonical(expected)
  const slot = formSlot(lemma, answer)
  // "answers" is a verb form and a plural: the card's class decides.
  const slots: Slot[] = slot === null ? [] : sense.pos === 'noun' && !isCourseSlot(slot) ? ['plural']
    // Regular verbs have one form for the past and the participle; the synonym may have two (saw/seen).
    : slot === 'past' && VERB_FORMS[lemma]?.pastParticiple === VERB_FORMS[lemma]?.past ? ['past', 'pastParticiple']
      : [slot]
  return sense.synonyms.some((raw) => {
    const synonym = raw.toLowerCase()
    return [synonym, ...slots.flatMap((s) => inForm(synonym, s))].some((form) => canonical(form) === typed)
  })
}
