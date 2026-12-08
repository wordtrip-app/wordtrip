import { createEmptyCard } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import type { BossAttempt, ReviewEntry, StudyCard } from '../db/db.ts'
import { pickWeakWords, struggling, usesWord, workshopQueue, workshopReason } from './workshop.ts'

const now = new Date('2026-11-27T12:00:00Z')

function card(senseId: string, lapses: number, stability = 1): StudyCard {
  return {
    id: `${senseId}#meaning`, senseId, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0,
    source: 'route', fsrs: { ...createEmptyCard(now), lapses, stability }, createdAt: now,
  }
}

function wrong(senseId: string, daysAgo: number): ReviewEntry {
  return {
    cardId: `${senseId}#meaning`, senseId, at: new Date(now.getTime() - daysAgo * 86400000), mode: 'choice',
    selfScore: 0, finalScore: 0, correct: false, typo: false, usedTranslation: false, usedHint: false,
    knownShortcut: false, durationMs: 1000,
  }
}

const right = (senseId: string, daysAgo: number): ReviewEntry => ({ ...wrong(senseId, daysAgo), correct: true })

describe('pickWeakWords', () => {
  it('takes only words that keep going wrong, worst first', () => {
    const cards = [card('one', 0), card('stubborn', 0), card('forgot', 0), card('sameDay', 0), card('form', 0)]
    const reviews = [
      wrong('one', 1),
      wrong('stubborn', 2), wrong('stubborn', 9), wrong('stubborn', 20),
      right('forgot', 50), wrong('forgot', 40), right('forgot', 30), wrong('forgot', 5),
      wrong('sameDay', 1), wrong('sameDay', 1), wrong('sameDay', 1),
      { ...wrong('form', 1), errorKind: 'third-person' }, { ...wrong('form', 3), errorKind: 'extra-s' }, { ...wrong('form', 5), errorKind: 'past' },
    ] as ReviewEntry[]
    // One slip, three misses on one day and form mistakes (-s, -ed) are not struggles.
    expect(pickWeakWords(cards, reviews, now)).toEqual(['forgot', 'stubborn'])
  })

  it('misses older than 30 days do not make a word stubborn', () => {
    expect(pickWeakWords([card('old', 0)], [wrong('old', 2), wrong('old', 10), wrong('old', 35)], now)).toEqual([])
  })

  it('puts the words marked with 🚨 first, even without mistakes', () => {
    const cards = [card('stubborn', 0), card('marked', 0)]
    const reviews = [wrong('stubborn', 2), wrong('stubborn', 9), wrong('stubborn', 20)]
    expect(workshopQueue(cards, reviews, now, 10, [], [{ senseId: 'marked', at: now }])).toEqual([
      { senseId: 'marked', returned: false, marked: true },
      { senseId: 'stubborn', returned: false, marked: false },
    ])
  })
})

describe('struggling', () => {
  it('counts a forgotten word only when a right answer came on an earlier day', () => {
    const cardId = 'x#meaning'
    const at = (d: number) => new Date(now.getTime() - d * 86400000)
    const sameDay = [{ cardId, at: at(3), correct: true }, { cardId, at: new Date(at(3).getTime() + 60000), correct: false }]
    expect(struggling(sameDay, now).forgotDays).toBe(0)
    expect(struggling([{ cardId, at: at(4), correct: true }, { cardId, at: at(3), correct: false }], now).forgotDays).toBe(1)
  })
})

describe('workshopReason', () => {
  const boss = (daysAgo: number): BossAttempt => ({ phaseId: 'en:a1:01', at: new Date(now.getTime() - daysAgo * 86400000), correct: 18, total: 20, passed: true })
  const last = { at: new Date(now.getTime() - 10 * 86400000), senseIds: [], produced: [] }
  it('needs enough weak words', () => {
    expect(workshopReason(2, undefined, [], now)).toBeNull()
    expect(workshopReason(5, undefined, [], now)).toBe('first')
  })
  it('suggests after a city or a month', () => {
    expect(workshopReason(5, last, [boss(20)], now)).toBeNull()
    expect(workshopReason(5, last, [boss(2)], now)).toBe('city')
    expect(workshopReason(5, { ...last, at: new Date(now.getTime() - 31 * 86400000) }, [], now)).toBe('monthly')
    expect(workshopReason(5, last, [{ ...boss(2), phaseId: 'school:cnh' }], now)).toBeNull()
  })
})

describe('usesWord', () => {
  it('finds any form of the word', () => {
    expect(usesWord('Yesterday I went to the beach.', ['go', 'goes', 'went', 'gone'])).toBe(true)
    expect(usesWord('I like the ocean.', ['go', 'goes', 'went', 'gone'])).toBe(false)
    expect(usesWord('We will check in at noon', ['check in'])).toBe(true)
  })
})
