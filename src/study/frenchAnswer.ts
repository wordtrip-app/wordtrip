import { ELIDED } from '../content/fr/elision.ts'
import { isFrenchVerbForm, isNoun, withoutArticle } from '../content/fr/forms.ts'
import type { AnswerCheck } from './answer.ts'

// How a typed French answer is checked. What only the spelling gets wrong passes as "Quase": an
// accent, the ç, a hyphen, je where j' was asked. What makes another word or another form of the
// verb is a mistake, and so is the wrong article (le maison).

/** Without accents and the cedilla; œ is already oe (canonicalFrench). */
export const plainFrench = (w: string) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** The answer in one standard form: cœur and coeur, j' ai and j'ai are the same. */
export const canonicalFrench = (text: string) => text.replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/' /g, "'")

/** Words that become another word with an accent more or less: typed in place of its pair, they are a mistake. */
const ACCENT_PAIRS = new Set([
  'a', 'à', 'ou', 'où', 'la', 'là', 'sur', 'sûr', 'sure', 'sûre', 'du', 'dû', 'des', 'dès', 'notre', 'nôtre', 'votre', 'vôtre', 'mur', 'mûr', 'mure', 'mûre', 'murs', 'mûrs',
  'cote', 'côte', 'côté', 'cotes', 'côtes', 'côtés', 'tache', 'tâche', 'taches', 'tâches', 'jeune', 'jeûne', 'jeunes', 'jeûnes', 'marche', 'marché', 'marches', 'marchés',
  'pêche', 'péché', 'pêcher', 'pécher', 'pêcheur', 'pécheur', 'mais', 'maïs', 'sale', 'salé', 'sales', 'salés', 'pate', 'pâte', 'pâté', 'pâtes', 'pâtés', 'cure', 'curé', 'gène', 'gêne', 'cru', 'crû',
  'entre', 'entré', 'passe', 'passé', 'prêt', 'pré', 'forme', 'formé', 'interne', 'interné',
])

/** The same letters with other accents, unless both are real words or real forms (parle, parlé). */
const accentSlip = (typed: string, expected: string) =>
  plainFrench(typed) === plainFrench(expected) && !(ACCENT_PAIRS.has(typed) && ACCENT_PAIRS.has(expected)) && !(isFrenchVerbForm(typed) && isFrenchVerbForm(expected))

/** A hyphen or an inner apostrophe left out or put in: grand mère, aujourdhui. */
const joins = (w: string) => w.replace(/[-']/g, ' ').replace(/\s+/g, ' ').trim()
const joinSlip = (typed: string, expected: string) =>
  joins(plainFrench(typed)) === joins(plainFrench(expected)) || plainFrench(typed) === plainFrench(expected).replace(/[-']/g, '')

/** je where the sentence asks for j', and the other way around. */
const elisionSlip = (typed: string, expected: string) => !!ELIDED[expected]?.includes(typed) || !!ELIDED[typed]?.includes(expected)

/** Both answers in their standard form (answer.ts, canonical). */
export function checkFrench(typed: string, expected: string): AnswerCheck {
  if (typed === expected) return 'correct'
  // j without its apostrophe: the letter is right.
  if (expected.endsWith("'") && `${typed}'` === expected) return 'correct'
  if (elisionSlip(typed, expected)) return 'typo'
  const noun = isNoun(expected) ? withoutArticle(typed) : null
  if (noun) return noun.fits ? checkFrench(noun.word, expected) : 'wrong'
  const [tw, ew] = [typed.split(' '), expected.split(' ')]
  if (tw.length === ew.length && tw.every((w, i) => w === ew[i] || accentSlip(w, ew[i]))) return 'typo'
  return /[-']./.test(expected) && joinSlip(typed, expected) ? 'typo' : 'wrong'
}

/** The noun is right and its article is not (le maison), for the tip and the kind of error. */
export function wrongArticle(typed: string, expected: string): boolean {
  const noun = isNoun(expected) ? withoutArticle(typed) : null
  return !!noun && !noun.fits && noun.word === expected
}
