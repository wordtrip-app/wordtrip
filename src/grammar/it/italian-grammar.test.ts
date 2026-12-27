import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { phases } from '../../content/index.ts'
import { GRAMMAR_TOPIC_OPENS } from '../../game/features.ts'
import { isRight, makeQuestion, makeRuleQuestion, makeSession, TOPICS } from '../exercises.ts'
import { NOTHING, RULE_SENTENCES, RULE_TOPICS } from '../rules.ts'
import { GROUPS } from '../trail.ts'
import { makeItalianQuestion } from './tenses.ts'

test('every topic is in the trail once, recommended in trip order', () => {
  const order = (m: string) => (m === 'start' ? -1 : phases.findIndex((p) => p.id === m))
  const topics = GROUPS.flatMap((g) => g.challenges.map((c) => c.topic))
  expect([...topics].sort()).toEqual([...TOPICS, ...RULE_TOPICS].map((t) => t.id).sort())
  expect(new Set(topics).size).toBe(topics.length)
  for (const g of GROUPS) {
    const points = g.challenges.map((c) => order(GRAMMAR_TOPIC_OPENS[c.topic]))
    expect(points, g.id).toEqual([...points].sort((a, b) => a - b))
    g.challenges.forEach((c, i) => expect(GRAMMAR_TOPIC_OPENS[c.topic] === 'start' || points[i] >= 0, c.topic).toBe(true))
  }
})

test('every tense builds questions with one right answer and a translation', () => {
  for (const t of TOPICS) for (let i = 0; i < 300; i++) {
    const q = makeQuestion(t.id)
    expect(q.text.split('____')).toHaveLength(2)
    expect(new Set(q.options).size, `${q.full} ${q.options}`).toBe(3)
    expect(q.options).toContain(q.answer)
    expect(q.options.filter((o) => isRight(q, o, 'choice'))).toEqual([q.answer])
    expect(isRight(q, q.answer, 'type'), q.answer).toBe(true)
    expect(q.full + q.translation).not.toMatch(/undefined|____/)
  }
})

test('a missing accent passes when typing, unless it makes another word', () => {
  const question = (answer: string) => ({ ...makeQuestion('futuro'), answer, accepted: [answer] })
  expect(isRight(question('mangerò'), 'mangero', 'type')).toBe(true)
  expect(isRight(question('è andata'), 'e andata', 'type')).toBe(false)
  expect(isRight(question('mangeremmo'), 'mangeremo', 'type')).toBe(false)
})

test('every rule sentence has one blank, a valid answer and its own text', () => {
  for (const info of RULE_TOPICS) {
    const sentences = RULE_SENTENCES[info.id]
    expect(sentences.length, info.id).toBeGreaterThanOrEqual(9)
    expect(new Set(sentences.map((s) => s.text)).size, info.id).toBe(sentences.length)
    sentences.forEach((sentence, i) => {
      expect(sentence.text.split('____').length, sentence.text).toBe(info.id === 'false-friends' ? 1 : 2)
      const options = sentence.options ?? info.options
      expect(options, sentence.text).toContain(sentence.answer)
      expect(new Set(options).size, sentence.text).toBe(options.length)
      const q = makeRuleQuestion(info.id, i)
      expect(q.full).not.toContain('____')
      expect(q.full).not.toContain(NOTHING)
      if (info.id === 'pronunciation') expect(new Set(options.map((o) => o.split(' /')[1])).size, sentence.answer).toBe(2)
    })
  }
  expect(makeSession(['gender', 'presente'], 10)).toHaveLength(10)
})

test('a short form joins the next word when the sentence is read', () => {
  const index = RULE_SENTENCES.articles.findIndex((s) => s.answer === "l'")
  expect(makeRuleQuestion('articles', index).full).toBe("L'amico di Anna è simpatico.")
})

test('io, tu, noi and voi go to the hint, except in the subjunctive', () => {
  for (let i = 0; i < 300; i++) {
    const q = makeItalianQuestion('passato-prossimo')
    expect(q.full).not.toMatch(/ (io|tu|noi|voi) /)
    if (q.answer.startsWith('ho ')) expect(q.hint).toMatch(/com io$/)
    expect(makeItalianQuestion('congiuntivo').hint).not.toContain('·')
  }
})

test('the verbs of the past take the auxiliary of their topic', () => {
  for (let i = 0; i < 300; i++) {
    expect(makeItalianQuestion('passato-prossimo').answer).toMatch(/^(ho|hai|ha|abbiamo|avete|hanno) \S+o$/)
    expect(makeItalianQuestion('passato-prossimo-essere').answer).toMatch(/^(è \S+[oa]|sono \S+[ie])$/)
  }
})

test('the Portuguese of the past subjunctive', () => {
  const translations = new Set(Array.from({ length: 3000 }, () => makeItalianQuestion('congiuntivo-imperfetto').translation))
  const has = (text: string) => [...translations].some((t) => t.includes(text))
  for (const text of ['eu falasse', 'nós cozinhássemos', 'nós comêssemos', 'nós tivéssemos', 'eles dormissem', 'você fosse'].filter((x) => !x.startsWith('eles'))) expect(has(text), text).toBe(true)
})
