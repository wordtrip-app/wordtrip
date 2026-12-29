import { describe, expect, it } from 'vitest'
import { allSenses, getSense } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { dictationSentences } from '../dictation/dictation.ts'
import { makeDuelQuestions } from '../duel/duel.ts'
import { makeBossQuestions } from '../game/boss.ts'
import { phases } from '../content/index.ts'
import { bodyshopLists, changeTags, correctionText, customizationFrom, customize, draftOf, draftProblems, hasChanges, suggestSentences, type Customization } from './bodyshop.ts'
import { applyCustomizations, originalOf } from './overlay.ts'

const leave = (): Sense => ({
  id: 'en:test:v:1', familyId: 'en:fam:test', lemma: 'leave', pos: 'verb', ipaUS: 'liːv', ipaUK: 'liːv', cefr: 'A1',
  definition: 'to go away from a place', definitionPt: 'ir embora de um lugar', translationPt: 'sair, partir',
  examples: [
    { text: 'We need to ____ now.', answer: 'leave', pt: 'Precisamos sair agora.' },
    { text: 'She ____ early.', answer: 'left', pt: 'Ela saiu cedo.' },
  ],
  synonyms: ['go'], antonym: 'arrive', topics: ['actions'], area: 'general',
})
const base = { senseId: 'en:test:v:1', markedAt: new Date(0) }

describe('customize', () => {
  it('keeps the app card when nothing changed', () => {
    const s = leave()
    expect(customize(s, base)).toEqual({ translationPt: s.translationPt, definition: s.definition, definitionPt: s.definitionPt, examples: s.examples, synonyms: s.synonyms, antonym: s.antonym, forms: s.forms })
    expect(hasChanges(base)).toBe(false)
  })

  it('swaps edited fields, rewrites a sentence in place and adds own sentences after the app ones', () => {
    const c: Customization = { ...base, translationPt: 'ir embora', sentences: { 1: { text: 'He ____ at six.', answer: 'left' } }, extra: [{ text: 'Don\'t ____ me!', answer: 'leave', pt: 'Não me deixe!' }], antonym: '' }
    const out = customize(leave(), c)
    expect(out.translationPt).toBe('ir embora')
    expect(out.examples.map((e) => e.text)).toEqual(['We need to ____ now.', 'He ____ at six.', "Don't ____ me!"])
    expect(out.examples[1].own).toBe(true)
    expect(out.examples[0].own).toBeUndefined()
    expect(out.antonym).toBeUndefined()
    expect(hasChanges(c)).toBe(true)
  })
})

describe('draft', () => {
  it('round-trips: an untouched draft saves no change, an edited one only the changed fields', () => {
    const s = leave()
    const draft = draftOf(s, undefined)
    expect(hasChanges(customizationFrom(s, draft, base))).toBe(false)
    const edited = { ...draft, definitionPt: 'sair de um lugar', sentences: [draft.sentences[0], { text: 'They left the party.', pt: '' }], extra: [{ text: 'Please leave the door open.', pt: '' }, { text: '', pt: '' }] }
    const c = customizationFrom(s, edited, base)
    expect(c.definitionPt).toBe('sair de um lugar')
    expect(c.definition).toBeUndefined()
    expect(c.sentences).toEqual({ 1: { text: 'They ____ the party.', answer: 'left' } })
    expect(c.extra).toEqual([{ text: 'Please ____ the door open.', answer: 'leave' }])
    // Saved and opened again, the draft shows the learner's version.
    expect(draftOf(s, c).extra[0].text).toBe('Please leave the door open.')
    expect(hasChanges(customizationFrom(s, draftOf(s, c), base))).toBe(true)
  })

  it('a sentence without the word asks for the tap, an empty meaning is refused', () => {
    const s = leave()
    const draft = { ...draftOf(s, undefined), definition: ' ', extra: [{ text: 'I go home.', pt: '' }] }
    expect(draftProblems(s, draft)).toEqual(['Frase 3: toque na palavra que vira a lacuna.', 'O significado não pode ficar vazio.'])
    expect(draftProblems(s, { ...draft, definition: 'x', extra: [{ text: 'I go home.', pt: '', tapped: 1 }] })).toEqual([])
  })
})

describe('a meaning with the answer', () => {
  const depend = () => getSense('en:depend:v:1')!
  const problems = (patch: { definition?: string; definitionPt?: string }) => draftProblems(depend(), { ...draftOf(depend(), undefined), ...patch })

  it('is refused with the word or one of its forms, and says which', () => {
    expect(problems({ definition: 'when one thing depends on another' })[0]).toContain('"depends"')
    expect(problems({ definition: 'Depend: rely on' })[0]).toContain('"Depend"')
    expect(problems({ definitionPt: 'o mesmo que depend' })).toHaveLength(1)
  })

  it('accepts other words, even related ones', () => {
    expect(problems({ definition: 'to need something else to happen; not independent' })).toEqual([])
    expect(problems({ definitionPt: 'depender de algo' })).toEqual([])
    expect(problems({})).toEqual([])
  })
})

describe('suggestSentences', () => {
  it('brings real sentences of other cards with the word (any form), never the card own ones', () => {
    const s = getSense(allSenses().find((x) => x.lemma === 'leave' && !x.kind)!.id)!
    const list = suggestSentences(s, allSenses())
    expect(list.length).toBeGreaterThan(0)
    for (const item of list) expect(item.text).toContain('____')
    const own = new Set(s.examples.map((e) => e.text))
    expect(list.some((x) => own.has(x.text))).toBe(false)
  })

  it('adds dictionary examples of the same part of speech', () => {
    const list = suggestSentences(leave(), [], [{ pos: 'v', definition: 'x', example: 'leave the room', synonyms: [] }, { pos: 'n', definition: 'y', example: 'a leave of absence', synonyms: [] }])
    expect(list).toEqual([{ text: '____ the room.', answer: 'Leave', from: 'dictionary' }])
  })
})

describe('overlay', () => {
  it('lays the changes over the app card and takes them off again', () => {
    const s = allSenses().find((x) => !x.kind && x.examples.length >= 2)!
    const before = s.translationPt
    applyCustomizations([{ senseId: s.id, markedAt: new Date(0), translationPt: 'minha tradução', extra: [{ text: `${s.examples[0].text}`, answer: s.examples[0].answer }] }])
    expect(getSense(s.id)!.translationPt).toBe('minha tradução')
    expect(originalOf(s).translationPt).toBe(before)
    // The learner's sentences stay out of the dictations.
    expect(dictationSentences(getSense(s.id)!).length).toBe(dictationSentences(originalOf(s)).length)
    applyCustomizations([])
    expect(getSense(s.id)!.translationPt).toBe(before)
    expect(getSense(s.id)!.examples.some((e) => e.own)).toBe(false)
  })

  it('tests ask the learner version, without what would show the answer', () => {
    const [mine, leaking] = phases[0].senses
    applyCustomizations([
      { senseId: mine.id, markedAt: new Date(0), definition: 'my own words', sentences: { 0: { text: 'Mine ____.', answer: mine.lemma } }, extra: [{ text: `${mine.lemma}: ____`, answer: mine.lemma }] },
      { senseId: leaking.id, markedAt: new Date(0), definition: `it is ${leaking.lemma}!` },
    ])
    const asked = [0, 0.5, 0.99].flatMap((r) => makeBossQuestions([mine], 1, () => r))
    expect(asked.every((q) => q.sense.definition === 'my own words')).toBe(true)
    expect(asked.map((q) => q.sentence)).toContain('Mine ____.')
    expect(asked.map((q) => q.sentence)).not.toContain(`${mine.lemma}: ____`)
    expect(makeBossQuestions([leaking], 1)[0].sense.definition).toBe(originalOf(leaking).definition)
    // The placement test hands over the app's cards, and they stay so.
    expect(makeBossQuestions([originalOf(mine)], 1)[0].sense.definition).toBe(originalOf(mine).definition)
    applyCustomizations([])
  })

  it('the duel uses the app cards, so both friends see the same sentence', () => {
    const route = phases[0].senses
    const studied = new Set(route.map((s) => s.id))
    applyCustomizations(route.slice(0, 20).map((s) => ({ senseId: s.id, markedAt: new Date(0), extra: [{ text: 'Mine ____.', answer: s.lemma }, { text: 'Also ____.', answer: s.lemma }] })))
    const questions = makeDuelQuestions(studied, phases, () => 0.99)!
    for (const q of questions) expect(q.example).toBeLessThan(originalOf(getSense(q.senseId)!).examples.length)
    applyCustomizations([])
  })
})

describe('suggestSentences, another word', () => {
  it('skips a sentence where the form belongs to another card word (left = esquerda)', () => {
    const left: Sense = { ...leave(), id: 'en:left:adj:1', lemma: 'left', pos: 'adjective', examples: [{ text: 'She writes with her ____ hand.', answer: 'left' }] }
    const other: Sense = { ...leave(), id: 'en:door:n:1', lemma: 'door', pos: 'noun', examples: [{ text: 'Please leave the ____ open.', answer: 'door' }] }
    expect(suggestSentences(leave(), [left, other]).map((s) => s.text)).toEqual(['Please ____ the door open.'])
  })
})

describe('Funilaria page', () => {
  it('splits marked (oldest first) from personalized, with a short tag of the changes', () => {
    const rows: Customization[] = [
      { senseId: 'b', markedAt: new Date(2) },
      { senseId: 'a', markedAt: new Date(1) },
      { senseId: 'c', markedAt: new Date(0), editedAt: new Date(3), translationPt: 'x', extra: [{ text: '____ it.', answer: 'leave' }, { text: 'I ____.', answer: 'left' }] },
    ]
    const { toDo, done } = bodyshopLists(rows)
    expect(toDo.map((r) => r.senseId)).toEqual(['a', 'b'])
    expect(done.map((r) => r.senseId)).toEqual(['c'])
    expect(changeTags(done[0])).toBe('2 frases · tradução')
  })
  it('counts a card with the learner’s picture as personalized', () => {
    const rows: Customization[] = [{ senseId: 'a', markedAt: new Date() }, { senseId: 'b', markedAt: new Date() }]
    const { toDo, done } = bodyshopLists(rows, ['b', 'c'])
    expect(toDo.map((r) => r.senseId)).toEqual(['a'])
    expect(done.map((r) => r.senseId)).toEqual(['b', 'c'])
    expect(changeTags(done[0], true)).toBe('imagem')
  })

  it('writes the correction with the app version and the learner version', () => {
    const text = correctionText(leave(), { ...base, translationPt: 'ir embora', sentences: { 1: { text: 'He ____ at six.', answer: 'left', pt: 'Ele saiu às seis.' } } })
    expect(text).toBe([
      '🖌️ Funilaria: leave (en:test:v:1)',
      'Tradução: "sair, partir" → "ir embora"',
      'Frase 2: "She left early." → "He left at six." (Ele saiu às seis.)',
    ].join('\n'))
  })
})
