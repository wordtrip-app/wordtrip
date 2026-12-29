import type { BossAttempt } from '../db/db.ts'
import type { City } from '../content/types.ts'
import { LEGS } from '../content/legs.ts'
import { customsId, isCustomsId } from './customs.ts'
import { withoutReleases } from './released.ts'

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
  /** The finished try with the best score (the first one to reach it); undefined if every try was left in the middle. */
  bestTry?: TestTry
  /** Average of every finished try (until passing and retakes), rounded; tries left in the middle stay out. */
  average?: number
  last: Date
}

const pctOf = (a: BossAttempt) => tryPct(a.correct, a.total)

/** Everything with a real score: the customs a placement test passed keeps the test's score; the cities it released have none. */
const scored = (attempts: BossAttempt[]) => withoutReleases(attempts).filter((a) => !a.simulated)

/** Real tries only: the customs passed by a placement test is the same try as the test itself, so it doesn't count twice. */
export function realTries(attempts: BossAttempt[]): BossAttempt[] {
  const placements = new Set(attempts.filter((a) => a.phaseId.startsWith('placement:')).map((a) => a.at.getTime()))
  return scored(attempts).filter((a) => !a.skipped && (a.phaseId.startsWith('placement:') || !placements.has(a.at.getTime())))
}

/** One entry per test, the most recent first; each test's tries in the order they happened. */
export function testStats(attempts: BossAttempt[]): TestStats[] {
  const byTest = new Map<string, BossAttempt[]>()
  for (const a of scored(attempts)) byTest.set(a.phaseId, [...(byTest.get(a.phaseId) ?? []), a])
  return [...byTest.entries()]
    .map(([id, list]) => {
      const sorted = [...list].sort((a, b) => a.at.getTime() - b.at.getTime())
      const all = sorted.map((a) => ({ at: a.at, pct: pctOf(a), passed: a.passed, unfinished: !!a.unfinished }))
      const firstPass = all.findIndex((t) => t.passed)
      const tries = firstPass < 0 ? all : all.slice(0, firstPass + 1)
      const retakes = firstPass < 0 ? [] : all.slice(firstPass + 1)
      const finished = all.filter((t) => !t.unfinished)
      return {
        id,
        tries,
        retakes,
        passed: firstPass >= 0,
        best: Math.max(...all.map((t) => t.pct)),
        bestTry: finished.reduce<TestTry | undefined>((best, t) => (!best || t.pct > best.pct ? t : best), undefined),
        average: averageOf(finished.map((t) => t.pct)),
        last: sorted[sorted.length - 1].at,
      }
    })
    .sort((a, b) => b.last.getTime() - a.last.getTime())
}

/** Average of the scores, rounded; undefined when there is none. */
function averageOf(scores: number[]): number | undefined {
  return scores.length ? Math.round(scores.reduce((sum, p) => sum + p, 0) / scores.length) : undefined
}

/**
 * The date lines of a test. The best score only gets its own line when it came on another day:
 * beaten and best on the same day say just "Vencido em"; while not beaten, a best score on the
 * day of the last try says just "Melhor nota em". `passedLabel`: the Bible packs say "Aprovado em".
 */
export function testDates({ tries, passed, bestTry, last }: TestStats, passedLabel = 'Vencido em'): { label: string; date: string }[] {
  const text = (d: Date) => d.toLocaleDateString('pt-BR')
  const main = passed ? { label: passedLabel, date: text(tries[tries.length - 1].at) } : { label: 'Última prova em', date: text(last) }
  if (!bestTry) return [main]
  const best = { label: 'Melhor nota em', date: text(bestTry.at) }
  if (best.date !== main.date) return [main, best]
  return [passed ? main : best]
}

/** The message at the end of a retake, comparing the new score with the best one before it. */
export interface RecordNote {
  tone: 'up' | 'same' | 'down'
  icon: string
  title: string
  text: string
}

/** Score (%) of a try, as the Dashboard shows it. */
export const tryPct = (correct: number, total: number) => (total ? Math.round((correct / total) * 100) : 0)

/**
 * The message at the end of a test taken again after passing it: a new record (and how far from
 * 100%), the same score, or below the record (which stays). Undefined without an earlier score.
 */
export function recordNote(previousBest: number | undefined, pct: number): RecordNote | undefined {
  if (previousBest === undefined) return undefined
  if (pct > previousBest) {
    if (pct === 100) return { tone: 'up', icon: '💯', title: 'Nota máxima!', text: `Você foi de ${previousBest}% para 100% nesta prova. Daqui não dá para subir mais.` }
    const gap = 100 - pct
    const left = gap === 1 ? 'Falta só 1 ponto' : gap <= 10 ? `Faltam só ${gap} pontos` : `Faltam ${gap} pontos`
    return { tone: 'up', icon: '🎊', title: 'Novo recorde!', text: `Sua melhor nota nesta prova subiu de ${previousBest}% para ${pct}%. ${left} para os 100%.` }
  }
  if (pct === previousBest) {
    return pct === 100
      ? { tone: 'same', icon: '💯', title: 'Nota máxima de novo!', text: 'Você repetiu os 100% nesta prova.' }
      : { tone: 'same', icon: '🎯', title: 'Empatou com o seu recorde', text: `(${pct}%). Falta pouco para passar dele!` }
  }
  return { tone: 'down', icon: '💪', title: 'Não foi dessa vez.', text: `Você fez ${pct}%, e o seu recorde continua ${previousBest}%. As palavras que escaparam já voltaram para a revisão: estude mais um pouco e tente de novo.` }
}

/** Best score (%) in one test, finished or not; undefined if never taken. */
export function bestPct(testId: string, attempts: BossAttempt[]): number | undefined {
  const tries = scored(attempts).filter((a) => a.phaseId === testId && a.total > 0)
  return tries.length ? Math.max(...tries.map(pctOf)) : undefined
}

/** Best score (%) from which a test gives each medal below the 70% that passes. */
export const PASS_FROM = 70
export const SILVER_FROM = 50
export const BRONZE_FROM = 30

/** The medal of a best score: 🥇 from the 70% that passes, 🥈 from 50%, 🥉 from 30%; below that, none (empty). */
export function medalFor(pct: number): string {
  return pct >= PASS_FROM ? '🥇' : pct >= SILVER_FROM ? '🥈' : pct >= BRONZE_FROM ? '🥉' : ''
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
 * first boss is beaten (or its customs, by a placement test). `next` is the boss being tried now (first city still without a medal, with tries):
 * it stays on top, even when it is the first boss of a level that has not shown up yet.
 */
export function cityTestsByLeg(tests: TestStats[], route: Pick<City, 'phaseId' | 'cefr'>[]): { next?: TestStats; legs: LegTests[] } {
  const cefrOf = new Map<string, string>(route.map((c) => [c.phaseId, c.cefr]))
  for (const leg of LEGS) cefrOf.set(customsId(leg.cefr), leg.cefr)
  const passed = new Set(tests.filter((t) => t.passed).map((t) => t.id))
  // The route in test order: each leg's cities, then its customs.
  const steps = route.flatMap((c, i) => (route[i + 1]?.cefr !== c.cefr ? [c.phaseId, customsId(c.cefr)] : [c.phaseId]))
  // A leg whose customs was passed is behind, even with bosses a placement test left waiting.
  const behind = new Set(LEGS.filter((leg) => passed.has(customsId(leg.cefr))).map((leg) => leg.cefr as string))
  const medals = new Set(tests.filter((t) => t.passed || t.best >= (isCustomsId(t.id) ? SILVER_FROM : BRONZE_FROM)).map((t) => t.id))
  const current = steps.find((id) => !medals.has(id) && !behind.has(cefrOf.get(id) ?? ''))
  const next = current && tests.find((t) => t.id === current)
  const legs = LEGS.map((leg) => {
    const list = tests.filter((t) => cefrOf.get(t.id) === leg.cefr)
    // The customs is listed with its leg but is not a city: it stays out of "🏆 12 de 12".
    const cityTests = list.filter((t) => !isCustomsId(t.id))
    return { cefr: leg.cefr, name: leg.name, beaten: cityTests.filter((t) => t.passed).length, total: route.filter((c) => c.cefr === leg.cefr).length, tests: list }
  }).filter((leg) => leg.beaten > 0 || behind.has(leg.cefr) || leg.tests.some((t) => t.id !== current && medalFor(t.best) !== ''))
  return { ...(next ? { next } : {}), legs }
}
