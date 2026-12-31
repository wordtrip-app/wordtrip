import { allSenses } from '../content/index.ts'
import type { GapSentence } from '../content/types.ts'
import { wordPattern } from '../dictionary/lemmatize.ts'
import { makeGap } from './explorer.ts'

// "↻ Frase do app" of the card's skeleton: sentences of the app's own cards that use a word, even
// when the word has no card of its own.

/** At most this many to go through. */
const MOST = 12

interface AppSentence { text: string; pt: string }

let index: { sentences: AppSentence[]; byWord: Map<string, number[]> } | null = null

/** Every example of the course, and which ones have each word (built once, on the first use). */
function sentenceIndex() {
  if (index) return index
  const sentences: AppSentence[] = []
  const byWord = new Map<string, number[]>()
  const seen = new Set<string>()
  for (const sense of allSenses()) {
    for (const example of sense.examples) {
      const text = fill(example)
      if (seen.has(text)) continue
      seen.add(text)
      const at = sentences.push({ text, pt: example.pt ?? '' }) - 1
      for (const word of new Set(text.toLowerCase().match(wordPattern()) ?? [])) {
        const list = byWord.get(word)
        if (list) list.push(at)
        else byWord.set(word, [at])
      }
    }
  }
  index = { sentences, byWord }
  return index
}

const fill = (e: GapSentence) => e.text.replace('____', e.answer)

/** The app's sentences with a word (in any of its forms) or an expression, the shortest first. */
export function appSentences(lemma: string): AppSentence[] {
  const target = lemma.trim().toLowerCase()
  if (target.length < 2) return []
  const { sentences, byWord } = sentenceIndex()
  const found = new Set<number>()
  if (target.includes(' ')) sentences.forEach((s, i) => { if (makeGap(s.text, target)) found.add(i) })
  else for (const [word, at] of byWord) if (makeGap(word, target)) at.forEach((i) => found.add(i))
  return [...found].map((i) => sentences[i]).sort((a, b) => a.text.length - b.text.length).slice(0, MOST)
}
