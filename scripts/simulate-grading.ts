// Compares the rating buttons with the automatic grading (🧪) on a simulated learner.
// Run: node scripts/simulate-grading.ts   (Node 22.18+ runs TypeScript directly)
//
// A rough model, good for comparing the two systems with the same learner, not for exact numbers:
// - Each word has a hidden "true memory" (an FSRS card updated only by whether the learner really
//   remembered). The chance of remembering at a review is its retrievability.
// - 25% of the new words are already known; the others start unknown.
// - Buttons: the learner rates with a bias. After picking an option without remembering the word,
//   they still press Fácil 30% of the time (the bias the automatic grading removes).
// - Automatic: remembered → types (sometimes with Traduzir); didn't → opens the options.
import { createEmptyCard, fsrs, Rating, State } from 'ts-fsrs'
import { autoGrade, autoRating, AUTO_SCORE } from '../src/study/autoGrade.ts'
import { applyKnownShortcut, applyReview, applySuperEasy, lightOf, newStudyCard } from '../src/study/scheduler.ts'
import { finalScore, toRating } from '../src/study/scoring.ts'

type System = 'buttons' | 'auto' | 'auto-bom'
const DAYS = 90
const NEW_PER_DAY = 5
const ALREADY_KNOWN = 0.25
const RECOGNIZE = 0.5 // chance of picking the right option without recalling the word
const USES_TRANSLATION = 0.2
const DAY = 86_400_000
const truth = fsrs({ enable_fuzz: false })

function pick<T>(rand: () => number, weighted: [T, number][]): T {
  let r = rand()
  for (const [v, w] of weighted) if ((r -= w) < 0) return v
  return weighted[weighted.length - 1][0]
}

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

function run(system: System, seed: number) {
  const rand = seeded(seed)
  const start = new Date('2027-01-01T09:00:00Z')
  const words: { app: ReturnType<typeof newStudyCard>; mind: ReturnType<typeof createEmptyCard>; known: boolean; isNew: boolean; greenDay?: number; addedDay: number }[] = []
  let reviews = 0, newCount = 0, greenReviews = 0, greenMisses = 0, wrong = 0
  for (let day = 0; day < DAYS; day++) {
    const now = new Date(start.getTime() + day * DAY)
    for (let i = 0; i < NEW_PER_DAY; i++) {
      const known = rand() < ALREADY_KNOWN
      // A word already known has a strong memory from the start (about two months).
      const mind = known ? { ...createEmptyCard(now), state: State.Review, stability: 60, difficulty: 3, reps: 1, last_review: now } : createEmptyCard(now)
      words.push({ app: newStudyCard(`w${words.length}`, 'route', now), mind, known, isNew: true, addedDay: day })
    }
    // Every card due today, plus the in-session repeats (learning steps under 15 minutes).
    let queue = words.filter((w) => w.isNew ? words.indexOf(w) >= words.length - NEW_PER_DAY : w.app.fsrs.due.getTime() <= now.getTime() + 12 * 3600_000)
    let guard = 0
    while (queue.length && guard++ < 1000) {
      const next: typeof queue = []
      for (const w of queue) {
        const at = new Date(now.getTime() + guard * 20 * 60_000)
        const r = w.isNew && !w.known ? 0 : truth.get_retrievability(w.mind, at, false)
        const recalled = rand() < r
        const wasGreen = lightOf(w.app.fsrs) === 'learned'
        const translation = rand() < USES_TRANSLATION
        let correct: boolean
        if (system !== 'buttons') {
          const typed = recalled && rand() > 0.15
          correct = typed ? true : recalled || rand() < RECOGNIZE
          let g = autoGrade({ correct, typed, typo: false, usedTranslation: translation, usedHint: false, isNew: w.isNew, superEasyAllowed: true })
          // Variant: in a review, typing from memory is Bom (Fácil would need a fast answer).
          if (system === 'auto-bom' && g === 'easy' && !w.isNew) g = 'good'
          w.app = g === 'superEasy' ? applySuperEasy(w.app, at, rand) : applyReview({ ...w.app, mode: typed ? 'typing' : 'choice' }, autoRating(g), AUTO_SCORE[g], correct, at)
        } else if (w.isNew && recalled && rand() < 0.7) {
          correct = true // "Já sei", typed right with no help
          w.app = applyKnownShortcut(w.app, at)
        } else {
          const typing = w.app.mode === 'typing'
          correct = recalled || (!typing && rand() < RECOGNIZE)
          const self = !correct ? 2 : pick(rand, recalled ? [[10, 0.5], [8, 0.4], [5, 0.1]] : [[10, 0.3], [8, 0.5], [5, 0.2]])
          const score = finalScore({ selfScore: self, correct, typo: false, usedTranslation: translation, usedHint: false })
          w.app = applyReview(w.app, toRating(score), score, correct, at)
        }
        // The true memory only grows when the word was really remembered.
        w.mind = truth.next(w.mind, at, recalled ? Rating.Good : Rating.Again).card
        reviews++
        if (w.isNew) newCount++
        if (!correct) wrong++
        if (wasGreen) { greenReviews++; if (!recalled) greenMisses++ }
        w.isNew = false
        if (w.greenDay === undefined && lightOf(w.app.fsrs) === 'learned') w.greenDay = day - w.addedDay
        if (w.app.fsrs.due.getTime() - at.getTime() < 15 * 60_000) next.push(w)
      }
      queue = next
    }
  }
  const end = new Date(start.getTime() + DAYS * DAY)
  const green = words.filter((w) => lightOf(w.app.fsrs) === 'learned').length
  const retention = words.reduce((s, w) => s + truth.get_retrievability(w.mind, end, false), 0) / words.length
  const greenDays = words.filter((w) => w.greenDay !== undefined).map((w) => w.greenDay!)
  return {
    reviews: reviews - newCount,
    minutes: ((reviews - newCount) * 12 + newCount * 30) / 60,
    green: green / words.length,
    daysToGreen: greenDays.reduce((s, d) => s + d, 0) / (greenDays.length || 1),
    greenMiss: greenMisses / (greenReviews || 1),
    wrong: wrong / reviews,
    retention,
  }
}

const SEEDS = 20
for (const system of ['buttons', 'auto', 'auto-bom'] as System[]) {
  const runs = Array.from({ length: SEEDS }, (_, i) => run(system, i + 1))
  const avg = (k: keyof (typeof runs)[0]) => runs.reduce((s, r) => s + r[k], 0) / runs.length
  console.log(system.padEnd(8),
    `revisões ${avg('reviews').toFixed(0)}`,
    `· minutos ${avg('minutes').toFixed(0)}`,
    `· 🟢 no fim ${(avg('green') * 100).toFixed(0)}%`,
    `· dias até 🟢 ${avg('daysToGreen').toFixed(1)}`,
    `· 🟢 esquecido na revisão ${(avg('greenMiss') * 100).toFixed(0)}%`,
    `· erros ${(avg('wrong') * 100).toFixed(0)}%`,
    `· memória real no fim ${(avg('retention') * 100).toFixed(0)}%`)
}
