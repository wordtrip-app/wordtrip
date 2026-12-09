import type { GapSentence } from '../content/types.ts'
import { VERB_FORMS } from '../content/en/verbForms.ts'
import { formSlot } from './examples.ts'

// Singular or plural in a gap sentence. A card may only demand the plural ("friends") when the
// sentence makes the singular wrong: "my two ____", "these ____", "the ____ are…", "____ live
// here". When nothing in the sentence forces it ("I play soccer with my ____ on Fridays"), both
// forms are right, so the singular is accepted too (withNumberAccepted, applied to all content).

const NUMBER = /^(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|hundreds|thousand|thousands|million|millions|dozens|\d[\d,.]*)$/
/** Words right before the blank (up to three words back) that only go with a plural. */
const PLURAL_BEFORE = new Set(['these', 'those', 'many', 'several', 'few', 'fewer', 'both', 'all', 'various', 'numerous', 'multiple', 'most', 'some', 'lots', 'plenty', 'couple', 'pair'])
/** Verbs that agree only with a plural subject, right after the blank. */
const PLURAL_VERB = new Set(['are', 'were', 'have', 'do', "don't", "aren't", "weren't", "haven't"])
/** Base forms whose past is the same word ("hurt", "put"): they don't tell singular from plural. */
const BASE_IS_PAST = new Set(Object.entries(VERB_FORMS).filter(([base, f]) => f.past.split(' / ')[0] === base).map(([base]) => base))
const ADVERB = /^(always|never|often|usually|sometimes|also|still|all|both|really|only|even|rarely|already|just|\w+ly)$/
/** Words that open a noun phrase where a singular fits ("my ____", "the old ____", "any ____"). */
const DETERMINER = new Set(['a', 'an', 'the', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'this', 'that', 'each', 'every', 'any', 'no', 'one', 'another', 'whose', 'which', 'what', 'either', 'neither'])
/** Words that end the noun phrase on the left: after them, a bare singular noun is wrong ("She has green ____"). */
const PREPOSITION = new Set(['in', 'on', 'at', 'of', 'for', 'with', 'from', 'to', 'by', 'about', 'into', 'through', 'without', 'like', 'near', 'among', 'between', 'under', 'over', 'past', 'than', 'around', 'me', 'him', 'us', 'them'])
const VERB_FORM = new Set(['is', 'am', 'are', 'was', 'were', 'be', 'been', ...Object.entries(VERB_FORMS).flatMap(([base, f]) =>
  [base, f.thirdPerson, f.past, f.pastParticiple, f.ing].flatMap((form) => form.split(' / ').map((v) => v.split(' (')[0])))])
const isBoundary = (w: string | undefined) => w === undefined || PREPOSITION.has(w) || (VERB_FORM.has(w) && !DETERMINER.has(w))

/** Words that start another subject: a verb after them doesn't agree with the blank ("before you eat"). */
const NEW_SUBJECT = new Set(['i', 'you', 'he', 'she', 'it', 'we', 'they', 'before', 'after', 'when', 'if', 'because', 'while', 'that', 'who', 'which', 'so', 'until', 'to', 'and', 'or', 'but'])

const words = (s: string) => s.split(/\s+/).filter(Boolean)

/**
 * A count noun with nothing before it but adjectives ("We visit new ____", "Bats live in dark ____")
 * can't be singular. Only the two words before the blank are looked at; anything unclear says no.
 */
function bareNoun(before: string[]): boolean {
  const [w2, w1] = [before.at(-2), before.at(-1)]
  if (w1 !== undefined && DETERMINER.has(w1)) return false
  if (isBoundary(w1)) return true
  if (w2 !== undefined && (DETERMINER.has(w2) || w2.endsWith("'s"))) return false
  return isBoundary(w2)
}

/**
 * Whether the sentence only works with a plural in the blank. `massToo` is for words that can also
 * be a mass ("onion", "pepper" in food): for them a bare noun doesn't force the plural.
 */
export function pluralForced(text: string, massToo = false): boolean {
  const [rawBefore, rawAfter = ''] = text.toLowerCase().replace(/[’]/g, "'").split('____')
  const before = rawBefore.split(/[.;:!?"“”]/).at(-1)!
  const clauseAfter = rawAfter.split(/[.,;:!?"“”]/)[0]
  const left = words(before.replace(/[,()]/g, ' '))
  if (left.slice(-3).some((w) => NUMBER.test(w) || PLURAL_BEFORE.has(w))) return true
  if (!massToo && bareNoun(left)) return true
  // "There are ____", "Rio and Salvador are beautiful ____" (but "You are my best ____" is not).
  if (/\b(are|were)\b/.test(before) && !/\byou (are|were)\b/.test(before)) return true
  // "The ____ are narrow", "The ____ in the old town are narrow" (not "My ____ and I are").
  const after = words(clauseAfter.replace(/^\s*,/, ''))
  if (after[0] === 'and' || after[0] === 'or') return false
  if (after.some((w) => PLURAL_VERB.has(w))) return true
  // "____ sleep a lot", "The ____ at this hospital speak English": the first verb after the blank
  // agrees with it, and a bare base form only goes with a plural.
  const stop = after.findIndex((w) => NEW_SUBJECT.has(w))
  const verb = (stop < 0 ? after : after.slice(0, stop)).find((w) => VERB_FORM.has(w) && !ADVERB.test(w))
  if (verb && VERB_FORMS[verb] && !BASE_IS_PAST.has(verb)) return true
  // "Don't climb on the ____. They are wet."
  return /\b(they|them|themselves)\b/.test(rawAfter)
}

/**
 * The sentence as the card uses it: a plural answer of a noun that the sentence doesn't force also
 * accepts the singular. Sentences that already force it, or already accept it, stay the same.
 */
export function withNumberAccepted(lemma: string, example: GapSentence, massToo = false): GapSentence {
  const base = lemma.toLowerCase()
  if (base.includes(' ') || formSlot(base, example.answer) !== 'plural' || pluralForced(example.text, massToo)) return example
  if ((example.accepted ?? []).some((a) => a.toLowerCase() === base)) return example
  const singular = /^[A-Z]/.test(example.answer) ? base.charAt(0).toUpperCase() + base.slice(1) : base
  return { ...example, accepted: [...(example.accepted ?? []), singular] }
}
