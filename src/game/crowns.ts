import { isCityId, isSpanish } from '../language.ts'
import type { City } from '../content/types.ts'
import type { BossAttempt, SchoolLesson } from '../db/db.ts'
import { CHALLENGES as DIRECTIONS, directionsLessonId } from '../directions/trail.ts'
import { EXAM_ID, EXAM_QUESTIONS } from '../school/quiz.ts'
import { CITY_BOSS_QUESTIONS } from './boss.ts'
import { CUSTOMS_QUESTIONS, customsId } from './customs.ts'
import { inCourse } from './features.ts'
import { FINAL_PER_LEVEL, FINAL_ROUNDS, finalRoundId, finalTrophy } from './finalBoss.ts'
import { PACK_BOSS_QUESTIONS, packBossId, SHELVES, shelfInfo } from './shop.ts'
import type { Shelf } from '../content/types.ts'
import { bestPct } from './testStats.ts'
import { TRAIL_BOSSES, TRAIL_ICON } from './trailBosses.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { releasedShopDecks } from '../content/en/whoami/shop.ts'
import { cardRecords, deckCeiling, deckScore, MEDALS, type WhoAmIDeck } from '../whoami/game.ts'

// The last two crowns of the trip, for the Dashboard: 💎 Platina (gold in every test of the base
// game, Who am I? decks included) and 💯 Zerar o app (100% in every test of the app, weighed). Both read the saved tests only.
// Kept free of React and of the database so it is easy to test.

/** Size given to a trail mini boss never taken (its number of questions is known only after a try). */
export const TRAIL_DEFAULT_SIZE = 10

/** Weight of each block in the 💯 bar (they add up to 1). */
export const COMPLETION_BLOCKS = [
  { id: 'trip', icon: '🗺️', name: 'Viagem', weight: 0.6, about: 'Chefões das cidades, Aduanas e Chefão Final' },
  { id: 'school', icon: '🏫', name: 'Autoescola e trilhas', weight: 0.25, about: isSpanish ? 'CNH e mini chefões das trilhas' : 'CNH, mini chefões das trilhas e baralhos do Who am I?' },
  { id: 'shop', icon: '🏪', name: 'Lojinha', weight: 0.15, about: 'Mini chefões dos pacotes (pacote não comprado conta 0%)' },
] as const

export type BlockId = (typeof COMPLETION_BLOCKS)[number]['id']

/** One test of the app, as the crowns see it. */
export interface CrownTest {
  id: string
  name: string
  block: BlockId
  /** Questions in the test: its weight inside the block. */
  size: number
  /** Best real score, from 0 to 1 (0 if never taken; a city skipped by placement is 0 until redone). */
  best: number
  /** Won with gold (70% or more); cities and customs skipped by placement count too. */
  gold: boolean
  /** The line it counts in when its 💎 Platina group opens ("🪪 CNH", "📝 Gramática", "🧃 Básicos"). */
  part?: string
}

export interface CrownInput {
  route: Pick<City, 'phaseId' | 'name'>[]
  attempts: BossAttempt[]
  lessons: SchoolLesson[]
  packs: { id: string; name: string; shelf?: Shelf }[]
  /** The Who am I? decks of the shop that count (by default, the ones out for everyone). */
  shopDecks?: WhoAmIDeck[]
}

const passed = (id: string, attempts: BossAttempt[]) => attempts.some((a) => a.passed && a.phaseId === id)
const best = (id: string, attempts: BossAttempt[]) => (bestPct(id, attempts) ?? 0) / 100

/** Directions challenges still being written ("em breve") are not tests yet. */
const soon = new Set(DIRECTIONS.filter((c) => c.words.length === 0).map((c) => directionsLessonId(c.id)))

/** Every test of the app: cities, customs, Final Boss rounds, CNH, trail mini bosses and shop packs. */
export function crownTests({ route, attempts, lessons, packs, shopDecks = releasedShopDecks }: CrownInput): CrownTest[] {
  const lessonById = new Map(lessons.map((l) => [l.id, l]))
  const legs = [...new Set(route.map((c) => c.phaseId.split(':')[1]?.toUpperCase()))].filter(Boolean)
  return [
    ...route.map((c) => ({ id: c.phaseId, name: `Chefão de ${c.name}`, block: 'trip' as const, size: CITY_BOSS_QUESTIONS, best: best(c.phaseId, attempts), gold: passed(c.phaseId, attempts) })),
    ...legs.map((cefr) => {
      const id = customsId(cefr as City['cefr'])
      return { id, name: `Aduana do ${cefr}`, block: 'trip' as const, size: CUSTOMS_QUESTIONS, best: best(id, attempts), gold: passed(id, attempts) }
    }),
    ...FINAL_ROUNDS.map((r) => {
      const id = finalRoundId(r.n)
      return { id, name: `Chefão Final · Round ${r.n}`, block: 'trip' as const, size: FINAL_PER_LEVEL * 2, best: best(id, attempts), gold: passed(id, attempts) }
    }),
    { id: EXAM_ID, name: 'Prova da CNH', block: 'school' as const, size: EXAM_QUESTIONS, best: best(EXAM_ID, attempts), gold: passed(EXAM_ID, attempts), part: '🪪 CNH' },
    ...TRAIL_BOSSES.filter((b) => !soon.has(b.id)).map((b) => {
      const l = lessonById.get(b.id)
      const taken = !!l && l.total > 0
      return { id: b.id, name: `${b.trail} · ${b.name}`, block: 'school' as const, size: taken ? l.total : TRAIL_DEFAULT_SIZE, best: taken ? Math.min(1, l.best / l.total) : 0, gold: !!l?.passedAt, part: `${TRAIL_ICON[b.trail]} ${b.trail}` }
    }),
    // 🕵️ Who am I?: each deck is a test of its cards; the score is the sum of the best marks.
    ...whoAmITests(lessons, shopDecks),
    // Packs shelf by shelf, so the 💎 Platina lists the shelves in the shop's order.
    ...[...packs].sort((a, b) => shelfOrder(a.shelf) - shelfOrder(b.shelf)).map((p) => {
      const id = packBossId(p.id)
      const shelf = p.shelf && shelfInfo(p.shelf)
      return { id, name: `Pacote ${p.name}`, block: 'shop' as const, size: PACK_BOSS_QUESTIONS, best: best(id, attempts), gold: passed(id, attempts), part: shelf ? `${shelf.icon} ${shelf.name}` : undefined }
    }),
  ]
}

const shelfOrder = (shelf?: Shelf) => (shelf ? SHELVES.findIndex((s) => s.shelf === shelf) : SHELVES.length)

/** Id of a Who am I? deck as a crown test. */
export const whoAmITestId = (deckId: string) => `whoami-deck:${deckId}`

/** The Who am I? decks that have cards (the shop's too, once out for everyone), with their score as a share of the ceiling. */
function whoAmITests(lessons: SchoolLesson[], shopDecks: WhoAmIDeck[]): CrownTest[] {
  if (!inCourse('whoami')) return []
  const records = cardRecords(lessons)
  return [...DECKS, ...shopDecks].filter((d) => d.cards.length).map((d) => {
    const best = deckScore(d, records) / deckCeiling(d)
    return { id: whoAmITestId(d.id), name: `Who am I? · ${d.name}`, block: 'school' as const, size: d.cards.length, best, gold: best >= MEDALS[0].share }
  })
}

/** 💎 Platina: gold in every test, shop packs included (bought or not). The Oficina and its rival stay out. */
export interface PlatinumGroup {
  id: string; icon: string; name: string; gold: number; total: number
  /** The lines inside a group that opens: the CNH and each trail, or each shelf of the shop. */
  parts?: { name: string; gold: number; total: number }[]
}

export function platinumGroups(tests: CrownTest[], attempts: BossAttempt[]): PlatinumGroup[] {
  const count = (list: CrownTest[]) => ({ gold: list.filter((t) => t.gold).length, total: list.length })
  const school = tests.filter((t) => t.block === 'school' && !t.id.startsWith('whoami-deck:'))
  const shop = tests.filter((t) => t.block === 'shop')
  return [
    { id: 'cities', icon: '🏆', name: 'Chefões das cidades', ...count(tests.filter((t) => isCityId(t.id))) },
    { id: 'customs', icon: '🛂', name: 'Aduanas', ...count(tests.filter((t) => t.id.startsWith('customs:'))) },
    // The two rounds make one gold: the 🏆.
    { id: 'final', icon: '🏆', name: 'Chefão Final (os 2 rounds)', gold: finalTrophy(attempts) ? 1 : 0, total: 1 },
    // The CNH counts once, as the first line inside the Autoescola.
    { id: 'school', icon: '🥇', name: 'Mini chefões da Autoescola', ...count(school), parts: partsOf(school) },
    ...(inCourse('whoami') ? [{ id: 'whoami', icon: '🕵️', name: 'Baralhos do Who am I?', ...count(tests.filter((t) => t.id.startsWith('whoami-deck:'))) }] : []),
    { id: 'packs', icon: '🏪', name: 'Mini chefões da lojinha', ...count(shop), parts: partsOf(shop) },
  ]
}

/** The tests grouped by their `part` (CNH, each trail, each shelf), in the order they come. */
function partsOf(tests: CrownTest[]): { name: string; gold: number; total: number }[] {
  const parts = new Map<string, { name: string; gold: number; total: number }>()
  for (const t of tests) {
    const name = t.part ?? 'Outros'
    const part = parts.get(name) ?? { name, gold: 0, total: 0 }
    part.total++
    if (t.gold) part.gold++
    parts.set(name, part)
  }
  return [...parts.values()]
}

/** Golds won and golds in the 💎 Platina; it is won when they meet. */
export function platinumScore(groups: PlatinumGroup[]): { gold: number; total: number; won: boolean } {
  const gold = groups.reduce((sum, g) => sum + g.gold, 0)
  const total = groups.reduce((sum, g) => sum + g.total, 0)
  return { gold, total, won: total > 0 && gold === total }
}

export interface BlockCompletion { id: BlockId; icon: string; name: string; about: string; weight: number; share: number; closest: CrownTest[] }

/**
 * 💯 Zerar o app: in each block, the best scores weighed by their number of questions; the blocks
 * weigh 60/25/15. `closest`: the tests already taken but still below 100%, best scores first, to aim at next.
 */
export function completion(tests: CrownTest[]): { share: number; blocks: BlockCompletion[] } {
  const blocks = COMPLETION_BLOCKS.map((b) => {
    const mine = tests.filter((t) => t.block === b.id)
    const size = mine.reduce((sum, t) => sum + t.size, 0)
    const share = size ? mine.reduce((sum, t) => sum + t.size * t.best, 0) / size : 1
    const closest = mine.filter((t) => t.best > 0 && t.best < 1).sort((x, y) => y.best - x.best).slice(0, 3)
    return { ...b, share, closest }
  })
  return { share: blocks.reduce((sum, b) => sum + b.weight * b.share, 0), blocks }
}

/** A share shown as a whole percentage, never rounded up to 100% before it is complete. */
export const completionPct = (share: number) => (share >= 1 ? 100 : Math.min(99, Math.floor(share * 100)))
