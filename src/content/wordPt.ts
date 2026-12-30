import { frenchDictionary } from '../dictionary/french.ts'
import { italianDictionary } from '../dictionary/italian.ts'
import { spanishDictionary } from '../dictionary/spanish.ts'
import { byLanguage } from '../language.ts'
import { americanSpelling, bothSpellings } from './en/britishSpelling.ts'
import { SYNONYM_PT } from './en/synonymPt.ts'
import { allSenses, packs } from './index.ts'
import type { PartOfSpeech, Sense } from './types.ts'

let byLemma: Map<string, Sense[]> | undefined
const lemmaIndex = () => {
  if (!byLemma) {
    byLemma = new Map()
    for (const s of [...allSenses(), ...packs.flatMap((p) => p.senses)]) {
      if (s.kind) continue
      const key = s.lemma.toLowerCase()
      byLemma.set(key, [...(byLemma.get(key) ?? []), s])
    }
  }
  return byLemma
}

/** Portuguese for a synonym or antonym shown on a card: its own card's translation when it is a
 * word of the content (same part of speech first), otherwise the hand-written table (English) or
 * the offline dictionary (Spanish and French; the cards of the French course bring theirs written, `relatedPt`). */
export function synonymPt(word: string, pos: PartOfSpeech): string | undefined {
  const senses = bothSpellings(word.toLowerCase()).map((w) => lemmaIndex().get(w)).find((found) => found?.length)
  if (senses?.length) return (senses.find((s) => s.pos === pos) ?? senses[0]).translationPt
  return byLanguage<() => string | undefined>({ en: () => SYNONYM_PT[word] ?? SYNONYM_PT[americanSpelling(word)], es: () => spanishDictionary().translation(word.toLowerCase()), fr: () => frenchDictionary().translation(word.toLowerCase()), it: () => italianDictionary().translation(word.toLowerCase()) })()
}
