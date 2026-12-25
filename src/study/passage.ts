import type { Passage, PassageBlank } from '../content/types.ts'
import { checkBest, levenshtein, type AnswerCheck } from './answer.ts'
import type { AutoGrade } from './autoGrade.ts'

// Bible passage cards (shop packs Bíblia 1 to 5): the text with up to two numbered blanks, the
// options of one blank at a time and the mini-boss question that also asks the reference.
// Kept free of React so it is easy to test.

/** A piece of the passage: plain text, or the blank with that index in `passage.blanks`. */
export type PassagePiece = { text: string } | { blank: number }

// A whole word, not part of another one ("rest" in "restores", "vid" in "vida"), accents included.
const wordAt = (answer: string) => new RegExp(`(?<![\\p{L}\\d_-])${answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\d_-])`, 'u')

/** Where each blank sits in the text: the first time its word appears, in reading order. */
export function blankStarts(p: Passage): number[] {
  return p.blanks.map((b) => p.text.search(wordAt(b.answer)))
}

/** The passage cut into text and blanks, in reading order. */
export function passagePieces(p: Passage): PassagePiece[] {
  const spots = p.blanks
    .map((b, i) => ({ i, start: p.text.search(wordAt(b.answer)), length: b.answer.length }))
    .filter((s) => s.start >= 0)
    .sort((a, b) => a.start - b.start)
  const pieces: PassagePiece[] = []
  let at = 0
  for (const s of spots) {
    if (s.start > at) pieces.push({ text: p.text.slice(at, s.start) })
    pieces.push({ blank: s.i })
    at = s.start + s.length
  }
  if (at < p.text.length) pieces.push({ text: p.text.slice(at) })
  return pieces
}

/** The passage with one blank left open (`____`) and the others filled in: a word card's sentence. */
export function sentenceWithBlank(p: Passage, open: number): string {
  return passagePieces(p).map((piece) => ('text' in piece ? piece.text : piece.blank === open ? '____' : p.blanks[piece.blank].answer)).join('')
}

/** The sentence of the passage a word is in (saved in the Diário with it), or the whole text. */
export function sentenceOf(text: string, word: string): string {
  const whole = new RegExp(`(?<![\\p{L}'’-])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}'’-])`, 'iu')
  return text.split(/(?<=[.!?;])\s+/).find((s) => whole.test(s)) ?? text
}

/** How a word ends, so the wrong options come in the same shape (-s, -ed, -ing, -ly or plain). */
function shape(word: string): string {
  const w = word.toLowerCase()
  if (w.includes(' ') || w.includes('-')) return 'multi'
  if (w.endsWith('ing')) return 'ing'
  if (w.endsWith('ed')) return 'ed'
  if (w.endsWith('ly')) return 'ly'
  if (w.endsWith('s') && !w.endsWith('ss')) return 's'
  return 'plain'
}

const sameCase = (word: string, like: string) =>
  like[0] && like[0] !== like[0].toLowerCase() ? word[0].toUpperCase() + word.slice(1) : word.toLowerCase()

/**
 * The 4 options of a blank: its word and 3 others from the Bible packs, of the same shape when
 * there are enough and with the closest spelling, written with the same capital letter. Shuffled.
 */
export function blankOptions(blank: PassageBlank, pool: string[], random = Math.random): string[] {
  const right = blank.answer.toLowerCase()
  const others = [...new Set(pool.map((w) => w.toLowerCase()))].filter((w) => w !== right)
  const same = others.filter((w) => shape(w) === shape(right))
  // The closest spellings first (perish → parish, punish), drawn from the 8 closest so they vary.
  const close = (same.length >= 3 ? same : others).sort((a, b) => levenshtein(a, right) - levenshtein(b, right)).slice(0, 8)
  const wrong = close.sort(() => random() - 0.5).slice(0, 3).map((w) => sameCase(w, blank.answer))
  return [blank.answer, ...wrong].sort(() => random() - 0.5)
}

/** Checks one blank: a typed word follows the app's usual check (any letter case); a chosen option must be the word. */
export function checkBlank(blank: PassageBlank, given: string, typed: boolean): AnswerCheck {
  if (!typed) return given === blank.answer ? 'correct' : 'wrong'
  return checkBest(given, [blank.answer])
}

/** The 4 references of the mini-boss question: the right one and 3 others from the pack. */
export function referenceOptions(reference: string, pool: string[], random = Math.random): string[] {
  const wrong = [...new Set(pool)].filter((r) => r !== reference).sort(() => random() - 0.5).slice(0, 3)
  return [reference, ...wrong].sort(() => random() - 0.5)
}

/** The card counts as right only with every blank right (typos count as right). */
export const allRight = (checks: (AnswerCheck | null)[]) => checks.length > 0 && checks.every((c) => c !== null && c !== 'wrong')

const WORST_LAST: AutoGrade[] = ['superEasy', 'easy', 'good', 'hard', 'again']

/** The card's grade is the grade of its worst blank. */
export const worstGrade = (grades: AutoGrade[]): AutoGrade =>
  grades.reduce((worst, g) => (WORST_LAST.indexOf(g) > WORST_LAST.indexOf(worst) ? g : worst), 'superEasy')

/** The blanks in reading order (blank "1" first), as indexes of `passage.blanks`. */
export const blankOrder = (p: Passage): number[] => passagePieces(p).flatMap((piece) => ('blank' in piece ? [piece.blank] : []))

/** The next blank still empty after `active`, if any. */
export const nextEmptyBlank = (p: Passage, values: string[], active: number): number | undefined =>
  blankOrder(p).find((b) => b !== active && !values[b].trim())

/** The blank numbers (1, 2, in reading order) of each blank in `passage.blanks`. */
export function blankNumbers(p: Passage): number[] {
  const order = blankOrder(p)
  return p.blanks.map((_, i) => order.indexOf(i) + 1)
}

/** The passage read aloud before answering: each blank is a short pause, so the audio gives nothing away. */
export function textWithPauses(p: Passage): string {
  return passagePieces(p).map((piece) => ('text' in piece ? piece.text : '…')).join('')
}

const SUPERSCRIPT = ['', '¹', '²', '³']

/**
 * The Portuguese translation while the card is still open: the words that translate each blank are
 * left out, with the blank's number ("para que não ____¹"), so it never gives the answers away.
 */
export function ptWithBlanks(p: Passage, pt = p.pt): string {
  const numbers = blankNumbers(p)
  return p.blanks.reduce((text, blank, i) => (blank.ptWords
    ? text.replace(new RegExp(`(?<![\\p{L}-])(?:${blank.ptWords})(?![\\p{L}-])`, 'giu'), `____${SUPERSCRIPT[numbers[i]]}`)
    : text), pt)
}

/** One verse of a passage: its number, its text cut at the blanks and its translation. */
export interface PassageVerse { number: number; pieces: PassagePiece[]; pt: string }

/** The verse numbers of a reference: "Psalm 23:1-4" → 1, 2, 3, 4; "Exodus 20:3, 12-15" → 3, 12, 13, 14, 15. */
export function verseNumbers(reference: string): number[] {
  return reference.slice(reference.lastIndexOf(':') + 1).split(',').flatMap((part) => {
    const [first, last = first] = part.split('-').map(Number)
    return Array.from({ length: last - first + 1 }, (_, i) => first + i)
  })
}

/** Cuts a text where each of the `starts` begins, in order. */
function cutAt(text: string, starts: string[]): string[] {
  const cuts: number[] = [0]
  for (const s of starts) {
    const at = text.indexOf(s, cuts[cuts.length - 1] + 1)
    if (at > 0) cuts.push(at)
  }
  return cuts.map((from, i) => text.slice(from, cuts[i + 1]))
}

/** The passage verse by verse, each one with its translation, so they can be shown line by line. */
export function passageVerses(p: Passage): PassageVerse[] {
  const [starts, ptStarts] = p.verseStarts ?? [[], []]
  const numbers = verseNumbers(p.reference)
  const pts = cutAt(p.pt, ptStarts)
  const pieces = passagePieces(p)
  return cutAt(p.text, starts).map((verse, i) => {
    // Takes from the pieces of the whole passage as many letters as this verse has.
    let left = verse.length
    const own: PassagePiece[] = []
    while (left > 0 && pieces.length > 0) {
      const piece = pieces[0]
      if ('blank' in piece) {
        left -= p.blanks[piece.blank].answer.length
        own.push(pieces.shift()!)
      } else if (piece.text.length <= left) {
        left -= piece.text.length
        own.push(pieces.shift()!)
      } else {
        own.push({ text: piece.text.slice(0, left) })
        pieces[0] = { text: piece.text.slice(left) }
        left = 0
      }
    }
    return { number: numbers[i], pieces: own, pt: (pts[i] ?? '').trim() }
  })
}
