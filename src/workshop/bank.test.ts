import { createEmptyCard } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import type { ReviewEntry, StudyCard } from '../db/db.ts'
import { pickWeakWords, workshopQueue } from './workshop.ts'

const now = new Date('2026-12-02T12:00:00Z')
const day = (d: number) => new Date(now.getTime() - d * 86400000)
const card = (senseId: string, lapses: number): StudyCard => ({
  id: `${senseId}#meaning`, senseId, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0,
  source: 'route', fsrs: { ...createEmptyCard(now), lapses, stability: 1 }, createdAt: now,
})
const review = (senseId: string, at: Date, correct: boolean) =>
  ({ cardId: `${senseId}#meaning`, senseId, at, mode: 'choice', selfScore: 0, finalScore: 0, correct, typo: false, usedTranslation: false }) as ReviewEntry

describe('Oficina queue', () => {
  it('repairs a word once: it leaves at once and only comes back if it struggles again', () => {
    const cards = [card('get', 0), card('take', 0), card('make', 0)]
    const stubborn = (id: string, ...days: number[]) => days.map((d) => review(id, day(d), false))
    const workshops = [{ at: day(5), senseIds: ['get', 'take'] }]
    // get and take were repaired; make never went through the Oficina.
    const before = [...stubborn('get', 20, 15, 10), ...stubborn('take', 20, 15, 10), ...stubborn('make', 20, 15, 10)]
    expect(pickWeakWords(cards, before, now, 10, workshops)).toEqual(['make'])
    // One miss after the repair is not enough; take misses on 3 days after it and comes back (🔙).
    const after = [...before, review('get', day(3), false), ...stubborn('take', 4, 3, 2)]
    expect(workshopQueue(cards, after, now, 10, workshops)).toEqual([
      { senseId: 'take', returned: true, marked: false },
      { senseId: 'make', returned: false, marked: false },
    ])
    // Repaired again after those misses: out again.
    expect(pickWeakWords(cards, after, now, 10, [...workshops, { at: day(1), senseIds: ['take'] }])).toEqual(['make'])
  })
})
