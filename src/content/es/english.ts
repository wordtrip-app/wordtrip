import { ENGLISH_IPA as FRENCH_CARDS } from '../fr/englishIpa.ts'
import { ENGLISH_IPA as ITALIAN_CARDS } from '../it/englishIpa.ts'
import { ENGLISH_IPA } from './englishIpa.ts'

// The English word on a Spanish, French or Italian card ("to say, to tell", "you (formal)"): what to show, say and transcribe.

/** The words to pronounce, without the notes in parentheses: "you (formal)" → ["you"]. */
export const englishParts = (english: string): string[] =>
  english.replace(/\([^)]*\)/g, '').split(/[,;]/).map((p) => p.trim()).filter(Boolean)

/** Its American IPA, one per word: "to say, to tell" → "seɪ, tel". */
export const englishIpa = (english: string): string => englishParts(english).map((part) => ENGLISH_IPA[part] ?? FRENCH_CARDS[part] ?? ITALIAN_CARDS[part] ?? '').filter(Boolean).join(', ')
