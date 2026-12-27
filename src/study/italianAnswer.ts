import { ELIDED } from '../content/it/elision.ts'
import { isItalianVerbForm, isNoun, withoutArticle } from '../content/it/forms.ts'
import type { AnswerCheck } from './answer.ts'

// How a typed Italian answer is checked. What only the spelling gets wrong passes as "Quase": an
// accent, a forgotten double letter, lo where l' was asked. What makes another word (casa, cassa) or
// another form of the verb is a mistake, and so is an article of the other gender (il casa).

/** Without the accents: città → citta. */
export const plainItalian = (w: string) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** The answer in one standard form: l' amico and l'amico are the same. */
export const canonicalItalian = (text: string) => text.replace(/' /g, "'")

/** Words that become another word with an accent more or less. */
const ACCENT_PAIRS = new Set([
  'e', 'è', 'la', 'là', 'li', 'lì', 'ne', 'né', 'se', 'sé', 'si', 'sì', 'da', 'dà', 'di', 'dì', 'te', 'tè', 'pero', 'però', 'papa', 'papà', 'meta', 'metà', 'faro', 'farò', 'casino', 'casinò',
  'sara', 'sarà', 'verso', 'versò', 'ancora', 'àncora', 'principi', 'prìncipi',
])

/** Real words that a forgotten double letter turns another word into: casa (cassa), nono (nonno). */
const ONE_LETTER_WORDS = new Set([
  'nono', 'nona', 'casa', 'case', 'caro', 'cara', 'cari', 'care', 'capello', 'capelli', 'pala', 'pale', 'sete', 'note', 'copia', 'copie', 'pena', 'pene', 'fato', 'fati', 'tuta', 'tute',
  'rosa', 'rose', 'moto', 'camino', 'sono', 'cane', 'cani', 'polo', 'poli', 'velo', 'beve', 'eco', 'lego', 'mese', 'mesi', 'cade', 'dona', 'doni', 'coro', 'cori', 'sera', 'vale', 'tono', 'toni', 'fumo',
  'coma', 'ala', 'ali', 'cola', 'rito', 'dita', 'mola', 'sano', 'regia', 'bara', 'bare', 'baro', 'vene', 'vano', 'vani', 'topo', 'tori', 'toro', 'gala', 'pacato', 'steso',
  'tura', 'bruto', 'bruti', 'bruta', 'scopo', 'pani', 'papa', 'mica', 'speso', 'basi', 'mete', 'nota', 'noti', 'ani', 'ano', 'soma', 'some', 'molo', 'alla',
  'stela', 'tufo', 'feta', 'oso', 'osa', 'osi', 'loto', 'fata',
  'vile', 'vili', 'dote', 'doti', 'rota', 'taco', 'acceso', 'accesa', 'accesi', 'accese', 'casata', 'casate', 'tese',
  'canone', 'canoni', 'corali', 'anelo', 'aneli', 'grafia', 'patina', 'patinare', 'patinato',
  'aringa', 'aringhe', 'colare', 'molare', 'poro', 'compresa', 'latina', 'lesa', 'calo', 'cali', 'risa',
])

/** The accent is missing, wrong or typed as an apostrophe (citta'), unless that makes another real word or form (parlo, parlò). */
function accentSlip(typed: string, expected: string): boolean {
  if (typed.endsWith("'") && plainItalian(expected) === typed.slice(0, -1)) return true
  return plainItalian(typed) === plainItalian(expected) && !(ACCENT_PAIRS.has(typed) && ACCENT_PAIRS.has(expected)) && !(isItalianVerbForm(typed) && isItalianVerbForm(expected))
}

/** A double letter typed once (matina, aqua), unless that makes another word (nono) or another form of a verb (vedremo). */
function doubleSlip(typed: string, expected: string): boolean {
  if (typed.length >= expected.length || !/^[\p{L}]+$/u.test(expected)) return false
  const oneOrTwo = new RegExp(`^${expected.replace(/(\p{L})\1/gu, '$1$1?').replace(/cq/g, 'c?q')}$`)
  return oneOrTwo.test(typed) && !ONE_LETTER_WORDS.has(typed) && !isNoun(typed) && !(isItalianVerbForm(typed) && isItalianVerbForm(expected))
}

/** po, pò for po'; va for va': only the apostrophe is missing. */
const apostropheSlip = (typed: string, expected: string) => expected.endsWith("'") && plainItalian(typed) === expected.slice(0, -1)

/** lo where the sentence asks for l', dove for dov', and the other way around. */
const elisionSlip = (typed: string, expected: string) => !!ELIDED[expected]?.includes(typed) || !!ELIDED[typed]?.includes(expected)

const wordSlip = (typed: string, expected: string) =>
  typed === expected || accentSlip(typed, expected) || doubleSlip(typed, expected) || apostropheSlip(typed, expected) || elisionSlip(typed, expected)

/** Both answers in their standard form (answer.ts, canonical). */
export function checkItalian(typed: string, expected: string): AnswerCheck {
  if (typed === expected) return 'correct'
  // l without its apostrophe: the letter is right.
  if (Object.hasOwn(ELIDED, expected) && `${typed}'` === expected) return 'correct'
  const noun = isNoun(expected) ? withoutArticle(typed) : null
  if (noun) {
    const check = checkItalian(noun.word, expected)
    return noun.fits === 'gender' ? 'wrong' : noun.fits === 'form' && check === 'correct' ? 'typo' : check
  }
  const [tw, ew] = [typed.split(' '), expected.split(' ')]
  return tw.length === ew.length && tw.every((w, i) => wordSlip(w, ew[i])) ? 'typo' : 'wrong'
}

/** How the article typed before the right noun fails: of the other gender (il casa) or in the wrong form (il studente). */
export function wrongArticle(typed: string, expected: string): 'gender' | 'form' | null {
  const noun = isNoun(expected) ? withoutArticle(typed) : null
  return noun && noun.fits !== 'right' && noun.word === expected ? noun.fits : null
}
