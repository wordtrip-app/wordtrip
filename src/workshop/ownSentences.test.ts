import { describe, expect, it } from 'vitest'
import type { Sense } from '../content/types.ts'
import { whyThisForm } from './formContrast.ts'
import { missedSenses, OWN_MISSED, OWN_ROUND, ownRound, ownSentences, presentVariations } from './ownSentences.ts'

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
    expect(round.filter((q) => q.source === 'original').map((q) => q.answer).sort()).toEqual(['go', 'goes', 'makes'])
    // Each card sentence at most twice: itself and one variation ("Let us ____ home." has none).
    expect(round.filter((q) => q.source === 'variation')).toHaveLength(2)
    expect(new Set(round.map((q) => q.text)).size).toBe(OWN_ROUND)
  })
  it('mixes the missed form with the other forms of the same cards', () => {
    const nouns = ['child', 'day', 'box', 'car', 'book', 'room'].map((lemma) => sense(lemma, lemma, [
      { text: `Every ____ is new (${lemma}).`, answer: lemma },
      { text: `Two ____ are here (${lemma}).`, answer: lemma === 'child' ? 'children' : lemma === 'box' ? 'boxes' : `${lemma}s` },
      { text: `This is my ____ (${lemma}).`, answer: lemma },
    ]))
    const plurals = ownSentences('plural', nouns.map((n) => n.id), new Map(nouns.map((n) => [n.id, n])))
    expect(plurals).toHaveLength(6)
    const round = ownRound('plural', plurals)
    expect(round).toHaveLength(OWN_ROUND)
    expect(round.filter((q) => q.text.startsWith('Two'))).toHaveLength(OWN_MISSED)
    expect(round.filter((q) => !q.text.startsWith('Two')).every((q) => q.source === 'original')).toBe(true)
  })

  it('never asks for one single form in the present simple', () => {
    const verbs = ['work', 'live', 'play', 'walk'].map((lemma) => sense(lemma, lemma, [{ text: `She ____ in the city (${lemma}).`, answer: `${lemma}s` }]))
    const round = ownRound('third-person', ownSentences('third-person', verbs.map((v) => v.id), new Map(verbs.map((v) => [v.id, v]))))
    const withS = round.filter((q) => q.source && q.answer.endsWith('s')).length
    expect(withS).toBeGreaterThan(0)
    expect(round.filter((q) => q.source).length - withS).toBeGreaterThan(0)
  })
})

describe('what in the sentence asks for the form', () => {
  const why = (kind: 'third-person' | 'extra-s' | 'plural' | 'singular', lemma: string, text: string, answer: string) => whyThisForm(kind, lemma, { text, answer }).cue
  it('points to the word that decides', () => {
    expect(why('plural', 'child', 'Every ____ should go to school.', 'child')).toBe('Every')
    expect(why('plural', 'child', 'The ____ are playing in the park.', 'children')).toBe('are')
    expect(why('singular', 'day', 'We stayed a few ____ there.', 'days')).toBe('few')
    expect(why('third-person', 'leave', 'The bus ____ at seven.', 'leaves')).toBe('The bus')
    expect(why('extra-s', 'get', "We didn’t ____ the tickets in the mail.", 'get')).toBe("didn't")
    expect(why('extra-s', 'have', 'Does the hotel ____ a pool?', 'have')).toBe('Does')
  })
  it('says nothing when it is not sure', () => {
    expect(why('plural', 'day', 'Have a lot of ____ off.', 'day')).toBeUndefined()
    expect(why('third-person', 'go', 'Please ____ home.', 'go')).toBeUndefined()
  })
})
