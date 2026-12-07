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
  it('repairs a word once: it leaves at once, ahead of nothing, until it is missed again', () => {
    const cards = [card('get', 3), card('take', 1), card('make', 2)]
    const workshops = [{ at: day(5), senseIds: ['get', 'take'] }]
    // get and take were repaired; make never went through the Oficina.
    expect(pickWeakWords(cards, [], now, 10, workshops)).toEqual(['make'])
    // A right answer after the repair changes nothing; a wrong one brings the word back (🔙).
    const reviews = [review('get', day(10), false), review('get', day(3), true), review('take', day(2), false)]
    expect(workshopQueue(cards, reviews, now, 10, workshops)).toEqual([
      { senseId: 'make', returned: false },
      { senseId: 'take', returned: true },
    ])
    // Repaired again after that miss: out again.
    expect(pickWeakWords(cards, reviews, now, 10, [...workshops, { at: day(1), senseIds: ['take'] }])).toEqual(['make'])
  })
})
