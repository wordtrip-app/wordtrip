import { db, getSettings } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { CARD_POINTS, canScore, kmGain, recordId, type CardRecord } from './game.ts'

// 🕵️ Who am I?: saves each card's best mark (a schoolLessons row `whoami:<card id>`, so it goes in
// the backup) and pays only what goes past it, in km and ⛽. Also keeps the decks picked on the map.

/**
 * Saves a finished card (points = 0 when lost) and returns the km won. A card that cannot score
 * now (played less than 7 days ago) is training: nothing changes and it gives no km.
 */
export async function finishCard(cardId: string, points: number, now = new Date()): Promise<number> {
  return db.transaction('rw', db.schoolLessons, db.days, db.practiceLog, async () => {
    const id = recordId(cardId)
    const previous = await db.schoolLessons.get(id)
    const record: CardRecord | undefined = previous ? { best: previous.best, playedAt: previous.playedAt } : undefined
    if (!canScore(record, now)) return 0
    const km = kmGain(points, record)
    await db.schoolLessons.put({ ...previous, id, best: Math.max(points, record?.best ?? 0), total: CARD_POINTS, playedAt: now })
    const date = localDate(now)
    const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
    await db.days.put({ ...day, xp: day.xp + km, gameKm: (day.gameKm ?? 0) + km })
    await db.practiceLog.add({ at: now, source: 'whoami', km, detail: cardId })
    return km
  })
}

/** Opens a deck with one of the choices earned on the map. */
export async function pickDeck(deckId: string) {
  const settings = await getSettings()
  const picked = settings.whoAmIDecks ?? []
  if (!picked.includes(deckId)) await db.settings.put({ ...settings, whoAmIDecks: [...picked, deckId] })
}
