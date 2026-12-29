import { State } from 'ts-fsrs'
import { allSenses, cities, getPhaseOfSense, packs, phaseCards, phases, wildcards } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { db, DB_NAME, getSettings, type ReviewEntry, type StudyCard } from '../db/db.ts'
import { DETOUR_NEW_PER_SESSION } from '../detour/detour.ts'
import { explorerSenses } from '../explorer/explorer.ts'
import { elides, startAfter } from '../content/fr/elision.ts'
import { startOf, startsAfter } from '../content/it/elision.ts'
import { isFrench, isItalian } from '../language.ts'
import { unlockedPhaseIds } from '../game/progress.ts'
import { answeredToday, newStudyCard, retrievability } from './scheduler.ts'
import { cardToAnswer, isSkipped, skippedLine, skippedPerDay } from './skipped.ts'
import { COURSE_FORMS } from './courseForms.ts'
import { formSlot, inSlot } from './examples.ts'
import { cardKmKind } from '../game/km.ts'
import { matchesFilters, pickRound, type RoundRequest } from './customRound.ts'
import { loadRoundCandidates } from './customRoundStore.ts'
import { kmNow } from '../game/kmStore.ts'

/** Share of the daily goal that goes to reviews (rounded down); the rest is new words. */
export const REVIEW_SHARE = 0.7

/** How the daily goal (cards per day) splits: 15 → 10 reviews + 5 new words. */
export function dailySplit(goal: number): { reviews: number; fresh: number } {
  const reviews = Math.floor(goal * REVIEW_SHARE)
  return { reviews, fresh: goal - reviews }
}

/** When there are not enough reviews, their empty slots go to new words, up to half the goal. */
export const newCap = (goal: number) => Math.max(dailySplit(goal).fresh, Math.floor(goal / 2))

/**
 * Backlog protection ("modo recuperação"): new words pause when the overdue reviews are more
 * than the whole daily goal, and come back once they fit in the day's review slots again.
 */
export function nextRecovery(active: boolean, reviewsDue: number, goal: number): boolean {
  if (!active && reviewsDue > goal) return true
  if (active && reviewsDue <= dailySplit(goal).reviews) return false
  return active
}

export function localDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** The last moment of the learner's local day: a review is due on a day, not at an hour. */
export function endOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999)
}

/**
 * Whether an answer uses one of the day's review slots: the card was already studied, was due
 * today and had not been answered yet today. Free training of cards that were not due (Revisitar,
 * Revisões) and the repeats of a mistake in the same session don't use the daily goal. Skipped words
 * (study/skipped.ts) use a slot only when the plan brought them (QueueItem.skipped).
 */
export function usesReviewSlot(before: StudyCard | undefined, at: Date): boolean {
  if (!before || before.fsrs.state === State.New || isSkipped(before)) return false
  return before.fsrs.due <= endOfDay(at) && !answeredToday(before.fsrs, at)
}

export interface QueueItem {
  card: StudyCard
  sense: Sense
  isNew: boolean
  /** A word skipped by a placement test, seen for the first time: graded as a new card, counted as a review. `plan` = it came in the day's plan, not in free training. */
  skipped?: 'plan' | 'training'
  /** A dictation of one of this word's sentences, instead of the word's card (see src/dictation). */
  dictation?: { senseId: string; text: string; pt?: string }
}

export interface DayPlan {
  /** Every review that is due (the "Só revisão" session takes them all). */
  reviewsDue: number
  /** Reviews the daily session still brings today, most at risk first; the rest wait for tomorrow. */
  reviewsPlanned: number
  /** Words skipped by a placement test that today still brings, beside those reviews (in the same slots). */
  skippedPlanned: number
  /** Skipped words still waiting in the line. */
  skippedLeft: number
  newToday: number
  /** New words still allowed today (by the goal), before checking how many are left to learn. */
  newRoom: number
  newRemaining: number
  recovery: boolean
  estimatedMinutes: number
}

/**
 * Reviews due today (until the end of the local day, so the whole day's reviews are there from the
 * morning, overdue ones included), most at risk of being forgotten first.
 */
export async function dueReviews(now: Date): Promise<StudyCard[]> {
  const due = await db.cards.where('fsrs.due').belowOrEqual(endOfDay(now)).toArray()
  return due
    .filter((c) => c.fsrs.state !== State.New && !isSkipped(c))
    .sort((a, b) => retrievability(a.fsrs, now) - retrievability(b.fsrs, now))
}

/** The words skipped by placement tests, in the order they come back. */
async function waitingSkipped(): Promise<StudyCard[]> {
  const cards = await db.cards.where('source').equals('side-trip').toArray()
  return skippedLine(cards.filter((c) => getPhaseOfSense(c.senseId)), (id) => cities.find((c) => c.phaseId === getPhaseOfSense(id)?.id)?.cefr)
}

/** A studied card in the queue; a skipped word comes as the new card it is for the learner. */
const studiedItem = (card: StudyCard, sense: Sense, now: Date, from: 'plan' | 'training' = 'training'): QueueItem =>
  ({ card: cardToAnswer(card, now), sense, isNew: false, ...(isSkipped(card) ? { skipped: from } : {}) })

export interface NewSense {
  sense: Sense
  source: 'route' | 'explorer'
}

/**
 * Route senses not studied yet, in the order of the journey. The learner's own words (Diário) are
 * not here: they are studied only in their deck, song or text, with the extra quota.
 */
export async function unseenSenses(): Promise<NewSense[]> {
  const seen = new Set(await db.cards.toCollection().primaryKeys())
  const isUnseen = (s: Sense) => !seen.has(`${s.id}#meaning`)
  // New route words come only from unlocked cities: the next one opens when a boss is beaten, and
  // up to two more ahead once the city before meets the study goals (intermediate and advanced
  // travelers have the whole A1 leg open from the start).
  const [bosses, profile, cards] = await Promise.all([db.bossAttempts.toArray(), db.profile.get('me'), db.cards.toArray()])
  const open = unlockedPhaseIds(cities, bosses, profile?.level, { phases, cards })
  const route: NewSense[] = phases
    .filter((p) => open.has(p.id))
    .flatMap(phaseCards)
    .filter(isUnseen)
    .map((sense) => ({ sense, source: 'route' }))
  return route
}

/** Content senses plus the learner's own words, by id. */
export async function senseMap(): Promise<Map<string, Sense>> {
  const map = new Map(allSenses().map((s) => [s.id, s]))
  for (const { sense } of await explorerSenses()) map.set(sense.id, sense)
  return map
}

/**
 * Runs a write, also when called from a screen's live query (Home and Dashboard compute the day
 * plan inside one): Dexie refuses writes there with a ReadOnlyError, which used to break the
 * screen. Then the write runs a moment later, outside the query, and the query simply re-runs.
 */
export async function saveOutsideLiveQuery(write: () => Promise<unknown>): Promise<void> {
  try {
    await write()
  } catch (e) {
    if (!(e instanceof Error) || e.name !== 'ReadOnlyError') throw e
    setTimeout(() => void write().catch(() => undefined), 0)
  }
}

async function updateRecovery(reviewsDue: number): Promise<boolean> {
  const settings = await getSettings()
  const recovery = nextRecovery(settings.recoveryActive, reviewsDue, settings.cardsPerDay)
  if (recovery !== settings.recoveryActive) await saveOutsideLiveQuery(() => db.settings.put({ ...settings, recoveryActive: recovery }))
  return recovery
}

/**
 * Today's numbers for the daily goal, from what is due and what was already done today. The words
 * skipped by placement tests (`waiting` in the line, `done` today) take up to a third of the review
 * slots, and none in recovery.
 */
export function planToday(goal: number, due: number, reviewsDone: number, newDone: number, recovery: boolean, skipped = { waiting: 0, done: 0 }) {
  const split = dailySplit(goal)
  // In recovery the whole goal goes to reviews.
  const reviewSlots = Math.max(0, (recovery ? goal : split.reviews) - reviewsDone)
  const skippedPlanned = recovery ? 0 : Math.min(skipped.waiting, reviewSlots, Math.max(0, skippedPerDay(split.reviews) - skipped.done))
  const reviewsPlanned = Math.min(due, reviewSlots - skippedPlanned)
  const unusedSlots = Math.max(0, split.reviews - reviewsDone - due - skippedPlanned)
  const newRoom = recovery ? 0 : Math.max(0, Math.min(split.fresh + unusedSlots, newCap(goal)) - newDone)
  return { reviewsPlanned, skippedPlanned, newRoom }
}

export async function dayPlan(now: Date): Promise<DayPlan> {
  const settings = await getSettings()
  const reviews = await dueReviews(now)
  const recovery = await updateRecovery(reviews.length)
  const today = await db.days.get(localDate(now))
  // New words of extra study (packs, coringas, songs, decks) have their own quota (packDailyLimit): they don't use the route's.
  const newToday = (today?.newCards ?? 0) - (today?.packNewCards ?? 0)
  // Days saved before 1.61 don't know which answers used a review slot: every review counted then.
  const reviewsDone = today?.dueReviewsDone ?? Math.max(0, (today?.cardsReviewed ?? 0) - (today?.newCards ?? 0))
  const skippedLeft = (await waitingSkipped()).length
  const { reviewsPlanned, skippedPlanned, newRoom } = planToday(settings.cardsPerDay, reviews.length, reviewsDone, newToday, recovery, { waiting: skippedLeft, done: today?.skippedDone ?? 0 })
  const unseen = (await unseenSenses()).length
  const newRemaining = Math.min(newRoom, unseen)
  // Rough estimate: ~12 s per review, ~30 s per new card (a skipped word is as unknown as a new one).
  const estimatedMinutes = Math.ceil((reviewsPlanned * 12 + (skippedPlanned + newRemaining) * 30) / 60)
  return { reviewsDue: reviews.length, reviewsPlanned, skippedPlanned, skippedLeft, newToday, newRoom, newRemaining, recovery, estimatedMinutes }
}

export type SessionKind = 'mixed' | 'reviews' | 'new' | 'detour' | 'city' | 'pack' | 'revisit' | 'custom'

/** The words of a shop pack or of a 🃏 Palavras-coringa challenge (both study the same way). */
export function packWords(id: string | undefined): Sense[] | undefined {
  return (packs.find((p) => p.id === id) ?? wildcards.find((w) => w.id === id))?.senses
}

/** New words a shop-pack session brings at most. */
export const PACK_NEW_PER_SESSION = 10

/** The first words of a pack are free of the daily session and of the quota (a taste of what was bought), even in more than one session. */
export const PACK_TASTING = 10

/** The fewest new pack words a day allows, whatever the goal. */
export const PACK_MIN_PER_DAY = 5

/**
 * The extra quota: shop packs, 🃏 Palavras-coringa, 📻 Rádio songs and 🧤 Porta-luvas decks are extra
 * study and share one daily quota of new words, apart from the route's and as big as it (at least
 * PACK_MIN_PER_DAY). It follows the goal set in Ajustes.
 */
export const packDailyLimit = (goal: number) => Math.max(PACK_MIN_PER_DAY, dailySplit(goal).fresh)

/** Why a pack session brings no new words: recovery mode, daily session not finished, or quota used. */
export type PackBlock = 'recovery' | 'session' | 'quota'

export interface PackNewInput {
  goal: number
  /** New pack words already studied today. */
  packNewToday: number
  /** The daily session is finished (or has nothing left for today). */
  sessionFinished: boolean
  recovery: boolean
  /** How many words of this pack the learner already studied. */
  studied: number
}

/**
 * How many new words a pack session brings: what is left of its tasting; after that, only when the
 * daily session is done, what is left of the pack quota (never in recovery mode).
 */
export function packNewRoom(input: PackNewInput): { room: number; block?: PackBlock } {
  const left = Math.max(0, packDailyLimit(input.goal) - input.packNewToday)
  const tasting = Math.max(0, PACK_TASTING - input.studied)
  if (tasting > 0) return { room: Math.min(PACK_NEW_PER_SESSION, tasting) }
  if (input.recovery) return { room: 0, block: 'recovery' }
  if (!input.sessionFinished) return { room: 0, block: 'session' }
  if (left === 0) return { room: 0, block: 'quota' }
  return { room: Math.min(PACK_NEW_PER_SESSION, left) }
}

/** Today's extra quota for one pack, deck or song: how many new words it may bring now, and why not when none. */
export async function packPlan(pack: { senses: Sense[] }, now: Date): Promise<{ room: number; block?: PackBlock; limit: number; doneToday: number }> {
  const [settings, plan, today, seen] = await Promise.all([getSettings(), dayPlan(now), db.days.get(localDate(now)), db.cards.toCollection().primaryKeys()])
  const seenIds = new Set(seen)
  const studied = pack.senses.filter((s) => seenIds.has(`${s.id}#meaning`)).length
  const doneToday = today?.packNewCards ?? 0
  const sessionFinished = !!today?.sessionDone || (plan.reviewsPlanned === 0 && plan.skippedPlanned === 0 && plan.newRemaining === 0)
  const result = packNewRoom({ goal: settings.cardsPerDay, packNewToday: doneToday, sessionFinished, recovery: plan.recovery, studied })
  return { ...result, limit: packDailyLimit(settings.cardsPerDay), doneToday }
}

/** Developer mode: how many new words a "study this city" session brings. */
export const CITY_TEST_SESSION = 10

/** The words of a deck, song or text (its Diário entries). */
export async function detourSenses(detourId: number): Promise<Sense[]> {
  return (await explorerSenses()).filter(({ entry }) => entry.detourId === detourId).map(({ sense }) => sense)
}

/** A deck's, song's or text's session: its due reviews, then new words from the extra quota (like a pack). */
async function buildDetourQueue(detourId: number, now: Date): Promise<QueueItem[]> {
  const items = (await explorerSenses()).filter(({ entry }) => entry.detourId === detourId)
  const ids = new Set(items.map((i) => i.sense.id))
  const reviews: QueueItem[] = []
  for (const card of await dueReviews(now)) {
    const item = items.find((i) => i.sense.id === card.senseId)
    if (item) reviews.push({ card, sense: item.sense, isNew: false })
  }
  const seen = new Set((await db.cards.where('senseId').anyOf([...ids]).toArray()).map((c) => c.senseId))
  const { room } = await packPlan({ senses: items.map((i) => i.sense) }, now)
  const fresh: QueueItem[] = items
    .filter((i) => !seen.has(i.sense.id))
    .slice(0, Math.min(room, DETOUR_NEW_PER_SESSION))
    .map(({ sense }) => ({ card: newStudyCard(sense.id, 'explorer', now), sense, isNew: true }))
  return [...shuffled(reviews), ...fresh]
}

/**
 * The next new words of one city. For a city the traveler has opened (intermediate and advanced
 * travelers can pick any A1 city), they share the daily limit; developer mode reaches any city,
 * locked or not, outside the limit.
 */
async function buildCityQueue(phaseId: string | undefined, now: Date): Promise<QueueItem[]> {
  const phase = phases.find((p) => p.id === phaseId)
  if (!phase) return []
  const [cards, bosses, profile] = await Promise.all([db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me')])
  const opened = unlockedPhaseIds(cities, bosses, profile?.level, { phases, cards }).has(phase.id)
  const room = !opened ? CITY_TEST_SESSION : (await dayPlan(now)).newRoom
  const seenIds = new Set(cards.map((c) => c.id))
  return shuffled(phaseCards(phase)
    .filter((s) => !seenIds.has(`${s.id}#meaning`))
    .slice(0, Math.min(CITY_TEST_SESSION, room)))
    .map((sense) => ({ card: newStudyCard(sense.id, 'route', now), sense, isNew: true }))
}

/** How many words a "Revisitar a cidade" round trains. */
export const REVISIT_SESSION = 20

/**
 * "Revisitar a cidade" (or "Treinar as palavras" of a shop pack): the words already studied, the ones most at risk of being forgotten
 * first, due or not. Answers count like any review (km, traffic light, next review by FSRS).
 */
async function buildRevisitQueue(phaseId: string | undefined, packId: string | undefined, now: Date): Promise<QueueItem[]> {
  // A shop pack trains the same way ("Treinar as palavras" on the pack's page).
  const phase = phases.find((p) => p.id === phaseId)
  const words = packWords(packId) ?? (phase ? phaseCards(phase) : [])
  if (!words.length) return []
  const senses = new Map(words.map((s) => [s.id, s]))
  const cards = (await db.cards.where('senseId').anyOf([...senses.keys()]).toArray())
    .filter((c) => c.fsrs.state !== State.New)
    .sort((a, b) => retrievability(a.fsrs, now) - retrievability(b.fsrs, now))
    .slice(0, REVISIT_SESSION)
  return shuffled(cards).map((card) => studiedItem(card, senses.get(card.senseId) as Sense, now))
}

/**
 * "Revisões" in the Autoescola: route cards already answered that pass the traveler's filters,
 * picked at random (or the weakest first) and shuffled. Answers count like any review.
 */
async function buildCustomQueue(request: RoundRequest | undefined, now: Date): Promise<QueueItem[]> {
  if (!request) return []
  const pool = (await loadRoundCandidates()).filter((c) => matchesFilters(c, request.filters))
  return pickRound(pool, request.size, request.weakestFirst, now, Math.random, request.filters).map(({ card, sense }) => studiedItem(card, sense, now))
}

/**
 * A shop pack's (or a Palavras-coringa challenge's) session: its due reviews, then up to PACK_NEW_PER_SESSION new words from the
 * pack's own daily quota (see packNewRoom), apart from the route's.
 */
async function buildPackQueue(packId: string | undefined, now: Date): Promise<QueueItem[]> {
  const senses = packWords(packId)
  if (!senses) return []
  const pack = { senses }
  const ids = new Set(pack.senses.map((s) => s.id))
  const byId = new Map(pack.senses.map((s) => [s.id, s]))
  const reviews: QueueItem[] = (await dueReviews(now))
    .filter((c) => ids.has(c.senseId))
    .map((card) => ({ card, sense: byId.get(card.senseId) as Sense, isNew: false }))
  const [{ room }, seen] = await Promise.all([packPlan(pack, now), db.cards.toCollection().primaryKeys()])
  const seenIds = new Set(seen)
  const unseen = pack.senses.filter((s) => !seenIds.has(`${s.id}#meaning`))
  // Words come in the pack's order (the most common first) and show up shuffled; the passages of a
  // Bible pack have no such order, so any of them may come.
  const picked = shuffled(unseen[0]?.passage ? shuffled(unseen).slice(0, room) : unseen.slice(0, room))
  const fresh: QueueItem[] = picked
    .map((sense) => ({ card: newStudyCard(sense.id, 'pack', now), sense, isNew: true }))
  return [...shuffled(reviews), ...fresh]
}

/** Spreads the new words evenly among the reviews (10 reviews + 5 new → two reviews, one new…). */
export function interleave<T>(reviews: T[], fresh: T[]): T[] {
  if (!fresh.length) return [...reviews]
  const every = Math.max(1, Math.round(reviews.length / fresh.length))
  const queue: T[] = []
  let r = 0
  let n = 0
  while (r < reviews.length || n < fresh.length) {
    for (let i = 0; i < every && r < reviews.length; i++) queue.push(reviews[r++])
    if (n < fresh.length) queue.push(fresh[n++])
  }
  return queue
}

/** A shuffled copy (Fisher–Yates). */
function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** How many of the most urgent reviews are drawn together in "Só revisão", which can have hundreds. */
export const REVIEW_BLOCK = 20

/** Shuffles inside blocks, so the most urgent blocks still come first. */
export function shuffledInBlocks<T>(items: T[], size = REVIEW_BLOCK): T[] {
  const queue: T[] = []
  for (let i = 0; i < items.length; i += size) queue.push(...shuffled(items.slice(i, i + size)))
  return queue
}

/** The last card seen doesn't open the next session, unless it is the only one. */
export function notFirst(queue: QueueItem[], lastSeen: string | null): QueueItem[] {
  if (queue.length < 2 || queue[0].card.id !== lastSeen) return queue
  const [first, second, ...rest] = queue
  return [second, first, ...rest]
}

const LAST_SEEN_KEY = `${DB_NAME}:last-card`

export function rememberLastSeen(cardId: string): void {
  try { localStorage.setItem(LAST_SEEN_KEY, cardId) } catch { /* private mode */ }
}

function lastSeenCard(): string | null {
  try { return localStorage.getItem(LAST_SEEN_KEY) } catch { return null }
}

/** Builds the queue for a session. Cards for new senses are created only when answered. */
export async function buildQueue(...args: Parameters<typeof drawQueue>): Promise<QueueItem[]> {
  return notFirst(await drawQueue(...args), lastSeenCard())
}

async function drawQueue(kind: SessionKind, now: Date, detourId?: number, phaseId?: string, packId?: string, round?: RoundRequest): Promise<QueueItem[]> {
  if (kind === 'custom') return buildCustomQueue(round, now)
  if (kind === 'detour') return detourId === undefined ? [] : buildDetourQueue(detourId, now)
  if (kind === 'city') return buildCityQueue(phaseId, now)
  if (kind === 'revisit') return buildRevisitQueue(phaseId, packId, now)
  if (kind === 'pack') return buildPackQueue(packId, now)
  const plan = await dayPlan(now)
  // The daily session brings the day's share of reviews (most at risk first); "Só revisão" brings them all.
  const due = kind === 'new' ? [] : await dueReviews(now)
  const reviews = kind === 'mixed' ? due.slice(0, plan.reviewsPlanned) : due
  // The day's skipped words come among the reviews, in both.
  const skipped = kind === 'new' ? [] : (await waitingSkipped()).slice(0, plan.skippedPlanned)
  const newSenses = kind === 'reviews' ? [] : (await unseenSenses()).slice(0, plan.newRemaining)
  const senses = await senseMap()

  const reviewItems: QueueItem[] = []
  for (const card of reviews) {
    const sense = senses.get(card.senseId)
    if (sense) reviewItems.push({ card, sense, isNew: false })
  }
  const skippedItems = skipped.flatMap((card) => {
    const sense = senses.get(card.senseId)
    return sense ? [studiedItem(card, sense, now, 'plan')] : []
  })
  // Which words are new today follows the city's order; the order they show up in is shuffled,
  // so a new profile doesn't meet them in the same sequence every time.
  const newItems: QueueItem[] = shuffled(newSenses).map(({ sense, source }) => ({
    card: newStudyCard(sense.id, source, now),
    sense,
    isNew: true,
  }))

  // Which reviews come today follows the risk of forgetting; the order they show up in is drawn, so
  // leaving and coming back doesn't bring the same first card every time.
  const drawn = kind === 'reviews' ? shuffledInBlocks(reviewItems) : shuffled(reviewItems)
  const reviewsAndSkipped = interleave(drawn, skippedItems)
  if (kind !== 'mixed') return [...reviewsAndSkipped, ...newItems]

  return interleave(reviewsAndSkipped, newItems)
}

/** Saves an answered card, its review entry and the day's totals in one transaction; returns the km gained (0 if it was already saved). */
export async function saveAnswer(card: StudyCard, review: Omit<ReviewEntry, 'id'>, isNew: boolean, skipped?: QueueItem['skipped']): Promise<number> {
  const xp = await kmNow(cardKmKind(card.source, isNew))
  const date = localDate(review.at)
  const saved = await db.transaction('rw', db.cards, db.reviews, db.days, async () => {
    // The same answer can arrive twice (Continuar while leaving the screen): it counts once.
    if (await db.reviews.where('at').equals(review.at).filter((r) => r.cardId === review.cardId).count()) return false
    const usedSlot = skipped === 'plan' || (!isNew && usesReviewSlot(await db.cards.get(card.id), review.at))
    await db.cards.put(card)
    await db.reviews.add(review)
    const day = (await db.days.get(date)) ?? { date, activeSeconds: 0, cardsReviewed: 0, newCards: 0, xp: 0 }
    await db.days.put({
      ...day,
      cardsReviewed: day.cardsReviewed + 1,
      newCards: day.newCards + (isNew ? 1 : 0),
      packNewCards: (day.packNewCards ?? 0) + (isNew && (card.source === 'pack' || card.source === 'explorer') ? 1 : 0),
      dueReviewsDone: (day.dueReviewsDone ?? Math.max(0, day.cardsReviewed - day.newCards)) + (usedSlot ? 1 : 0),
      ...(skipped === 'plan' ? { skippedDone: (day.skippedDone ?? 0) + 1 } : {}),
      xp: day.xp + xp,
    })
    return true
  })
  return saved ? xp : 0
}

/** Three wrong options for multiple choice, preferring the same part of speech. */
export function distractors(sense: Sense, pool: Sense[] = allSenses(), random = Math.random, example = sense.examples[0]): string[] {
  // Everyday phrases bring their own wrong options, written for their sentence.
  const own = example?.wrong
  if (own?.length) return own.slice(0, 3)
  // When the sentence asks for a form ("wants", "dogs"), the wrong options come in that form too.
  const slot = example ? formSlot(sense.lemma, example.answer) : null
  const others = pool.filter((s) => s.lemma !== sense.lemma && s.kind === undefined && !(COURSE_FORMS && (COURSE_FORMS.functionWords.has(s.lemma) || sense.synonyms.includes(s.lemma) || s.synonyms.includes(sense.lemma))))
  // Spanish and French nouns: the article and the adjectives give the gender away, so the options share it.
  const samePos = others.filter((s) => s.pos === sense.pos && s.gender === sense.gender)
  // Expressions of these courses: "dar calabazas" comes with other expressions that start with a verb.
  const startsWithVerb = (s: Sense) => !!COURSE_FORMS?.isVerb(s.lemma.split(' ')[0])
  const alike = COURSE_FORMS && sense.pos === 'expression' ? samePos.filter((s) => startsWithVerb(s) === startsWithVerb(sense)) : samePos
  const source = [alike, samePos, others].find((list) => list.length >= 3) ?? others
  // French: "l'____" only takes a vowel and "la ____" a consonant, so the options share that too.
  const start = isFrench && example ? startAfter(example.text.split('____')[0]) : null
  // Italian: "l'____" takes a vowel, "lo ____" takes zio, "il ____" takes libro.
  const starts = isItalian && example ? startsAfter(example.text.split('____')[0], sense.pos === 'verb') : null
  const fits = (form: string) => (start === null || elides(form) === (start === 'vowel')) && (starts === null || starts.includes(startOf(form)))
  const picked = new Set<string>()
  const pick = (from: Sense[], accepts = fits) => {
    for (const s of [...from].sort(() => random() - 0.5)) {
      const form = inSlot(s.lemma, slot)
      if (!form || form === example?.answer.toLowerCase() || !accepts(form)) continue
      // lei and Lei look the same at the start of a sentence.
      if ([...picked].some((p) => p.toLowerCase() === form.toLowerCase())) continue
      picked.add(form)
      if (picked.size === 3) break
    }
  }
  pick(source)
  // Too few words have that form (feminine plurals in a small course): any word of the class will do.
  if (picked.size < 3) pick(others.filter((s) => s.pos === sense.pos))
  if (picked.size < 3 && (start !== null || starts !== null)) pick(others, () => true)
  return [...picked]
}
