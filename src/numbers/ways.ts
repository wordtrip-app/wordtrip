import { byLanguage } from '../language.ts'

// An answer can list several ways of saying it: "seven fifteen, or a quarter past seven" in
// English, "las siete quince, o las siete y cuarto" in Spanish,
// "sept heures quinze, ou sept heures et quart" in French, "le sette e quindici, o le sette e un quarto" in Italian.

/** The word that joins the ways, read aloud between them. */
export const WAY_WORD = byLanguage({ en: 'or', es: 'o', fr: 'ou', it: 'o' })
const SEPARATOR = `, ${WAY_WORD} `

export const waysOf = (words: string): string[] => words.split(SEPARATOR)
export const joinWays = (...ways: string[]): string => ways.join(SEPARATOR)
/** The first way of saying an item ("twelve hundred, or one thousand two hundred" → "twelve hundred"). */
export const mainWords = (words: string): string => waysOf(words)[0]

const RESULT = byLanguage({ en: / is [^,]+$/, es: / (?:es|son) [^,]+$/, fr: / égale [^,]+$/, it: / fa [^,]+$/ })
/** A sum in words without its result: "two plus two is four" → "two plus two". */
export const withoutResult = (words: string): string => words.replace(RESULT, '')
