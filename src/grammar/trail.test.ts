import { describe, expect, it } from 'vitest'
import type { PracticeAnswer, SchoolLesson } from '../db/db.ts'
import { GRAMMAR_TOPIC_OPENS } from '../game/features.ts'
import { phases } from '../content/index.ts'
import { TOPICS } from './exercises.ts'
import { RULE_TOPICS } from './rules.ts'
import { freeTopics, grammarChallengeOpen, grammarLessonId, GROUPS, trainedByTopic } from './trail.ts'

const order = (m: string) => (m === 'start' ? -1 : phases.findIndex((p) => p.id === m))

describe('grammar trail', () => {
  it('has every topic exactly once, with a recommendation', () => {
    const topics = GROUPS.flatMap((g) => g.challenges.map((c) => c.topic))
    expect(new Set(topics).size).toBe(topics.length)
    expect([...topics].sort()).toEqual([...TOPICS, ...RULE_TOPICS].map((t) => t.id).sort())
    for (const t of topics) expect(GRAMMAR_TOPIC_OPENS[t], t).toBeDefined()
  })

  it('recommends each group in trip order', () => {
    for (const g of GROUPS) {
      const points = g.challenges.map((c) => order(GRAMMAR_TOPIC_OPENS[c.topic]))
      expect(points, g.id).toEqual([...points].sort((a, b) => a - b))
      expect(points.every((p) => p >= -1)).toBe(true)
    }
  })

  it('opens the next challenge and the free practice topic with the mini boss', () => {
    const tenses = GROUPS[0]
    const won: SchoolLesson[] = [{ id: grammarLessonId('present-simple'), best: 8, total: 10, passedAt: new Date() }]
    expect(grammarChallengeOpen(tenses, 0, [])).toBe(true)
    expect(grammarChallengeOpen(tenses, 1, [])).toBe(false)
    expect(grammarChallengeOpen(tenses, 1, won)).toBe(true)
    expect([...freeTopics(won)]).toEqual(['present-simple'])
  })

  it('keeps a beaten challenge open when a new one is added before it', () => {
    const rules = GROUPS.find((g) => g.id === 'rules')!
    const at = rules.challenges.findIndex((c) => c.topic === 'much-many')
    const won: SchoolLesson[] = [{ id: grammarLessonId('much-many'), best: 8, total: 10, passedAt: new Date() }]
    expect(rules.challenges[at - 1].topic).toBe('possessive')
    expect(grammarChallengeOpen(rules, at, [])).toBe(false)
    expect(grammarChallengeOpen(rules, at, won)).toBe(true)
  })

  it('counts the answers trained per topic', () => {
    const at = new Date()
    const log: PracticeAnswer[] = [
      { at, source: 'grammar', detail: 'a-an', km: 1 }, { at, source: 'grammar', detail: 'a-an', km: 1 },
      { at, source: 'grammar', km: 1 }, { at, source: 'numbers', detail: 'a-an', km: 1 },
    ]
    expect(trainedByTopic(log).get('a-an')).toBe(2)
  })
})
