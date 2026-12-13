import { describe, expect, it } from 'vitest'
import { allSenses, getWildcardOfSense, packs, phases, wildcards } from '../content/index.ts'
import { State } from 'ts-fsrs'
import { newStudyCard } from '../study/scheduler.ts'
import { challengeOpen, wildcardProgress } from './trail.ts'

describe('Palavras-coringa content', () => {
  it('gives every challenge 12 to 16 cards with unique ids, three sentences each', () => {
    const ids = allSenses().map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const c of wildcards) {
      expect(c.senses.length, c.id).toBeGreaterThanOrEqual(12)
      expect(c.senses.length, c.id).toBeLessThanOrEqual(16)
      for (const s of c.senses) {
        expect(getWildcardOfSense(s.id)).toBe(c)
        expect(s.lemma === c.verb || s.lemma.startsWith(`${c.verb} `), s.id).toBe(true)
        expect(s.examples, s.id).toHaveLength(3)
        for (const e of s.examples) expect(e.text.split('____'), s.id).toHaveLength(2)
      }
    }
  })

  it('never repeats a phrasal verb of the route or of a pack', () => {
    const elsewhere = new Set([...phases.flatMap((p) => p.senses), ...packs.flatMap((p) => p.senses)].map((s) => s.lemma.toLowerCase()))
    for (const c of wildcards) for (const s of c.senses.filter((x) => x.lemma !== c.verb)) expect(elsewhere.has(s.lemma), s.lemma).toBe(false)
  })
})

describe('Palavras-coringa trail', () => {
  it('opens a challenge after the mini boss before it', () => {
    expect(challengeOpen(0, () => false)).toBe(true)
    expect(challengeOpen(1, () => false)).toBe(false)
    expect(challengeOpen(1, (id) => id === wildcards[0].id)).toBe(true)
  })

  it('opens the mini boss once every word was seen', () => {
    const c = wildcards[0]
    const now = new Date()
    const answered = (id: string) => {
      const card = newStudyCard(id, 'pack', now)
      return { ...card, fsrs: { ...card.fsrs, state: State.Learning, missed: false } }
    }
    const some = wildcardProgress(c, c.senses.slice(0, 3).map((s) => answered(s.id)))
    expect(some).toMatchObject({ seen: 3, bossReady: false })
    expect(some.counts.learning).toBe(3)
    expect(wildcardProgress(c, c.senses.map((s) => answered(s.id))).bossReady).toBe(true)
    expect(wildcardProgress(c, [], true).bossReady).toBe(true)
  })
})
