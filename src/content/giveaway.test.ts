import { describe, expect, it } from 'vitest'
import { levenshtein } from '../study/answer.ts'
import { allSenses, phases } from './index.ts'
import type { DialogueTurn, Sense } from './types.ts'

// What the learner sees before answering (the definition, its translation and the sentence around
// the blank) must not give the answer away: not the word itself, not another form of it ("beans",
// "directions") and not a spelling variant ("theatre", "tyre"). Variants and abbreviations go in
// the note or in the synonyms, which only show after answering.

const words = (text: string) => text.toLowerCase().replace(/’/g, "'").split(/[^a-zà-ú'-]+/).filter(Boolean)

const INFLECTIONS = ['s', 'es', 'd', 'ed', 'ing', "'s"]

/** A word of the text that gives `answer` away: the same word, an inflected form of it ("beans"), or a variant. */
function giveaway(textWords: string[], answer: string, { forms = true, variants = [] as string[] } = {}): string | undefined {
  const a = answer.toLowerCase()
  if (a.includes(' ')) return undefined // multi-word answers are checked by the phrase rule
  return textWords.find((w) => w === a || variants.includes(w) || (forms && INFLECTIONS.some((end) => w === a + end)))
}

/** Spelling variants of the lemma among its synonyms and accepted answers ("theatre" for "theater"). */
function spellingVariants(s: Sense): string[] {
  const lemma = s.lemma.toLowerCase()
  const others = [...s.synonyms, ...s.examples.flatMap((e) => e.accepted ?? [])].map((w) => w.toLowerCase())
  // One letter apart (tyre, colour), or two in a long word (theatre); "hurt" for "harm" is a synonym.
  return others.filter((w) => w !== lemma && w[0] === lemma[0] && levenshtein(w, lemma) <= (lemma.length >= 6 ? 2 : 1))
}

describe('no answer hidden in what the card shows first', () => {
  const senses = allSenses().filter((s) => s.kind !== 'dialogue' && s.kind !== 'phrase' && !s.lemma.includes(' '))

  it.each(senses.map((s) => [s.id, s] as const))('%s: definition and translation', (_id, s) => {
    const variants = spellingVariants(s)
    const answers = new Set([s.lemma, ...s.examples.map((e) => e.answer)])
    for (const text of [s.definition, s.definitionPt]) {
      const textWords = words(text)
      for (const a of answers) {
        // The Portuguese side: only the very same word ("skate", "tremor"); short ones like "a" and
        // "no" are Portuguese too, and cognates ("forte" for fort) are fine.
        const portuguese = text === s.definitionPt
        if (portuguese && a.length < 4) continue
        expect(giveaway(textWords, a, { forms: !portuguese, variants }), text).toBeUndefined()
      }
    }
  })

  // Idioms repeat words on purpose ("rules are rules", "walk the walk").
  it.each(allSenses().filter((s) => !s.kind).map((s) => [s.id, s] as const))('%s: sentences', (_id, s) => {
    for (const e of s.examples) {
      const around = words(e.text.replace('____', ' '))
      if (e.answer.length >= 4) expect(giveaway(around, e.answer), e.text).toBeUndefined()
    }
  })

  const turns: [string, DialogueTurn][] = phases.flatMap((p) =>
    [...(p.dialogues ?? []).map((s) => s.dialogue!), ...(p.bossTalks ?? [])].flatMap((d) =>
      d.turns.filter((t) => t.answer).map((t) => [p.id, t] as [string, DialogueTurn]),
    ),
  )
  it.each(turns)('%s: "%s" dialogue line', (_id, t) => {
    const around = words(t.text.replace('____', ' '))
    if (t.answer!.length >= 4) expect(giveaway(around, t.answer!), t.text).toBeUndefined()
  })
})
