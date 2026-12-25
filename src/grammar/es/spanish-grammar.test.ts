import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { phases } from '../../content/index.ts'
import { GRAMMAR_TOPIC_OPENS } from '../../game/features.ts'
import { isRight, makeQuestion, makeRuleQuestion, makeSession, TOPICS } from '../exercises.ts'
import { NOTHING, RULE_SENTENCES, RULE_TOPICS } from '../rules.ts'
import { GROUPS } from '../trail.ts'
import { conditional, imperfect, subjunctive } from './portuguese.ts'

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
  expect(isRight(question('comeré'), 'comere', 'type')).toBe(true)
  expect(isRight(question('habló'), 'hablo', 'type')).toBe(false)
  expect(isRight(question('comes'), 'come', 'type')).toBe(false)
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

test('the Portuguese of the new tenses', () => {
  expect([imperfect('trabalhar', 'nos'), imperfect('ter', 'eles'), imperfect('sair', 'eu')]).toEqual(['trabalhávamos', 'tinham', 'saía'])
  expect([conditional('fazer', 'eu'), conditional('pôr', 'nos')]).toEqual(['faria', 'poríamos'])
  expect([subjunctive('pagar', 'ele'), subjunctive('começar', 'eles'), subjunctive('trazer', 'eu'), subjunctive('ir', 'ele')]).toEqual(['pague', 'comecem', 'traga', 'vá'])
})
