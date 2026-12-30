import type { SchoolLesson } from '../db/db.ts'
import { byLanguage, routeId } from '../language.ts'
import { canonical, levenshtein } from '../study/answer.ts'
import { plainFrench } from '../study/frenchAnswer.ts'
import { plainItalian } from '../study/italianAnswer.ts'

// 🕵️ Who am I?: guess the card from up to 10 clues in the language being studied (¿Quién soy? in Spanish, Qui suis-je ? in French). The clues hide behind numbered
// buttons, shuffled every time, so the first one may be the hardest or the easiest. A card is worth
// 10 points: the first clue is free, each extra clue costs 1 and each wrong guess costs 2. A right
// guess wins what is left (at least 1); 3 wrong guesses or 0 points lose the card. Points are km
// and ⛽. Kept free of React and of the database so it is easy to test.

export interface WhoAmICard {
  /** Stable id (`deck:slug`): the saved best mark points to it. */
  id: string
  answer: string
  /** Other answers that also count (short names, with or without "the"). */
  accepted: string[]
  /** Exactly 10 clues, hardest first. */
  clues: string[]
  /** Shown beside the answer once the card is turned (the flag of a country), never in a clue. */
  flag?: string
  /**
   * Shop decks (below B1) follow the rule of every deck: each clue has its Portuguese translation,
   * behind the Traduzir button (on by default in beginner mode), and the answer its Portuguese name.
   */
  cluesPt?: string[]
  answerPt?: string
}

export interface WhoAmIDeck {
  id: string
  icon: string
  name: string
  /** "I am a place." */
  kind: string
  /** One line, in Portuguese, for the deck's page. */
  about?: string
  cards: WhoAmICard[]
}

export const CLUES_PER_CARD = 10
export const CARD_POINTS = 10
export const CLUE_COST = 1
export const WRONG_COST = 2
export const MAX_WRONG = 3
/** A card already played only improves its best mark after this many days (before that: training, no km). */
export const REPLAY_DAYS = 7
/** Medals by the deck score, as a share of its ceiling (the 70% gold is the same as every test). */
export const MEDALS = [
  { medal: '🥇', share: 0.7 },
  { medal: '🥈', share: 0.5 },
  { medal: '🥉', share: 0.3 },
] as const

/** The most a deck can give: every card right with a single clue. */
export const deckCeiling = (deck: Pick<WhoAmIDeck, 'cards'>) => deck.cards.length * CARD_POINTS

/** Points needed for each medal in this deck. */
export const medalLine = (deck: Pick<WhoAmIDeck, 'cards'>) => MEDALS.map((m) => ({ medal: m.medal, points: Math.round(deckCeiling(deck) * m.share) }))

export function deckMedal(score: number, deck: Pick<WhoAmIDeck, 'cards'>): string | undefined {
  return medalLine(deck).find((m) => score >= m.points)?.medal
}

/** The 10 clue positions in a new random order (shown as buttons 1 to 10). */
export function shuffledOrder(random = Math.random): number[] {
  const order = Array.from({ length: CLUES_PER_CARD }, (_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

/** Points the card is still worth after these clues and wrong guesses. */
export const pointsLeft = (opened: number, wrong: number) =>
  Math.max(0, CARD_POINTS - Math.max(0, opened - 1) * CLUE_COST - wrong * WRONG_COST)

/** The card is lost: 3 wrong guesses, or nothing left to win. */
export const isLost = (opened: number, wrong: number) => wrong >= MAX_WRONG || (opened > 0 && pointsLeft(opened, wrong) === 0)

/** What a right guess wins now (never less than 1). */
export const winPoints = (opened: number, wrong: number) => Math.max(1, pointsLeft(opened, wrong))

const noDots = (text: string) => canonical(text).replace(/[.'’]/g, '').replace(/-/g, ' ')

/** Without the article, dots, hyphens and, in the other courses, accent marks (the ñ stays: it is a letter). */
const bare = byLanguage({
  en: (text: string) => noDots(text).replace(/^(the|a|an) /, '').replace(/\bsaint\b/g, 'st'),
  es: (text: string) => noDots(text).replace(/[áéíóúü]/g, (c) => c.normalize('NFD')[0]).replace(/,/g, '').replace(/^(el|la|los|las|un|una|unos|unas) /, ''),
  fr: (text: string) => noDots(plainFrench(canonical(text)).replace(/^(?:(?:le|la|les|un|une|des) |l['’] ?)/, '').replace(/[,:]/g, '')).replace(/\s+/g, ' ').trim(),
  it: (text: string) => noDots(plainItalian(canonical(text)).replace(/^(?:(?:il|lo|la|i|gli|le|un|uno|una) |(?:l|un)['’] ?)/, '').replace(/[,:]/g, '')).trim(),
})

/** Whether a guess names the card: exact (without the article, dots or case), or one slip in a long name. */
export function isRightGuess(typed: string, card: Pick<WhoAmICard, 'answer' | 'accepted'>): boolean {
  const guess = bare(typed)
  if (!guess) return false
  return [card.answer, ...card.accepted].some((a) => {
    const target = bare(a)
    return guess === target || (target.length >= 6 && levenshtein(guess, target) <= 1)
  })
}

/** A card's saved record: its best mark and when it last counted. */
export interface CardRecord { best: number; playedAt?: Date }

/** The schoolLessons row that keeps a card's best mark (so it goes in the backup). */
export const recordId = (cardId: string) => `whoami:${cardId}`

/** The saved records, by card id. */
export function cardRecords(lessons: SchoolLesson[]): Map<string, CardRecord> {
  return new Map(lessons.filter((l) => l.id.startsWith('whoami:')).map((l) => [l.id.slice('whoami:'.length), { best: l.best, playedAt: l.playedAt }]))
}

/** Whether a play now can still change the best mark (never played, or 7 days since it last counted). */
export function canScore(record: CardRecord | undefined, now: Date): boolean {
  if (!record?.playedAt) return true
  if (record.best >= CARD_POINTS) return false
  return now.getTime() - record.playedAt.getTime() >= REPLAY_DAYS * 86_400_000
}

/** When a card can count again, or undefined if it already can (or is at 10). */
export function scoresAgainAt(record: CardRecord | undefined): Date | undefined {
  if (!record?.playedAt || record.best >= CARD_POINTS) return undefined
  return new Date(record.playedAt.getTime() + REPLAY_DAYS * 86_400_000)
}

/** km and ⛽ a play gives: only what goes past the card's best mark. */
export const kmGain = (points: number, record: CardRecord | undefined) => Math.max(0, points - (record?.best ?? 0))

/** The deck score: the sum of each card's best mark. */
export const deckScore = (deck: Pick<WhoAmIDeck, 'cards'>, records: Map<string, CardRecord>) =>
  deck.cards.reduce((sum, c) => sum + Math.min(CARD_POINTS, records.get(c.id)?.best ?? 0), 0)

/** The cards of a round: those that can still score first (shuffled), or every card as training. */
export function roundCards(deck: WhoAmIDeck, records: Map<string, CardRecord>, now: Date, random = Math.random): { cards: WhoAmICard[]; training: boolean } {
  const scoring = deck.cards.filter((c) => canScore(records.get(c.id), now))
  const pool = scoring.length ? scoring : deck.cards
  const order = pool.map((c) => ({ c, k: random() })).sort((a, b) => a.k - b.k).map((x) => x.c)
  return { cards: order, training: !scoring.length }
}

// ——— Which decks are open ———

/**
 * The easiest themes come first: the 🛂 Aduana do B1 gives Comida, and the first pick opens Objetos
 * de casa. Lugares dos EUA, the hardest, is only picked after all the others.
 */
export const FIRST_DECK = 'food'
export const SECOND_DECK = 'home'
export const LAST_DECK = 'places'
export const FIRST_DECK_MILESTONE = routeId('customs:B1')
/** The B2 cities whose boss lets the traveler open one more deck. */
export const CHOICE_MILESTONES = ['en:b2:06', 'en:b2:12', 'en:b2:18', 'en:b2:24', 'en:b2:30'].map(routeId)

/** Route number of a B2 milestone city (en:b2:06 → 56), for "na cidade 56". */
export const milestoneCityNumber = (phaseId: string) => 50 + Number(phaseId.split(':')[2])

export interface DeckAccess {
  /** Open decks, by id. */
  open: Set<string>
  /** Picks earned on the map and not used yet. */
  choices: number
  /** The decks a pick can open now, by id. */
  choosable: string[]
  /** The next B2 city that gives a pick, if any is left. */
  nextChoiceAt?: string
}

/** What the 🎫 VIP shelf of the shop opened: the game itself (with the first deck) and single decks. */
export interface DeckVouchers { game: boolean; decks: string[] }

/**
 * Open decks: the first one after the Aduana do B1 (or the game voucher), then the ones the
 * traveler picked on the map and the ones bought with a deck voucher. `records` (the played cards)
 * keep Lugares dos EUA open for who played it when it was the first deck.
 */
export function deckAccess(beaten: Set<string>, picked: string[], dev = false, decks: Pick<WhoAmIDeck, 'id'>[] = [], vouchers: DeckVouchers = { game: false, decks: [] }, records: ReadonlyMap<string, unknown> = new Map()): DeckAccess {
  if (dev) return { open: new Set(decks.map((d) => d.id)), choices: 0, choosable: [] }
  const first = beaten.has(FIRST_DECK_MILESTONE) || vouchers.game
  const earned = first ? CHOICE_MILESTONES.filter((m) => beaten.has(m)).length : 0
  const used = picked.filter((id) => id !== FIRST_DECK).length
  const playedLast = [...records.keys()].some((id) => id.startsWith(`${LAST_DECK}:`))
  const open = new Set(first ? [FIRST_DECK, ...picked, ...vouchers.decks, ...(playedLast ? [LAST_DECK] : [])] : [])
  const choices = Math.max(0, earned - used)
  return {
    open,
    choices,
    choosable: choices > 0 ? nextDecks(decks.map((d) => d.id).filter((id) => !open.has(id))) : [],
    nextChoiceAt: CHOICE_MILESTONES.find((m) => !beaten.has(m)),
  }
}

/** Which of the closed decks the next pick can open: Objetos de casa first, Lugares dos EUA last. */
function nextDecks(closed: string[]): string[] {
  if (closed.includes(SECOND_DECK)) return [SECOND_DECK]
  const middle = closed.filter((id) => id !== LAST_DECK)
  return middle.length ? middle : closed
}
