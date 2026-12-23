import { createEmptyCard, State } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import { cities, phases } from '../content/index.ts'
import type { StudyCard } from '../db/db.ts'
import { bossGoals, fuel, missingGoals, levelOf, routeProgress, studyOpening, totalKm, unlockedPhaseIds } from './progress.ts'

const now = new Date('2026-11-28T12:00:00Z')

function card(senseId: string, scheduledDays: number, state = State.Review): StudyCard {
  return {
    id: `${senseId}#meaning`, senseId, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0,
    source: 'route', fsrs: { ...createEmptyCard(now), state, scheduled_days: scheduledDays }, createdAt: now,
  }
}

describe('Km and fuel', () => {
  it('adds up the days and never goes negative', () => {
    const days = [{ date: '2026-11-27', activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 120 }, { date: '2026-11-28', activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 30 }]
    expect(totalKm(days)).toBe(150)
    expect(fuel(150, 200)).toBe(0)
  })
  it('levels need 100 km more each time', () => {
    expect(levelOf(0)).toEqual({ level: 1, kmIntoLevel: 0, kmForNext: 100 })
    expect(levelOf(150)).toEqual({ level: 2, kmIntoLevel: 50, kmForNext: 200 })
    expect(levelOf(300).level).toBe(3)
  })
})

describe('routeProgress', () => {
  it('counts colors per city and opens the boss with every word seen, 80% yellow or green and 30% green', () => {
    const senses = phases[0].senses
    const cards = senses.slice(0, 40).map((s, i) => card(s.id, i < 15 ? 30 : 5))
    for (const s of senses.slice(40)) cards.push(card(s.id, 0, State.Learning))
    const [first, second] = routeProgress(cities, phases, cards, [])
    expect(first.learned).toBe(15)
    expect(first.learning).toBe(25)
    expect(first.discovering).toBe(senses.length - 40)
    expect(first.seen).toBe(senses.length)
    expect(first.share).toBeCloseTo(40 / senses.length)
    expect(first.goals).toEqual(bossGoals(senses.length))
    expect(first.goalsMet).toBe(true)
    expect(first.bossReady).toBe(true)
    expect(first.status).toBe('current')
    // Every word seen and 80% yellow or green: the next city already opens for study (its boss waits).
    expect(second.status).toBe('early')
  })
  it('needs the green goal too: 80% yellow alone does not open the boss', () => {
    const senses = phases[0].senses
    const allYellow = senses.slice(0, 50).map((s) => card(s.id, 5))
    expect(routeProgress(cities, phases, allYellow, [])[0].bossReady).toBe(false)
    const fewGreen = senses.slice(0, 45).map((s, i) => card(s.id, i < 14 ? 30 : 5))
    expect(routeProgress(cities, phases, fewGreen, [])[0].bossReady).toBe(false)
  })
  it('counts the firm yellow and green words of a city (the tones of its bar)', () => {
    const senses = phases[0].senses
    const cards = [card(senses[0].id, 70), card(senses[1].id, 30), card(senses[2].id, 10), card(senses[3].id, 3)]
    expect(routeProgress(cities, phases, cards, [])[0].firm).toEqual({ learning: 1, learned: 1 })
  })
  it('needs every word seen: one word never answered keeps the boss closed', () => {
    const senses = phases[0].senses
    const allButOne = senses.slice(1).map((s, i) => card(s.id, i < 20 ? 30 : 5))
    expect(routeProgress(cities, phases, allButOne, [])[0]).toMatchObject({ seen: senses.length - 1, goalsMet: false, bossReady: false })
  })
  it('a boss that opened once stays open, remembered or already faced', () => {
    const fewGreen = phases[0].senses.slice(0, 40).map((s) => card(s.id, 5))
    const id = cities[0].phaseId
    expect(routeProgress(cities, phases, fewGreen, [], undefined, [id])[0]).toMatchObject({ goalsMet: false, bossReady: true })
    const lost = { phaseId: id, at: now, correct: 5, total: 20, passed: false }
    expect(routeProgress(cities, phases, fewGreen, [lost])[0].bossReady).toBe(true)
  })
  it('says what is still missing, leaving out the goals already met', () => {
    const goals = bossGoals(30)
    expect(missingGoals({ goals, seen: 28, learning: 28, learned: 0 })).toEqual(['ver 2 palavras pela primeira vez', 'mais 9 verdes'])
    expect(missingGoals({ goals, seen: 30, learning: 22, learned: 1 })).toEqual(['mais 1 amarela ou verde', 'mais 8 verdes'])
    expect(missingGoals({ goals, seen: 30, learning: 15, learned: 9 })).toEqual([])
  })
  it('rounds the goals up', () => {
    expect(bossGoals(50)).toEqual({ seen: 50, ready: 40, green: 15 })
    expect(bossGoals(49)).toEqual({ seen: 49, ready: 40, green: 15 })
    expect(bossGoals(30)).toEqual({ seen: 30, ready: 24, green: 9 })
    expect(bossGoals(0)).toEqual({ seen: 0, ready: 0, green: 0 })
  })
  it('a beaten boss completes the city and moves the motorhome on', () => {
    const [first, second] = routeProgress(cities, phases, [], [{ phaseId: cities[0].phaseId, at: now, correct: 18, total: 20, passed: true }])
    expect(first.status).toBe('done')
    expect(second.status).toBe('current')
  })
})

describe('cities open from the start', () => {
  it('opens the whole A1 leg for intermediate and advanced travelers', () => {
    const a1 = cities.filter((c) => c.cefr === 'A1')
    const open = unlockedPhaseIds(cities, [], 'intermediate')
    expect(a1.every((c) => open.has(c.phaseId))).toBe(true)
    expect(open.has(cities.find((c) => c.cefr === 'A2')!.phaseId)).toBe(false)
    expect(unlockedPhaseIds(cities, [], 'beginner').size).toBe(1)
  })
  it('shows the other A1 cities as open, not locked', () => {
    const progress = routeProgress(cities, phases, [], [], 'advanced')
    expect(progress[0].status).toBe('current')
    expect(progress[1].status).toBe('open')
    expect(progress.find((p) => p.city.cefr === 'A2')!.status).toBe('ahead')
  })
})

describe('cities open for study ahead of the motorhome', () => {
  // Every word of a city seen and yellow (5 days): the study goals, without the green share.
  const yellow = (i: number) => phases.find((p) => p.id === cities[i].phaseId)!.senses.map((s) => card(s.id, 5))
  const won = (i: number) => ({ phaseId: cities[i].phaseId, at: now, correct: 18, total: 20, passed: true })
  const ids = (n: number) => cities.slice(0, n).map((c) => c.phaseId)

  it('opens the next city once the current one has every word seen and 80% yellow or green', () => {
    expect([...unlockedPhaseIds(cities, [], undefined, { phases, cards: [] })]).toEqual(ids(1))
    expect([...unlockedPhaseIds(cities, [], undefined, { phases, cards: yellow(0) })]).toEqual(ids(2))
    const almost = yellow(0).slice(1)
    expect([...unlockedPhaseIds(cities, [], undefined, { phases, cards: almost })]).toEqual(ids(1))
  })
  it('opens at most two cities past the motorhome, until its boss falls', () => {
    const cards = [...yellow(0), ...yellow(1), ...yellow(2)]
    expect([...unlockedPhaseIds(cities, [], undefined, { phases, cards })]).toEqual(ids(3))
    expect([...unlockedPhaseIds(cities, [won(0)], undefined, { phases, cards })]).toEqual(ids(4))
  })
  it('keeps a city already started open, and leaves bosses out without the study state', () => {
    const started = [card(phases.find((p) => p.id === cities[1].phaseId)!.senses[0].id, 1)]
    expect(unlockedPhaseIds(cities, [], undefined, { phases, cards: started }).has(cities[1].phaseId)).toBe(true)
    expect([...unlockedPhaseIds(cities, [])]).toEqual(ids(1))
  })
  it('never crosses into the next leg: its cities wait for the customs', () => {
    const lastA1 = cities.findIndex((c, i) => c.cefr === 'A1' && cities[i + 1]?.cefr !== 'A1')
    const a1Cards = cities.slice(0, lastA1 + 1).flatMap((_, i) => yellow(i))
    const allA1Won = cities.slice(0, lastA1 + 1).map((_, i) => won(i))
    const firstA2 = cities[lastA1 + 1].phaseId
    // Last A1 city current with every word yellow: nothing of A2 opens.
    expect(unlockedPhaseIds(cities, allA1Won.slice(0, -1), undefined, { phases, cards: a1Cards }).has(firstA2)).toBe(false)
    // Last A1 boss beaten, customs not passed yet: still closed.
    expect(unlockedPhaseIds(cities, allA1Won, undefined, { phases, cards: a1Cards }).has(firstA2)).toBe(false)
  })
  it('marks them early on the map and says what opens the next one', () => {
    const progress = routeProgress(cities, phases, [...yellow(0), ...yellow(1)], [])
    expect(progress.slice(0, 4).map((p) => p.status)).toEqual(['current', 'early', 'early', 'ahead'])
    expect(studyOpening(progress, 3)).toEqual({ goalsOf: cities[2], bossOf: cities[0] })
    expect(studyOpening(progress, 4)).toBeNull()
    const one = routeProgress(cities, phases, yellow(0).slice(1), [])
    expect(studyOpening(one, 1)).toEqual({ goalsOf: cities[0], bossOf: undefined })
  })
})
