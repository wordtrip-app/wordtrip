import { createEmptyCard, State } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import type { Sense } from '../content/types.ts'
import type { ReviewEntry, StudyCard, StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { accuracy, dueAfter, heatShades, forecastOrigins, answerTally, tallyText, firmCounts, forecast, groupByTopic, hardestWords, lightCounts, minutesPerDay, streak, studyAverages, topicStats, worstFirst, type HardWord } from './stats.ts'
import { TOPIC_PT } from './preview.ts'

const now = new Date(2026, 11, 5, 12)
const DAY = 86_400_000
const day = (offset: number, extra: Partial<StudyDay> = {}): StudyDay => ({
  date: localDate(new Date(+now + offset * DAY)), activeSeconds: 600, cardsReviewed: 10, newCards: 2, xp: 20, exerciseDone: true, ...extra,
})
const card = (id: string, extra: Partial<StudyCard['fsrs']> = {}): StudyCard => ({
  id: `${id}#meaning`, senseId: id, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0, source: 'phase',
  fsrs: { ...createEmptyCard(now), ...extra }, createdAt: now,
} as unknown as StudyCard)
const review = (senseId: string, correct: boolean, offsetDays = 0): ReviewEntry => ({
  cardId: `${senseId}#meaning`, senseId, at: new Date(+now + offsetDays * DAY), mode: 'choice', selfScore: 5, finalScore: 5,
  correct, typo: false, usedTranslation: !correct, usedHint: false, knownShortcut: false, durationMs: 1000,
} as ReviewEntry)
const senses = new Map<string, Sense>([
  ['a', { id: 'a', lemma: 'apple', topics: ['food'] } as unknown as Sense],
  ['b', { id: 'b', lemma: 'bus', topics: ['transport'] } as unknown as Sense],
])

describe('stats', () => {
  it('counts cards by traffic light', () => {
    const counts = lightCounts([card('a'), card('b', { state: State.Review, scheduled_days: 30 }), card('c', { state: State.Relearning, missed: true })])
    // A card never answered ('a') has no light.
    expect(counts).toEqual({ discovering: 1, learning: 0, learned: 1 })
  })

  it('counts the streak from today or yesterday', () => {
    expect(streak([day(0), day(-1), day(-2), day(-4)], now)).toBe(3)
    expect(streak([day(-1), day(-2)], now)).toBe(2)
    expect(streak([day(-2)], now)).toBe(0)
  })

  it('lists minutes for the last 7 days, oldest first', () => {
    const bars = minutesPerDay([day(0, { activeSeconds: 900 })], now)
    expect(bars).toHaveLength(7)
    expect(bars[6].value).toBe(15)
    expect(bars[0].value).toBe(0)
  })

  it('averages minutes per study day, in the week and in the history, days off left out', () => {
    // 10 min on day -19, 20 min on day -2 and 30 min today.
    const days = [day(-19, { activeSeconds: 600 }), day(-2, { activeSeconds: 1200 }), day(0, { activeSeconds: 1800 })]
    expect(studyAverages(days, now)).toEqual({ week: 25, history: 20 })
    expect(studyAverages([], now)).toEqual({ week: 0, history: 0 })
  })

  it('counts the firm yellow (back in 8 to 20 days) and green (60 days or more) words', () => {
    const review = (days: number) => card('x', { state: State.Review, scheduled_days: days, missed: false })
    expect(firmCounts([review(3), review(8), review(20), review(25), review(59), review(60), review(120)])).toEqual({ learning: 2, learned: 2 })
  })

  it('puts overdue reviews in today', () => {
    const bars = forecast([card('a', { due: new Date(+now - 3 * DAY) }), card('b', { due: new Date(+now + 2 * DAY) })], now)
    expect(bars[0].value).toBe(1)
    expect(bars[2].value).toBe(1)
  })

  it('moves the reviews that do not fit in today\'s plan to tomorrow, in the light tone', () => {
    const cards = [card('a', { due: new Date(+now - DAY) }), card('b', { due: new Date(+now - DAY) }), card('c', { due: new Date(+now + DAY) })]
    const bars = forecast(cards, now, 1)
    expect(bars[0]).toMatchObject({ value: 2, carried: 1 })
    expect(bars[1]).toMatchObject({ value: 2, carried: 1 })
    expect(forecast(cards, now, 5)[0].carried).toBeUndefined()
  })

  it('measures accuracy over the last 30 days', () => {
    expect(accuracy([review('a', true), review('a', false), review('a', false, -40)], now)).toEqual({ answers: 2, correct: 1, withTranslation: 1 })
  })

  it('ranks the hardest words by mistakes', () => {
    const hard = hardestWords([card('b'), card('a')], [review('a', false), review('a', false), review('b', true), review('b', false)], senses)
    expect(hard.map((h) => [h.sense.lemma, h.mistakes])).toEqual([['apple', 2], ['bus', 1]])
  })

  it('counts a forgotten word once, not as a wrong answer plus a lapse', () => {
    expect(hardestWords([card('a', { lapses: 1 })], [review('a', false)], senses)[0].mistakes).toBe(1)
    expect(hardestWords([card('a', { lapses: 1 })], [{ ...review('a', false), errorKind: 'third-person' }], senses)).toEqual([])
  })

  it('leaves form mistakes (-s, -ed) out of the hardest words', () => {
    const hard = hardestWords([card('a')], [{ ...review('a', false), errorKind: 'third-person' }], senses)
    expect(hard).toEqual([])
  })

  it('groups items by the first theme of their word, words without a theme last', () => {
    const items = [...senses.values()]
    const groups = groupByTopic([...items, { ...items[0], id: 'x', topics: [] }], (s) => s, TOPIC_PT)
    expect(groups.at(-1)?.name).toBe('Outras')
    expect(groups.flatMap((g) => g.items)).toHaveLength(items.length + 1)
  })

  describe('hard words by theme', () => {
    const base = [...senses.values()][0]
    const red = { state: State.Relearning, missed: true } as Partial<StudyCard['fsrs']>
    const yellow = { state: State.Review, scheduled_days: 5 }
    const hard = (topic: Sense['topics'][number] | undefined, mistakes: number, fsrs = yellow as Partial<StudyCard['fsrs']>): HardWord => ({ sense: { ...base, topics: topic ? [topic] : [] }, card: card('x', fsrs), mistakes })
    const order = (list: HardWord[]) => groupByTopic(list, (w) => w.sense, TOPIC_PT, worstFirst).map((g) => g.name)

    it('puts one word with many mistakes above a theme with many easier words', () => {
      expect(order([hard('food', 4), hard('food', 4), hard('food', 2), hard('food', 2), hard('home', 8)])).toEqual(['casa', 'comida'])
    })
    it('does not let the easy words of a theme pull its hardest one down', () => {
      expect(order([hard('animals', 3), hard('work', 8), hard('work', 1), hard('work', 1), hard('work', 1)])).toEqual(['trabalho', 'animais'])
    })
    it('puts themes with red words first, by the mistakes of the red word and not by how many are red', () => {
      expect(order([hard('health', 9), hard('food', 1, red), hard('food', 1, red), hard('home', 5, red)])).toEqual(['casa', 'comida', 'saúde'])
    })
    it('ignores the mistakes of a word that is no longer red when the theme has a red one', () => {
      expect(order([hard('food', 9), hard('food', 1, red), hard('home', 5, red)])).toEqual(['casa', 'comida'])
    })
    it('breaks ties by the next word, then size, then name, "Outras" last', () => {
      expect(order([hard('food', 3), hard('food', 1), hard('home', 3), hard('home', 2)])).toEqual(['casa', 'comida'])
      expect(order([hard('food', 3), hard('home', 3), hard('home', 2)])).toEqual(['casa', 'comida'])
      expect(order([hard(undefined, 3), hard('work', 3), hard('food', 3)])).toEqual(['comida', 'trabalho', 'Outras'])
    })
    it('lists the red words first inside the theme', () => {
      const [group] = groupByTopic([hard('food', 9), hard('food', 1, red), hard('food', 2, red)], (w) => w.sense, TOPIC_PT, worstFirst)
      expect(group.items.map((w) => w.mistakes)).toEqual([2, 1, 9])
    })
  })

  it('looks 60 days ahead and counts what comes later', () => {
    const cards = [card('a', { due: new Date(+now + 59 * DAY) }), card('b', { due: new Date(+now + 60 * DAY) }), card('c', { due: new Date(+now + 200 * DAY) })]
    const bars = forecast(cards, now, undefined, 60)
    expect(bars).toHaveLength(60)
    expect(bars[59].value).toBe(1)
    expect(dueAfter(cards, bars[59].date)).toBe(2)
  })

  it('shades the forecast by quarters of the days, so a few full days do not flatten the rest', () => {
    expect(heatShades([80, 60, 0, 8, 6, 5, 4, 2, 1])).toEqual([4, 4, 0, 3, 3, 2, 2, 1, 1])
    expect(heatShades([0, 0])).toEqual([0, 0])
    expect(heatShades([3, 3])).toEqual([4, 4])
  })

  it('sums a forecast day by where the words come from, overdue ones today', () => {
    const due = (id: string, offset: number) => card(id, { due: new Date(+now + offset * DAY), state: 2 })
    const cards = [due('a', -3), due('b', 0.1), due('c', 1), due('d', 1), due('e', 1)]
    const origin = (c: StudyCard) => (c.senseId === 'e' ? 'B' : 'A')
    expect(forecastOrigins(cards, now, localDate(now), origin)).toEqual([{ title: 'A', count: 2 }])
    expect(forecastOrigins(cards, now, localDate(new Date(+now + DAY)), origin)).toEqual([{ title: 'A', count: 2 }, { title: 'B', count: 1 }])
  })

  it('groups cards and answers by topic', () => {
    const topics = topicStats([card('a'), card('b')], [review('a', true), review('a', false)], senses)
    expect(topics.find((t) => t.topic === 'food')).toMatchObject({ total: 1, answers: 2, correct: 1 })
  })

  it('counts a word with two topics once, so the topics add up to the words', () => {
    const two = new Map([['a', { topics: ['actions', 'food'] }], ['b', { topics: ['food'] }], ['c', { topics: [] }]] as unknown as [string, Sense][])
    const topics = topicStats([card('a'), card('b'), card('c')], [], two)
    expect(topics.map((t) => [t.topic, t.total])).toEqual([['actions', 1], ['food', 1], ['other', 1]])
  })

  it('counts the firm yellow and green words of each topic', () => {
    const senses = new Map([['a', { topics: ['food'] }], ['b', { topics: ['food'] }]] as [string, Sense][])
    const firmGreen = card('a', { state: State.Review, scheduled_days: 70, missed: false })
    const fragileYellow = card('b', { state: State.Review, scheduled_days: 3, missed: false })
    expect(topicStats([firmGreen, fragileYellow], [], senses)[0].firm).toEqual({ learning: 0, learned: 1 })
  })
})

describe('lastWeek', () => {
  it('sums the last 7 days only', async () => {
    const { lastWeek } = await import('./stats.ts')
    const week = lastWeek([day(0, { xp: 100, activeSeconds: 600 }), day(-6, { xp: 50 }), day(-7, { xp: 999 })], now)
    expect(week.km).toBe(150)
    expect(week.minutes).toBe(20)
  })
})

describe('answer tally', () => {
  it('counts right and wrong answers of a sense and leaves out a zero', () => {
    const r = (senseId: string, correct: boolean) => ({ senseId, correct }) as ReviewEntry
    const tally = answerTally([r('a', true), r('a', false), r('a', false), r('b', true)], 'a')
    expect(tally).toEqual({ right: 1, wrong: 2 })
    expect(tallyText(tally)).toBe('2 erros · 1 acerto')
    expect(tallyText({ right: 3, wrong: 0 })).toBe('3 acertos')
    expect(tallyText({ right: 0, wrong: 0 })).toBe('')
  })
})
