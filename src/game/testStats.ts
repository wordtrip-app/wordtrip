import type { BossAttempt } from '../db/db.ts'
import type { City } from '../content/types.ts'
import { LEGS } from '../content/legs.ts'
import { customsId, isCustomsId } from './customs.ts'

// Numbers for the "Provas" card of the Dashboard: every test taken (city bosses, customs, pack
// mini-bosses, the CNH test and the placement tests), with tries, best and average score and the
// evolution of the scores. Pure functions, so they are easy to test.

export interface TestTry {
  at: Date
  /** Score from 0 to 100. */
  pct: number
  passed: boolean
  /** Left in the middle (counts as a loss). */
  unfinished: boolean
}

export interface TestStats {
  id: string
  /** Tries until the first pass (all of them while not passed yet). */
  tries: TestTry[]
  /** Tries taken after passing, to improve the score: kept apart so "how many to pass" stays true. */
  retakes: TestTry[]
  passed: boolean
  best: number
  average: number
  last: Date
}

const pctOf = (a: BossAttempt) => (a.total ? Math.round((a.correct / a.total) * 100) : 0)

/** Real tries only: cities finished by a placement test are not tries (older ones share its time). */
export function realTries(attempts: BossAttempt[]): BossAttempt[] {
  const placements = new Set(attempts.filter((a) => a.phaseId.startsWith('placement:')).map((a) => a.at.getTime()))
  return attempts.filter((a) => !a.skipped && (a.phaseId.startsWith('placement:') || !placements.has(a.at.getTime())))
}

/** One entry per test, the most recent first; each test's tries in the order they happened. */
export function testStats(attempts: BossAttempt[]): TestStats[] {
  const byTest = new Map<string, BossAttempt[]>()
  for (const a of realTries(attempts)) byTest.set(a.phaseId, [...(byTest.get(a.phaseId) ?? []), a])
  return [...byTest.entries()]
    .map(([id, list]) => {
      const sorted = [...list].sort((a, b) => a.at.getTime() - b.at.getTime())
      const all = sorted.map((a) => ({ at: a.at, pct: pctOf(a), passed: a.passed, unfinished: !!a.unfinished }))
      const firstPass = all.findIndex((t) => t.passed)
      const tries = firstPass < 0 ? all : all.slice(0, firstPass + 1)
      const retakes = firstPass < 0 ? [] : all.slice(firstPass + 1)
      return {
        id,
        tries,
        retakes,
        passed: firstPass >= 0,
        best: Math.max(...all.map((t) => t.pct)),
        average: Math.round(tries.reduce((sum, t) => sum + t.pct, 0) / tries.length),
        last: sorted[sorted.length - 1].at,
      }
    })
    .sort((a, b) => b.last.getTime() - a.last.getTime())
}

/** Best score (%) in one test, real tries only (finished or not); undefined if never taken. */
export function bestPct(testId: string, attempts: BossAttempt[]): number | undefined {
  const tries = realTries(attempts).filter((a) => a.phaseId === testId && a.total > 0)
  return tries.length ? Math.max(...tries.map(pctOf)) : undefined
}

/** The medal of a best score: 🥉 below 40%, 🥈 below the 70% that passes, 🥇 from 70% on. */
export function medalFor(pct: number): string {
  return pct >= 70 ? '🥇' : pct >= 40 ? '🥈' : '🥉'
}

/**
 * A side-trail mini boss, from its saved row (best right answers out of total), split for the
 * challenge rows of the trails: the medal goes in the left column, beside the subject, and the
 * detail in the small grey line ("vencido · melhor nota 80%", or "melhor nota 55% · ainda não
 * vencido"). Undefined while it was never taken.
 */
export function trailBossSummary(row: { best: number; total: number; passedAt?: Date } | undefined): { medal: string; detail: string; pct: number } | undefined {
  if (!row?.total) return undefined
  const pct = Math.floor((row.best / row.total) * 100)
  return row.passedAt
    ? { medal: '🥇', detail: `vencido · melhor nota ${pct}%`, pct }
    : { medal: medalFor(Math.min(pct, 69)), detail: `melhor nota ${pct}% · ainda não vencido`, pct }
}

/** One level of the route in "Chefões das cidades": its city bosses, newest first. */
export interface LegTests {
  cefr: City['cefr']
  /** The leg's name, as on the map ("Brasil"). */
  name: string
  /** City bosses of the leg already beaten. */
  beaten: number
  /** City bosses in the leg. */
  total: number
  tests: TestStats[]
}

/**
 * The city bosses (and each leg's customs) grouped by level, so the list stays short. A level shows up only after its
 * first boss is beaten. `next` is the boss being tried now (first city not beaten, with tries):
 * it stays on top, even when it is the first boss of a level that has not shown up yet.
 */
export function cityTestsByLeg(tests: TestStats[], route: Pick<City, 'phaseId' | 'cefr'>[]): { next?: TestStats; legs: LegTests[] } {
  const cefrOf = new Map<string, string>(route.map((c) => [c.phaseId, c.cefr]))
  for (const leg of LEGS) cefrOf.set(customsId(leg.cefr), leg.cefr)
  const passed = new Set(tests.filter((t) => t.passed).map((t) => t.id))
  // The route in test order: each leg's cities, then its customs.
  const steps = route.flatMap((c, i) => (route[i + 1]?.cefr !== c.cefr ? [c.phaseId, customsId(c.cefr)] : [c.phaseId]))
  const current = steps.find((id) => !passed.has(id))
  const next = current && tests.find((t) => t.id === current)
  const legs = LEGS.map((leg) => {
    const list = tests.filter((t) => cefrOf.get(t.id) === leg.cefr)
    // The customs is listed with its leg but is not a city: it stays out of "🏆 12 de 12".
    const cityTests = list.filter((t) => !isCustomsId(t.id))
    return { cefr: leg.cefr, name: leg.name, beaten: cityTests.filter((t) => t.passed).length, total: route.filter((c) => c.cefr === leg.cefr).length, tests: list }
  }).filter((leg) => leg.beaten > 0)
  return { ...(next ? { next } : {}), legs }
}
