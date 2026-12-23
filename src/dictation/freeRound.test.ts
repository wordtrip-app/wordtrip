import { Rating } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import type { SchoolLesson } from '../db/db.ts'
import { phases } from '../content/index.ts'
import { roundCandidates } from '../study/customRound.ts'
import { applyReview, newStudyCard } from '../study/scheduler.ts'
import { freeSentences, freeUnlocks, matchesFree, missedSentences, NO_FREE_FILTERS, pickFree, SENTENCE_TYPES } from './freeRound.ts'
import { stageLessonId } from './trail.ts'

const now = new Date('2026-12-20T10:00:00')
const answered = (senseId: string, right: boolean) => applyReview(newStudyCard(senseId, 'route', now), right ? Rating.Good : Rating.Again, right ? 8 : 0, right, now)
const beaten = (...ids: string[]): SchoolLesson[] => ids.map((id) => ({ id: stageLessonId(id), best: 8, total: 8, passedAt: now }))
const seeded = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

describe('Ditado: free practice page', () => {
  const a1 = phases.filter((p) => p.cefr === 'A1').flatMap((p) => p.senses)
  const a2 = phases.filter((p) => p.cefr === 'A2').flatMap((p) => p.senses)
  const candidates = roundCandidates([...a1.slice(0, 40).map((s) => answered(s.id, true)), ...a2.slice(0, 40).map((s) => answered(s.id, false))])
  const all = freeSentences(candidates)

  it('takes the sentences of the answered cards, once each, with their types', () => {
    expect(all.length).toBeGreaterThan(40)
    expect(new Set(all.map((s) => s.item.text)).size).toBe(all.length)
    expect(SENTENCE_TYPES.map((t) => t.id)).toEqual(['short', 'medium', 'contractions', 'long', 'questions', 'phrases'])
    const short = all.filter((s) => matchesFree(s, { ...NO_FREE_FILTERS, types: ['short'] }))
    expect(short.length).toBeGreaterThan(0)
    expect(short.every((s) => s.types.includes('short'))).toBe(true)
  })

  it('filters by level and light like the Revisões', () => {
    const red = all.filter((s) => matchesFree(s, { ...NO_FREE_FILTERS, lights: ['discovering'] }))
    expect(red.length).toBeGreaterThan(0)
    expect(red.every((s) => s.candidate.cefr === 'A2')).toBe(true)
    const a1Only = all.filter((s) => matchesFree(s, { ...NO_FREE_FILTERS, levels: ['A1'] }))
    expect(a1Only.length + red.length).toBe(all.length)
  })

  it('keeps the missed ones until written perfectly, the worst first', () => {
    const [x, y, z] = all.map((s) => s.item.text)
    const missed = missedSentences([
      { text: x, accuracy: 0.5, at: new Date('2026-12-01') },
      { text: y, accuracy: 0.8, at: new Date('2026-12-01') },
      { text: z, accuracy: 0.4, at: new Date('2026-12-01') },
      { text: z, accuracy: 1, at: new Date('2026-12-02') },
    ])
    expect([...missed]).toEqual([[x, 0.5], [y, 0.8]])
    const round = pickFree(freeSentences(candidates, missed), { ...NO_FREE_FILTERS, missed: true }, 1)
    expect(round.map((d) => d.text)).toEqual([x])
  })

  it('with no filter, most of the round comes from the last cities', () => {
    const recent = new Set(a2.slice(0, 40).map((s) => s.id))
    const round = pickFree(all, NO_FREE_FILTERS, 10, recent, seeded(3))
    expect(round).toHaveLength(10)
    expect(round.filter((d) => recent.has(d.senseId))).toHaveLength(7)
  })

  it('opens the page, the Tema filter, the missed ones and each type with the mini bosses', () => {
    expect(freeUnlocks([]).page).toBe(false)
    const one = freeUnlocks(beaten('short'))
    expect([one.page, one.topics, one.missed, [...one.types]]).toEqual([true, false, false, ['short']])
    const three = freeUnlocks(beaten('short', 'medium', 'contractions'))
    expect([three.topics, three.missed, [...three.types]]).toEqual([true, true, ['short', 'medium', 'contractions']])
    expect(freeUnlocks([], true).types.size).toBe(SENTENCE_TYPES.length)
  })
})
