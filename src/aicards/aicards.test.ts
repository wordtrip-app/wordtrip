import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { db } from '../db/db.ts'
import { gapOf, newSkeleton, skeletonOfWord, skeletonProblems, wordOfSkeleton } from '../explorer/skeleton.ts'
import { aiRequest, blankIn, draftCards, fillWithAi, readAiAnswer, resumeDraft, type AiDraft } from './aicards.ts'
import { completeInbox, saveInboxDraft } from './store.ts'

const meaning = (word: string, extra: object = {}) => ({
  pos: 'noun', ipa: '/x/', translation: `${word} pt`, definition: 'a thing for testing', definitionPt: 'algo para testar',
  sentences: [{ text: `I see the ${word} now.`, answer: word, pt: 'Vejo agora.' }, { text: `The ${word} is old.`, answer: word, pt: 'É velho.' }], ...extra,
})
const card = (id: number, word: string, extra: object = {}) => ({ id, word, meanings: [meaning(word, extra)] })
const answer = (...cards: object[]) => JSON.stringify({ app: 'wordtrip', kind: 'ai-cards', version: 1, cards })

describe('the request', () => {
  it('lists the words with their sentences, at the level of the traveler', () => {
    const text = aiRequest([{ word: 'ledge', sentence: 'The cat is\non the ledge.' }, { word: 'drift' }], 'A1', 'UK')
    expect(text).toContain('nível A1 (iniciante)')
    expect(text).toContain('de 4 a 8 palavras')
    expect(text).toContain('pronúncia britânica')
    expect(text).toContain('1. ledge | frase: The cat is on the ledge.\n2. drift\n')
    expect(aiRequest([{ word: 'ledge' }], 'B2', 'US')).toContain('Crie o card da palavra da LISTA')
  })
})

describe('the blank', () => {
  it('finds the word in the form it has, expressions included', () => {
    expect(blankIn('My sweater shrank in the wash.', 'shrink')).toEqual({ text: 'My sweater ____ in the wash.', answer: 'shrank' })
    expect(blankIn('We ran out of milk today.', 'run out of')).toEqual({ text: 'We ____ milk today.', answer: 'ran out of' })
  })

  it('refuses a sentence without the word, or with it twice', () => {
    expect(blankIn('The window is open.', 'ledge')).toBeNull()
    expect(blankIn('A ledge is a ledge.', 'ledge')).toBeNull()
  })
})

describe('the answer', () => {
  const words = [{ word: 'ledge' }, { word: 'crane' }]

  it('reads the cards with text around them, in several blocks or with curly quotes', () => {
    expect(readAiAnswer(`Claro! Aqui está:\n\`\`\`json\n${answer(card(1, 'ledge'))}\n\`\`\`\nE o resto:\n${answer(card(2, 'Crane'))}\nEspero ter ajudado {}`, words)).toMatchObject({ cards: [{ word: 'ledge' }, { word: 'crane' }], problems: [] })
    expect(readAiAnswer(answer(card(1, 'ledge')).replace(/"/g, '”'), words).cards).toHaveLength(1)
  })

  it('keeps the good cards of an answer cut halfway', () => {
    const cut = answer(card(1, 'ledge'), card(2, 'crane')).slice(0, -60)
    expect(readAiAnswer(cut, words)).toMatchObject({ cards: [{ word: 'ledge' }], problems: [{ word: 'crane', reason: 'o card veio incompleto' }] })
  })

  it('reads the cards Gemini leaves unclosed, with a broken id, a sentence out of its list or one card per meaning', () => {
    const m = (pos: string, rest: string) => `{"pos":"${pos}","translation":"t","definition":"a thing","definitionPt":"",${rest}`
    const list = '"sentences":[{"text":"The ledge is wet.","answer":"ledge","pt":"p"}]}'
    const loose = '"sentencePt":"A crane flew \\"away\\".","answer":"crane","pt":"p"},{"text":"The crane is tall.","answer":"crane","pt":"p"}]}'
    const messy = `{"app":"wordtrip","cards":[{"id":1,"word":"ledge","meanings":[${m('noun', list)},{"id:2,"word":"crane","meanings":[${m('noun', loose)}]},{"id":2,"word":"crane","meanings":[${m('verb', loose)}]}]}`
    const read = readAiAnswer(messy, words)
    expect(read.problems).toEqual([])
    expect(read.cards.map((c) => [c.word, c.meanings.map((x) => [x.pos, x.sentences.length])])).toEqual([['ledge', [['noun', 1]]], ['crane', [['noun', 2], ['verb', 2]]]])
  })

  it('leaves out a card without translation, without a blank or whose meaning has the answer', () => {
    const problem = (extra: object) => readAiAnswer(answer(card(1, 'ledge', extra), card(2, 'crane')), words).problems[0]?.reason
    expect(problem({ translation: '' })).toMatch(/tradução/)
    expect(problem({ sentences: [{ text: 'No word here.', answer: 'word', pt: '' }] })).toMatch(/lacuna/)
    expect(problem({ definition: 'a ledge by the window' })).toMatch(/entrega/)
    expect(problem({ synonym: 'null', antonym: null, ipa: 5, pos: 'toString' })).toBeUndefined()
  })

  it('says what is wrong with a text that has no cards of the request', () => {
    expect(() => readAiAnswer(' ', words)).toThrow(/nada copiado/)
    expect(() => readAiAnswer('Desculpe, não consigo.', words)).toThrow(/Não achei/)
    expect(() => readAiAnswer(aiRequest(words, 'B1', 'US'), words)).toThrow(/é o pedido/)
    expect(() => readAiAnswer(answer(card(1, 'toll')), words)).toThrow(/outra lista/)
  })
})

describe('the draft of the check screen', () => {
  const draft: AiDraft = { answer: readAiAnswer(answer(card(1, 'ledge'), card(2, 'crane')), [{ word: 'ledge' }, { word: 'crane' }, { word: 'toll' }]), meaningAt: {}, edited: {}, off: ['crane'] }

  it('comes back with the words that still need a card, and the new ones to ask for', () => {
    const back = resumeDraft(draft, [{ word: 'drift' }, { word: 'toll' }, { word: 'crane' }])!
    expect(back.words.map((w) => w.word)).toEqual(['crane', 'drift', 'toll'])
    expect(back.draft.answer.cards.map((c) => c.word)).toEqual(['crane'])
    expect(back.draft.answer.problems).toEqual([{ word: 'drift', reason: 'ainda não foi pedida' }, { word: 'toll', reason: 'não veio na resposta' }])
    expect(back.draft.off).toEqual(['crane'])
  })

  it('is over when none of its words needs a card', () => {
    expect(draftCards(draft, [{ word: 'drift' }])).toBe(0)
    expect(resumeDraft(draft, [{ word: 'drift' }])).toBeUndefined()
    expect(resumeDraft(undefined, [{ word: 'drift' }])).toBeUndefined()
  })

  it('of the Diário is kept in the settings until it is used or thrown away', async () => {
    await saveInboxDraft(draft)
    expect((await db.settings.get('app'))?.aiDraft).toEqual(draft)
    await saveInboxDraft(undefined)
    expect((await db.settings.get('app'))?.aiDraft).toBeUndefined()
  })
})

describe('the card', () => {
  const [{ meanings: [read] }] = readAiAnswer(answer(card(1, 'shrink', {
    pos: 'verb', sentencePt: 'Meu suéter encolheu.', synonym: 'contract', synonymPt: 'contrair',
    sentences: [{ text: 'Wool can shrink.', answer: 'shrink', pt: 'A lã pode encolher.' }, { text: 'It shrank a lot.', answer: 'shrank', pt: 'Encolheu muito.' }],
  })), [{ word: 'shrink' }]).cards

  it('keeps the learner’s sentence first, translated, and the app’s verb forms', () => {
    const filled = fillWithAi(newSkeleton('shrink', 'My sweater shrank.', [], 'US'), read)
    expect(skeletonProblems(filled)).toEqual([])
    expect(filled.sentences.map((s) => s.pt)).toEqual(['Meu suéter encolheu.', 'A lã pode encolher.', 'Encolheu muito.'])
    expect(gapOf(filled.sentences[2], 'shrink')).toMatchObject({ text: 'It ____ a lot.', answer: 'shrank' })
    const word = wordOfSkeleton(filled)
    expect(word).toMatchObject({ ai: true, pos: 'verb', translationPt: 'shrink pt', synonyms: ['contract'], relatedPt: { contract: 'contrair' }, forms: { past: 'shrank', irregular: true } })
    // Editing it later keeps the mark.
    expect(wordOfSkeleton(skeletonOfWord(word)).ai).toBe(true)
  })

  it('uses only the AI’s sentences when the word came without one', () => {
    expect(fillWithAi(newSkeleton('shrink', '', [], 'US'), read).sentences).toHaveLength(2)
  })

  it('makes the waiting word ready, once', async () => {
    const id = await db.explorer.add({ word: 'Shrink', status: 'inbox', source: 'a film', createdAt: new Date() }) as number
    const entry = (await db.explorer.get(id))!
    const skeleton = fillWithAi(newSkeleton('shrink', '', [], 'US'), read)
    await completeInbox([{ entry, skeleton }])
    expect(await db.explorer.get(id)).toMatchObject({ word: 'shrink', status: 'ready', source: 'a film', custom: { ai: true } })
    await completeInbox([{ entry, skeleton: { ...skeleton, translationPt: 'other' } }])
    expect((await db.explorer.get(id))?.custom?.translationPt).toBe('shrink pt')
  })
})
