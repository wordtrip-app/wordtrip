import { SENTENCES_A1 } from './sentencesA1.ts'
import { SENTENCES_A2 } from './sentencesA2.ts'

/** The letters of the tenses in examples/helpers.ts; without one, the sentence keeps the tense of the one it replaces. */
type TenseLetter = 'p' | 'c' | 's' | 'r' | 'f' | 'i' | 'm'

/** By sense id (without `en:`) and position: the sentence with its blank, the answer, the Portuguese and the tense. */
export type TripSentences = Record<string, Record<number, [text: string, answer: string, pt: string, tense?: TenseLetter]>>

export const SENTENCES: TripSentences = { ...SENTENCES_A1, ...SENTENCES_A2 }
