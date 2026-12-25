import { isSpanish } from '../language.ts'

// An answer can list several ways of saying it: "seven fifteen, or a quarter past seven" in
// English, "las siete quince, o las siete y cuarto" in Spanish.

/** The word that joins the ways, read aloud between them. */
export const WAY_WORD = isSpanish ? 'o' : 'or'
const SEPARATOR = `, ${WAY_WORD} `

export const waysOf = (words: string): string[] => words.split(SEPARATOR)
export const joinWays = (...ways: string[]): string => ways.join(SEPARATOR)
/** The first way of saying an item ("twelve hundred, or one thousand two hundred" → "twelve hundred"). */
export const mainWords = (words: string): string => waysOf(words)[0]

const RESULT = isSpanish ? / (?:es|son) [^,]+$/ : / is [^,]+$/
/** A sum in words without its result: "two plus two is four" → "two plus two". */
export const withoutResult = (words: string): string => words.replace(RESULT, '')
