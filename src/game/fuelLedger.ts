import { isCityId } from '../language.ts'
import type { BossAttempt, Purchase, SchoolLesson, StudyDay } from '../db/db.ts'
import { otherTripPhases, packs, phases } from '../content/index.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { SHOP_DECKS, shopDeckItemId } from '../content/en/whoami/shop.ts'
import { dictationPacks } from '../dictation/packs.ts'
import { localDate } from '../study/session.ts'
import { bossFuelFor, perfectFirstTry, PERFECT_FIRST_TRY_FUEL } from './bossBonus.ts'
import { cefrOfCustoms, isCustomsId } from './customs.ts'
import { FINAL_FUEL, finalTrophyAt } from './finalBoss.ts'
import { PLACEMENT_BONUS, PLACEMENT_LEGS, placementId, placementPerfectFuelFor } from './placement.ts'
import { coveredDates, purchaseCost, SPARE_TIRE } from './shop.ts'
import { HOTEL, hotelLedger } from './vacation.ts'
import { deckVoucherId, FEATURE_VOUCHERS } from './vouchers.ts'
import { RIVAL, RIVAL_FUEL, rivalWins } from '../workshop/rival.ts'

// ⛽ Extrato: every fill and every spend of the tank, with its date, rebuilt from the history
// (days, tests, Oficina lessons and purchases). Nothing new is stored. The entries add up to
// the tank shown on the Início (fuelLeft), the same sums the rest of the app makes.

export type FuelKind = 'study' | 'placement' | 'boss' | 'customs' | 'perfect' | 'final' | 'rival' | 'hotel' | 'pack' | 'dictation' | 'spare' | 'voucher'

export interface FuelEntry {
  /** `YYYY-MM-DD`, local. */
  date: string
  kind: FuelKind
  /** What it was ("Buenos Aires", "🐶 Animais 1 · Pets"); empty for the km of a study day. */
  label: string
  /** ⛽ in (positive) or out (negative). */
  amount: number
}

/** Order, icon and name of each kind, as the Extrato lists them. */
export const FUEL_KINDS: { kind: FuelKind; icon: string; name: string }[] = [
  { kind: 'study', icon: '🛣️', name: 'Km do estudo' },
  { kind: 'placement', icon: '📝', name: 'Prova de nivelamento' },
  { kind: 'boss', icon: '⚔️', name: 'Chefões das cidades' },
  { kind: 'customs', icon: '🛂', name: 'Aduanas' },
  { kind: 'perfect', icon: '✅', name: 'Gabarito na 1ª tentativa' },
  { kind: 'final', icon: '🏆', name: 'Chefão Final' },
  { kind: 'rival', icon: RIVAL.icon, name: 'Rival da Oficina' },
  { kind: 'hotel', icon: '🏨', name: 'Dias de hotel vencidos' },
  { kind: 'pack', icon: '🏪', name: 'Pacotes da lojinha' },
  { kind: 'dictation', icon: '🎧', name: 'Ditados temáticos' },
  { kind: 'spare', icon: SPARE_TIRE.icon, name: 'Estepes' },
  { kind: 'voucher', icon: '🎫', name: 'Vouchers' },
]

const cityName = new Map([...otherTripPhases, ...phases].map((p) => [p.id, p.city]))
/** City bosses and customs pay ⛽ (trail and pack mini-bosses don't). */
const paysFuel = (id: string) => isCityId(id) || isCustomsId(id)
const testName = (id: string) => (isCustomsId(id) ? `Aduana do ${cefrOfCustoms(id)}` : cityName.get(id) ?? 'Chefão')

function purchaseEntry(p: Purchase): FuelEntry | null {
  const amount = -purchaseCost(p)
  if (amount === 0) return null
  const date = localDate(p.at)
  const pack = packs.find((x) => x.id === p.itemId)
  if (pack) return { date, kind: 'pack', label: `${pack.icon} ${pack.name}`, amount }
  const dictation = dictationPacks.find((x) => x.id === p.itemId)
  if (dictation) return { date, kind: 'dictation', label: `${dictation.icon} ${dictation.name}`, amount }
  if (p.itemId === SPARE_TIRE.id) return { date, kind: 'spare', label: `${SPARE_TIRE.icon} Estepe`, amount }
  const feature = FEATURE_VOUCHERS.find((v) => v.id === p.itemId)
  if (feature) return { date, kind: 'voucher', label: `${feature.icon} ${feature.name}`, amount }
  const shopDeck = SHOP_DECKS.find((d) => p.itemId === shopDeckItemId(d.id))
  if (shopDeck) return { date, kind: 'pack', label: `${shopDeck.icon} ${shopDeck.name}`, amount }
  const deck = DECKS.find((d) => p.itemId === deckVoucherId(d.id))
  if (deck) return { date, kind: 'voucher', label: `${deck.icon} Baralho ${deck.name}`, amount }
  return { date, kind: p.itemId.startsWith('voucher:') ? 'voucher' : 'pack', label: p.itemId, amount }
}

export function fuelEntries(days: StudyDay[], purchases: Purchase[], attempts: BossAttempt[], lessons: SchoolLesson[], now = new Date()): FuelEntry[] {
  const out: FuelEntry[] = []
  for (const d of days) if (d.xp) out.push({ date: d.date, kind: 'study', label: '', amount: d.xp })

  for (const leg of PLACEMENT_LEGS) {
    const pass = attempts.find((a) => a.phaseId === placementId(leg) && a.passed)
    if (!pass) continue
    out.push({ date: localDate(pass.at), kind: 'placement', label: `Trecho ${leg}`, amount: PLACEMENT_BONUS[leg] })
    if (pass.correct === pass.total) out.push({ date: localDate(pass.at), kind: 'perfect', label: `Nivelamento ${leg}`, amount: placementPerfectFuelFor(leg) })
  }

  const byTest = new Map<string, BossAttempt[]>()
  for (const a of attempts) if (paysFuel(a.phaseId) && !a.visa) byTest.set(a.phaseId, [...(byTest.get(a.phaseId) ?? []), a])
  for (const [id, list] of byTest) {
    const sorted = [...list].sort((a, b) => +a.at - +b.at)
    const win = sorted.find((a) => a.passed)
    if (win) out.push({ date: localDate(win.at), kind: isCustomsId(id) ? 'customs' : 'boss', label: testName(id), amount: bossFuelFor(id) })
    if (perfectFirstTry(id, attempts)) out.push({ date: localDate(sorted[0].at), kind: 'perfect', label: testName(id), amount: PERFECT_FIRST_TRY_FUEL })
  }

  const trophy = finalTrophyAt(attempts)
  if (trophy) out.push({ date: localDate(trophy), kind: 'final', label: '🏆 Chefão Final', amount: FINAL_FUEL })

  for (const win of rivalWins(lessons)) out.push({ date: localDate(win.passedAt as Date), kind: 'rival', label: `Venceu o ${RIVAL.name}`, amount: RIVAL_FUEL })

  for (const date of hotelLedger(days, purchases, coveredDates(purchases), now).expiredOn) {
    out.push({ date, kind: 'hotel', label: 'Dia de hotel não usado', amount: HOTEL.fuelPerExpiredDay })
  }

  for (const p of purchases) {
    const entry = purchaseEntry(p)
    if (entry) out.push(entry)
  }
  return out.sort((a, b) => a.date.localeCompare(b.date))
}

export interface FuelGroup { kind: FuelKind; icon: string; name: string; total: number; entries: FuelEntry[] }

export interface FuelStatement {
  /** Tank before the first day of the period. */
  opening: number
  income: number
  spending: number
  /** Tank at the end of the period: opening + income − spending. */
  closing: number
  incomeGroups: FuelGroup[]
  spendingGroups: FuelGroup[]
}

/** The period from `from` to `to` (inclusive, `YYYY-MM-DD`), grouped by kind. */
export function fuelStatement(entries: FuelEntry[], from: string, to: string): FuelStatement {
  const before = entries.filter((e) => e.date < from)
  const inside = entries.filter((e) => e.date >= from && e.date <= to)
  const groups = (positive: boolean) => FUEL_KINDS.flatMap(({ kind, icon, name }) => {
    const list = inside.filter((e) => e.kind === kind && e.amount > 0 === positive)
    return list.length ? [{ kind, icon, name, total: list.reduce((sum, e) => sum + e.amount, 0), entries: list }] : []
  })
  const opening = before.reduce((sum, e) => sum + e.amount, 0)
  const income = inside.filter((e) => e.amount > 0).reduce((sum, e) => sum + e.amount, 0)
  const spending = -inside.filter((e) => e.amount < 0).reduce((sum, e) => sum + e.amount, 0)
  return { opening, income, spending, closing: opening + income - spending, incomeGroups: groups(true), spendingGroups: groups(false) }
}

export type FuelPeriod = 'last30' | 'thisMonth' | 'lastMonth' | 'thisYear' | 'all'

export const FUEL_PERIODS: { id: FuelPeriod; label: string }[] = [
  { id: 'last30', label: 'Últimos 30 dias' },
  { id: 'thisMonth', label: 'Este mês' },
  { id: 'lastMonth', label: 'Mês passado' },
  { id: 'thisYear', label: 'Este ano' },
  { id: 'all', label: 'Tudo' },
]

/** First and last day of a ready-made period, ending today. "Tudo" starts at the first entry. */
export function periodRange(period: FuelPeriod, now: Date, entries: FuelEntry[] = []): { from: string; to: string } {
  const today = localDate(now)
  const y = now.getFullYear()
  const m = now.getMonth()
  switch (period) {
    case 'last30': return { from: localDate(new Date(y, m, now.getDate() - 29)), to: today }
    case 'thisMonth': return { from: localDate(new Date(y, m, 1)), to: today }
    case 'lastMonth': return { from: localDate(new Date(y, m - 1, 1)), to: localDate(new Date(y, m, 0)) }
    case 'thisYear': return { from: localDate(new Date(y, 0, 1)), to: today }
    case 'all': return { from: entries[0]?.date ?? today, to: today }
  }
}
