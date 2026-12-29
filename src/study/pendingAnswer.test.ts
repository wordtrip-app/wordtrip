import 'fake-indexeddb/auto'
import { Rating } from 'ts-fsrs'
import { beforeEach, expect, it, vi } from 'vitest'
import { phases } from '../content/index.ts'
import { db } from '../db/db.ts'
import { commitAnswer, keepPendingAnswer, savePendingAnswer, type PendingAnswer } from './pendingAnswer.ts'
import { applyReview, newStudyCard } from './scheduler.ts'
import { localDate } from './session.ts'

const at = new Date('2026-11-27T10:00:00')

function wrongAnswer(): PendingAnswer {
  const card = applyReview(newStudyCard(phases[0].senses[0].id, 'route', at), Rating.Again, 0, false, at)
  return {
    card, isNew: true,
    review: { cardId: card.id, senseId: card.senseId, at, mode: 'typing', selfScore: 2, finalScore: 2, correct: false, typo: false, usedTranslation: false, usedHint: false, knownShortcut: false, durationMs: 1000 },
  }
}

beforeEach(async () => {
  const items = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => items.get(k) ?? null, setItem: (k: string, v: string) => void items.set(k, v), removeItem: (k: string) => void items.delete(k),
  })
  vi.resetModules()
  await db.delete()
  await db.open()
})

it('saves the grade of a card left without Continuar, only once', async () => {
  keepPendingAnswer(wrongAnswer())
  await Promise.all([savePendingAnswer(), savePendingAnswer()])
  await savePendingAnswer()
  expect(await db.reviews.count()).toBe(1)
  expect(await db.cards.count()).toBe(1)
  expect((await db.days.get(localDate(at)))?.newCards).toBe(1)
})

it('counts Continuar and leaving the screen as one answer', async () => {
  const answer = wrongAnswer()
  keepPendingAnswer(answer)
  expect(await commitAnswer(answer)).toBeGreaterThan(0)
  keepPendingAnswer(answer)
  await savePendingAnswer()
  expect(await db.reviews.count()).toBe(1)
})

it('saves it on the next opening when the phone closed the app, with real dates', async () => {
  const answer = wrongAnswer()
  keepPendingAnswer(answer)
  // A fresh copy of the module has nothing in memory, like the app just opened.
  const reopened = await import('./pendingAnswer.ts')
  await reopened.savePendingAnswer()
  const card = await db.cards.get(answer.card.id)
  expect(card?.fsrs.due).toEqual(answer.card.fsrs.due)
  expect((await db.reviews.toArray())[0].at).toEqual(at)
  await savePendingAnswer()
  expect(await db.reviews.count()).toBe(1)
})
