import { byLanguage } from '../language.ts'
import type { Cefr, Pack, Shelf } from '../content/types.ts'
import { cities, packs } from '../content/index.ts'
import { legStartKm } from './km.ts'
import { type Purchase, type StudyCard, type StudyDay, isStudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { addLight, countsForBoss } from '../study/scheduler.ts'
import { addFirm, type FirmCounts } from '../study/lights.ts'
import { bossGoals, fuel, meetsBossGoals, totalKm, type BossGoalCounts } from './progress.ts'
import { HOTEL, hotelFuel, hotelLedger } from './vacation.ts'
import { bonusKm, testFuel } from './bossBonus.ts'
import type { BossAttempt, SchoolLesson } from '../db/db.ts'
import { rivalFuel } from '../workshop/rival.ts'
import { DICTATION_PACK_PRICE } from '../dictation/packs.ts'

// "Parada no posto": the shop where ⛽ is spent on themed packs and spare tires. The route itself
// is always free; the shop only sells what is outside it. Kept free of the database so it is easy to test.

const DAY = 86_400_000

export interface ShelfInfo {
  shelf: Shelf
  icon: string
  name: string
  /** The leg recommended for the shelf (every shelf is open; before it the shelf shows a note). */
  opensAt: Cefr
  /** Price of each pack on the shelf, in ⛽. */
  price: number
}

export const SHELVES: ShelfInfo[] = [
  { shelf: 'basic', icon: '🧃', name: 'Básicos', opensAt: 'A1', price: 100 },
  { shelf: 'daily', icon: '🥨', name: 'Do dia a dia', opensAt: 'A2', price: 200 },
  { shelf: 'special', icon: '☕', name: 'Especiais', opensAt: 'B1', price: 300 },
  { shelf: 'premium', icon: '🎁', name: 'Premium', opensAt: 'B2', price: 400 },
]

/** What is coming on the shelves that have no packs yet (shown as "em breve"). */
export const COMING_SOON: Record<Shelf, string[]> = {
  basic: [],
  daily: [],
  special: byLanguage({ en: [], es: [], fr: ['pacotes novos'] }),
  premium: byLanguage({ en: [], es: [], fr: ['pacotes novos'] }),
}

/** The spare tire ("estepe"): covers one missed day so the streak is not lost. */
export const SPARE_TIRE = { id: 'spare-tire', icon: '🛞', name: 'Estepe', price: 150, max: 2 }

/** Questions in a pack's mini-boss. */
export const PACK_BOSS_QUESTIONS = 20

/** Every pack of the shop has 30 words (the ⓘ of the shop says so; a test checks it). */
export const PACK_SIZE = 30

/** The level in a theme ("Saúde 2" → 2). */
export const themeLevel = (theme: string) => Number(theme.match(/\d+$/)?.[0] ?? 0)

/** Shelf order: by theme, then level (Animais 1, Animais 2, Esportes 1…). */
export const shelfOrder = <T extends { theme: string }>(items: T[]) =>
  [...items].sort((a, b) => a.theme.localeCompare(b.theme, 'pt', { sensitivity: 'base', numeric: true }))

const LEVELS: Cefr[] = ['A1', 'A2', 'B1', 'B2']

export const shelfInfo = (shelf: Shelf) => SHELVES.find((s) => s.shelf === shelf) ?? SHELVES[0]

export const packPrice = (pack: Pack) => shelfInfo(pack.shelf).price

/**
 * Whether the traveler has reached the leg recommended for a shelf (or driven the km estimated to
 * get there). Every shelf is open to buy; this only decides the "Recomendado" note.
 */
export const shelfOnTime = (shelf: Shelf, currentLeg: Cefr, km = 0) =>
  LEVELS.indexOf(shelfInfo(shelf).opensAt) <= LEVELS.indexOf(currentLeg) || km >= shelfKm(shelf)

/** Km that count as having reached a shelf's leg: the estimated km at the start of the leg. */
export const shelfKm = (shelf: Shelf) => legStartKm(shelfInfo(shelf).opensAt, cities)

/**
 * ⛽ spent. A pack bought before the prices went down (word packs in v1.30, themed dictations in v1.32) counts at today's price, so the
 * difference comes back to the tank without touching the saved purchase.
 */
export const spentFuel = (purchases: Purchase[]) => purchases.reduce((sum, p) => sum + purchaseCost(p), 0)

/** What one purchase costs in ⛽: what was paid, or today's price if it went down since. */
export function purchaseCost(p: Purchase): number {
  const pack = packs.find((x) => x.id === p.itemId)
  const now = pack ? packPrice(pack) : p.itemId.startsWith('en:dict:') ? DICTATION_PACK_PRICE : p.cost
  return Math.min(p.cost, now)
}

/** ⛽ given back by the price cut (v1.30): what the packs cost then minus what they cost now. */
export const packRefund = (purchases: Purchase[]) => purchases.reduce((sum, p) => sum + p.cost, 0) - spentFuel(purchases)

/** Extra ⛽ beyond the km studied: placement km, test rewards, hotel days that expired unused and Oficina rival wins. */
export const fuelBonus = (days: StudyDay[], purchases: Purchase[], attempts: BossAttempt[], lessons: SchoolLesson[], now = new Date()) =>
  bonusKm(attempts) + testFuel(attempts) + hotelFuel(hotelLedger(days, purchases, coveredDates(purchases), now)) + rivalFuel(lessons)

/** ⛽ left to spend: every km driven (bonus included) minus what was bought. */
export const fuelLeft = (days: StudyDay[], purchases: Purchase[], bonus = 0) => fuel(totalKm(days, bonus), spentFuel(purchases))

export const ownsPack = (packId: string, purchases: Purchase[]) => purchases.some((p) => p.itemId === packId)

/** Spare tires bought and not used yet. */
export const sparesLeft = (purchases: Purchase[]) => purchases.filter((p) => p.itemId === SPARE_TIRE.id && !p.usedFor).length

/** The missed days that spare tires already covered. */
/** Days that keep the streak without study: spare tires used and days off (Descanso no hotel). */
export const coveredDates = (purchases: Purchase[]) =>
  new Set(purchases.filter((p) => (p.itemId === SPARE_TIRE.id || p.itemId === HOTEL.id) && p.usedFor).map((p) => p.usedFor as string))

/** The days a spare tire covered. */
export const spareDates = (purchases: Purchase[]) =>
  new Set(purchases.filter((p) => p.itemId === SPARE_TIRE.id && p.usedFor).map((p) => p.usedFor as string))

/** Spare tires already used on a missed day. */
export const sparesUsed = (purchases: Purchase[]) => purchases.filter((p) => p.itemId === SPARE_TIRE.id && p.usedFor).length

/**
 * The missed days spare tires should cover now: the days between the last day with study and
 * today (today is still open). Only when there are enough spares for all of them; otherwise the
 * streak is lost anyway and the spares are kept for later.
 */
export function daysToCover(days: StudyDay[], covered: Set<string>, spares: number, now: Date): string[] {
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  const missed: string[] = []
  let day = new Date(+now - DAY)
  // Covered days do not count; a gap longer than the spares cannot be bridged.
  for (let i = 0; i < 400 && missed.length <= spares; i++, day = new Date(+day - DAY)) {
    const date = localDate(day)
    if (studied.has(date)) return missed
    if (!covered.has(date)) missed.push(date)
  }
  return []
}

export interface PackProgress {
  total: number
  studied: number
  counts: { discovering: number; learning: number; learned: number }
  /** Firm yellow and green words (the fragile/firm tones of the bar when it is tapped). */
  firm: FirmCounts
  /** Words answered at least once. */
  seen: number
  /** Words at least yellow, from 0 to 1. */
  share: number
  /** Words needed to open the mini-boss, the same goals as a city boss (see bossGoals). */
  goals: BossGoalCounts
  /** All goals are met right now. */
  goalsMet: boolean
  /** The mini-boss is open: goals met now, or already faced once (it never closes again). */
  bossReady: boolean
}

export function packProgress(pack: Pack, cards: StudyCard[], attempts: BossAttempt[] = []): PackProgress {
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const counts = { discovering: 0, learning: 0, learned: 0 }
  const firm = { learning: 0, learned: 0 }
  let studied = 0
  let ready = 0
  for (const s of pack.senses) {
    const card = bySense.get(s.id)
    if (!card) continue
    studied++
    addLight(counts, card.fsrs)
    addFirm(firm, card.fsrs)
    if (countsForBoss(card.fsrs)) ready++
  }
  const total = pack.senses.length
  const share = total ? ready / total : 0
  const seen = counts.discovering + counts.learning + counts.learned
  const goalsMet = meetsBossGoals(total, { seen, ready, green: counts.learned })
  const faced = attempts.some((a) => a.phaseId === packBossId(pack.id))
  return { total, studied, counts, firm, seen, share, goals: bossGoals(total), goalsMet, bossReady: goalsMet || faced }
}

/** The boss attempt id of a pack's mini-boss, kept with the city bosses. */
export const packBossId = (packId: string) => `pack:${packId}`

/**
 * The Bible packs are taught, not fought: their boss is a master who approves the traveler, never an
 * opponent to beat. Takes a pack id or its boss id.
 */
export const isMasterPack = (id: string) => /:bible-\d+$/.test(id)

/** What a pack's boss is called on screen: a mini-chefão, or the master of a Bible pack. */
export function packBossWords(id: string) {
  return isMasterPack(id) ? {
    icon: '📖', boss: 'Mestre', who: 'o mestre', role: 'Seu mestre', face: 'Fazer a prova do mestre', won: '🥇 Aprovado!',
    wonBy: (name: string) => `Você foi aprovado por ${name}!`,
    lostTo: () => 'Ainda não foi desta vez. Revise com calma e volte para uma prova nova.',
    wait: 'Foram 2 provas seguidas sem aprovação: a próxima abre em 24 horas.', retry: 'Nova prova liberada', again: '📖 Fazer outra prova',
    left: '🚪 Você saiu da última prova no meio, e ela contou como tentativa.',
  } : {
    icon: '⚔️', boss: 'Mini-chefão', who: 'o mini-chefão', role: 'Seu adversário', face: 'Enfrentar o mini-chefão', won: '🥇 Mini-chefão vencido!',
    wonBy: (name: string) => `Você venceu ${name}!`,
    lostTo: (name: string) => `${name} venceu desta vez. Revise e volte para a revanche.`,
    wait: 'Foram 2 derrotas seguidas: o mini-chefão espera 24 horas pela revanche.', retry: 'Revanche liberada', again: '⚔️ Tentar de novo',
    left: '🚪 Você saiu da última tentativa no meio, e ela contou como derrota.',
  }
}

/** The short name of a pack in links: `en:pack:sports` → `sports`. */
export const packSlug = (pack: Pack) => pack.id.replace(/^[a-z]+:pack:/, '')

/** ⛽ amounts in Brazilian style: 1500 → "1.500". */
export const fmt = (n: number) => n.toLocaleString('pt-BR')
