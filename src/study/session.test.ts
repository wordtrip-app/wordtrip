import 'fake-indexeddb/auto'
import { liveQuery } from 'dexie'
import { Rating } from 'ts-fsrs'
import { beforeEach, describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { db, DEFAULT_SETTINGS } from '../db/db.ts'
import { applyReview, newStudyCard } from './scheduler.ts'
import { buildQueue, dailySplit, dayPlan, distractors, endOfDay, saveAnswer, usesReviewSlot, interleave, localDate, nextRecovery, packDailyLimit, packNewRoom, planToday } from './session.ts'

const now = new Date('2026-11-27T10:00:00')

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('day plan', () => {
  it('gives the empty review slots to new words on the first day, up to half the goal', async () => {
    const plan = await dayPlan(now)
    expect(plan).toMatchObject({ reviewsDue: 0, reviewsPlanned: 0, newRemaining: 7, recovery: false })
  })

  it('leaves the route\'s new words alone when shop-pack words were studied', async () => {
    await db.days.put({ date: localDate(now), activeSeconds: 0, cardsReviewed: 10, newCards: 10, packNewCards: 10, xp: 0 })
    expect((await dayPlan(now)).newRemaining).toBe(7)
  })

  it('splits the daily goal 70/30, reviews rounded down', () => {
    expect(dailySplit(15)).toEqual({ reviews: 10, fresh: 5 })
    expect(dailySplit(50)).toEqual({ reviews: 35, fresh: 15 })
    expect(dailySplit(10)).toEqual({ reviews: 7, fresh: 3 })
  })

  it('plans the day: overflow reviews wait, done cards count', () => {
    expect(planToday(15, 30, 0, 0, false)).toEqual({ reviewsPlanned: 10, newRoom: 5 })
    expect(planToday(15, 30, 4, 2, false)).toEqual({ reviewsPlanned: 6, newRoom: 3 })
    // 50 a day: 35 review slots; with 34 due, the free slot goes to new words (15 + 1).
    expect(planToday(50, 34, 0, 0, false)).toEqual({ reviewsPlanned: 34, newRoom: 16 })
    expect(planToday(15, 8, 0, 0, false)).toEqual({ reviewsPlanned: 8, newRoom: 7 })
    expect(planToday(15, 40, 0, 0, true)).toEqual({ reviewsPlanned: 15, newRoom: 0 })
  })

  it('turns recovery on above the goal and off once reviews fit the day', () => {
    expect(nextRecovery(false, 15, 15)).toBe(false)
    expect(nextRecovery(false, 16, 15)).toBe(true)
    expect(nextRecovery(true, 11, 15)).toBe(true)
    expect(nextRecovery(true, 10, 15)).toBe(false)
  })

  it('keeps new cards paused while recovery is on and the backlog is still above the review slots', async () => {
    const senses = phases[0].senses
    const past = new Date('2026-11-01T10:00:00')
    const cards = senses.map((s) => applyReview(newStudyCard(s.id, 'route', past), Rating.Good, 8, true, past))
    await db.cards.bulkPut(cards)
    await db.settings.put({ ...DEFAULT_SETTINGS, recoveryActive: true })
    const plan = await dayPlan(now)
    expect(plan.reviewsDue).toBe(50)
    expect(plan.recovery).toBe(true)
    expect(plan.newRemaining).toBe(0)
  })

  it('turns recovery on from inside a live query (the Home screen) without breaking it', async () => {
    const past = new Date('2026-11-01T10:00:00')
    await db.cards.bulkPut(phases[0].senses.map((s) => applyReview(newStudyCard(s.id, 'route', past), Rating.Good, 8, true, past)))
    const plan = await new Promise<Awaited<ReturnType<typeof dayPlan>>>((resolve, reject) => {
      const sub = liveQuery(() => dayPlan(now)).subscribe({ next: (p) => { sub.unsubscribe(); resolve(p) }, error: reject })
    })
    expect(plan.recovery).toBe(true)
    await new Promise((r) => setTimeout(r, 20))
    expect((await db.settings.get('app'))?.recoveryActive).toBe(true)
  })
})

describe('reviews due on a day', () => {
  const studied = (id: string, due: Date, lastReview = new Date('2026-11-20T10:00:00')) => {
    const card = applyReview(newStudyCard(id, 'route', lastReview), Rating.Good, 8, true, lastReview)
    return { ...card, fsrs: { ...card.fsrs, due, last_review: lastReview } }
  }

  it('brings tonight\'s reviews into the morning plan', async () => {
    const [a, b] = phases[0].senses
    await db.cards.bulkPut([studied(a.id, new Date('2026-11-27T21:00:00')), studied(b.id, new Date('2026-11-28T08:00:00'))])
    expect((await dayPlan(now)).reviewsDue).toBe(1)
    expect(endOfDay(now).getDate()).toBe(27)
  })

  it('uses a review slot only for the first answer of a card due today', () => {
    const id = phases[0].senses[0].id
    expect(usesReviewSlot(studied(id, new Date('2026-11-27T21:00:00')), now)).toBe(true)
    expect(usesReviewSlot(studied(id, new Date('2026-12-05T10:00:00')), now)).toBe(false)
    expect(usesReviewSlot(studied(id, new Date('2026-11-27T10:10:00'), new Date('2026-11-27T09:00:00')), now)).toBe(false)
    expect(usesReviewSlot(undefined, now)).toBe(false)
  })

  it('keeps the daily goal for due reviews when training cards that were not due', async () => {
    const [a, b] = phases[0].senses
    await db.cards.bulkPut([studied(a.id, new Date('2026-11-27T21:00:00')), studied(b.id, new Date('2026-12-05T10:00:00'))])
    const notDue = (await db.cards.get(`${b.id}#meaning`))!
    const review = { cardId: notDue.id, senseId: b.id, at: now, mode: 'choice' as const, selfScore: 8, finalScore: 8, correct: true, typo: false, usedTranslation: false, usedHint: false, knownShortcut: false, durationMs: 1000 }
    await saveAnswer(applyReview(notDue, Rating.Good, 8, true, now), review, false)
    const day = await db.days.get(localDate(now))
    expect(day).toMatchObject({ cardsReviewed: 1, dueReviewsDone: 0 })
    expect((await dayPlan(now)).reviewsPlanned).toBe(1)
  })
})

describe('session queue', () => {
  it('brings the day\'s share of reviews and spreads the new words among them', async () => {
    const past = new Date('2026-11-01T10:00:00')
    const reviewed = phases[0].senses.slice(0, 12).map((s) => applyReview(newStudyCard(s.id, 'route', past), Rating.Good, 8, true, past))
    await db.cards.bulkPut(reviewed)
    const queue = await buildQueue('mixed', now)
    expect(queue.filter((q) => !q.isNew)).toHaveLength(10)
    expect(queue.filter((q) => q.isNew)).toHaveLength(5)
    expect(queue.slice(0, 6).map((q) => q.isNew)).toEqual([false, false, true, false, false, true])
    expect(await buildQueue('reviews', now)).toHaveLength(12)
  })

  it('revisits a city: its studied words, due or not, at most one round', async () => {
    const reviewedAt = new Date('2026-11-26T10:00:00')
    const studied = phases[0].senses.slice(0, 25).map((s) => applyReview(newStudyCard(s.id, 'route', reviewedAt), Rating.Good, 8, true, reviewedAt))
    const other = applyReview(newStudyCard(phases[1].senses[0].id, 'route', reviewedAt), Rating.Good, 8, true, reviewedAt)
    await db.cards.bulkPut([...studied, other])
    const queue = await buildQueue('revisit', now, undefined, phases[0].id)
    expect(queue).toHaveLength(20)
    expect(queue.every((q) => !q.isNew && q.sense.id.length > 0 && studied.some((c) => c.senseId === q.card.senseId))).toBe(true)
  })

  it('interleaves evenly', () => {
    expect(interleave(['r', 'r', 'r', 'r'], ['n', 'n'])).toEqual(['r', 'r', 'n', 'r', 'r', 'n'])
    expect(interleave(['r'], [])).toEqual(['r'])
  })
})

describe('multiple choice', () => {
  it('returns three different wrong options', () => {
    const s = phases[0].senses[0]
    const opts = distractors(s)
    expect(opts).toHaveLength(3)
    expect(opts).not.toContain(s.lemma)
    expect(new Set(opts).size).toBe(3)
  })
})

describe('pack quota', () => {
  const base = { goal: 15, packNewToday: 0, sessionFinished: true, recovery: false, studied: 12 }
  it('is as big as the route new words, at least 5', () => {
    expect(packDailyLimit(10)).toBe(5)
    expect(packDailyLimit(15)).toBe(5)
    expect(packDailyLimit(50)).toBe(15)
    expect(packDailyLimit(100)).toBe(30)
  })
  it('gives 10 new words the first time, even before the daily session or in recovery', () => {
    expect(packNewRoom({ ...base, studied: 0, sessionFinished: false })).toEqual({ room: 10 })
    expect(packNewRoom({ ...base, studied: 0, recovery: true, packNewToday: 5 })).toEqual({ room: 10 })
  })
  it('keeps the rest of the tasting when the first session stopped halfway', () => {
    expect(packNewRoom({ ...base, studied: 2, sessionFinished: false })).toEqual({ room: 8 })
    expect(packNewRoom({ ...base, studied: 9, packNewToday: 9 })).toEqual({ room: 1 })
    expect(packNewRoom({ ...base, studied: 10, sessionFinished: false })).toEqual({ room: 0, block: 'session' })
  })
  it('opens only after the daily session', () => {
    expect(packNewRoom({ ...base, sessionFinished: false })).toEqual({ room: 0, block: 'session' })
    expect(packNewRoom(base)).toEqual({ room: 5 })
  })
  it('stops when the quota is used, and in recovery mode', () => {
    expect(packNewRoom({ ...base, goal: 50, packNewToday: 6 })).toEqual({ room: 9 })
    expect(packNewRoom({ ...base, packNewToday: 5 })).toEqual({ room: 0, block: 'quota' })
    expect(packNewRoom({ ...base, recovery: true })).toEqual({ room: 0, block: 'recovery' })
  })
  it('brings at most 10 per session', () => {
    expect(packNewRoom({ ...base, goal: 100 })).toEqual({ room: 10 })
  })
})
