import { describe, expect, it } from 'vitest'
import type { Sense } from '../content/types.ts'
import { missedSenses, OWN_ROUND, ownRound, ownSentences, presentVariations } from './ownSentences.ts'

const sense = (id: string, lemma: string, examples: { text: string; answer: string; pt?: string }[]) =>
  ({ id, lemma, translationPt: 'ir', examples }) as unknown as Sense

describe('sentences of the learner', () => {
  it('varies who does the action, and adds the negative and the question', () => {
    const v = presentVariations({ text: 'She ____ to the gym every morning.', answer: 'goes' }, 'go', 'ir')
    const by = (text: string) => v.find((q) => q.text === text)
    expect(by('My brother ____ to the gym every morning.')).toMatchObject({ answer: 'goes', source: 'variation', hint: '(go = ir)' })
    expect(by('My brother ____ to the gym every morning.')?.note).toContain('My brother = he')
    expect(by('I ____ to the gym every morning.')?.answer).toBe('go')
    expect(by("She doesn't ____ to the gym every morning.")?.answer).toBe('go')
    expect(by('Does she ____ to the gym every morning?')?.answer).toBe('go')
    expect(v.every((q) => q.origin?.full === 'She goes to the gym every morning.')).toBe(true)
  })

  it('keeps the subject when the rest of the sentence points back to it', () => {
    const v = presentVariations({ text: 'He ____ his homework after dinner.', answer: 'does' }, 'do')
    expect(v.map((q) => q.text)).toEqual(["He doesn't ____ his homework after dinner.", 'Does he ____ his homework after dinner?'])
  })

  it('leaves out sentences that do not start with a person before the blank', () => {
    expect(presentVariations({ text: 'The bus ____ at seven.', answer: 'leaves' }, 'leave')).toEqual([])
    expect(presentVariations({ text: 'Every day she ____ early.', answer: 'wakes' }, 'wake')).toEqual([])
    expect(presentVariations({ text: 'She ____ tired.', answer: 'is' }, 'be')).toEqual([])
    expect(presentVariations({ text: 'My grandma ____ by the window and reads.', answer: 'sits' }, 'sit')).toEqual([])
  })

  it('picks the card sentences in the missed form, most missed first', () => {
    const misses = [
      { senseId: 'b', kind: 'third-person' as const, at: new Date(1) },
      { senseId: 'a', kind: 'third-person' as const, at: new Date(2) },
      { senseId: 'b', kind: 'third-person' as const, at: new Date(3) },
      { senseId: 'c', kind: 'past' as const, at: new Date(4) },
    ]
    expect(missedSenses('third-person', misses)).toEqual(['b', 'a'])
    const senses = new Map([
      ['a', sense('a', 'go', [{ text: 'She ____ to the gym every morning.', answer: 'goes' }, { text: 'Let us ____ home.', answer: 'go' }])],
      ['b', sense('b', 'make', [{ text: 'My dad ____ great pancakes.', answer: 'makes' }])],
    ])
    const list = ownSentences('third-person', ['b', 'a'], senses)
    expect(list.map((s) => s.example.answer)).toEqual(['makes', 'goes'])
    let seed = 7
    const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const round = ownRound('third-person', list, rng)
    expect(round).toHaveLength(OWN_ROUND)
    expect(round.filter((q) => q.source === 'original')).toHaveLength(2)
    // Each card sentence at most twice: itself and one variation.
    expect(round.filter((q) => q.source === 'variation')).toHaveLength(2)
    expect(new Set(round.map((q) => q.text)).size).toBe(OWN_ROUND)
  })
})
