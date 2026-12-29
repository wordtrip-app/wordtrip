// The score of every test in the app, in one place. A score is a percentage rounded the everyday
// way: above ,5 goes up, below goes down, and an exact ,5 stays as it is (69,5%). The medal and the
// pass always look at the rounded score, so they never disagree with the number on the screen.
// Kept free of React and of the database so it is easy to test.

/** Right answers out of the questions of one part of a test. */
export interface RoundResult { correct: number; total: number }

/** The score that beats every boss and mini boss. */
export const PASS_FROM = 70

/** Rounds a percentage: 69.4 → 69, 69.6 → 70 and an exact 69.5 stays 69.5. */
export function roundScore(pct: number): number {
  // Cleans floating point noise first, so an exact half is seen as one.
  const clean = Math.round(pct * 1e6) / 1e6
  return clean % 1 === 0.5 ? clean : Math.round(clean)
}

/** Score (%) of right answers out of a total. */
export const scorePct = (correct: number, total: number) => (total > 0 ? roundScore((correct / total) * 100) : 0)

/** Score (%) of a test in rounds: each one is worth the same, whatever its number of questions. */
export function roundsPct(rounds: RoundResult[]): number {
  const played = rounds.filter((r) => r.total > 0)
  return played.length ? roundScore((played.reduce((sum, r) => sum + r.correct / r.total, 0) / played.length) * 100) : 0
}

/** Score (%) of a saved try, in one part or in rounds. */
export const attemptPct = (a: RoundResult & { rounds?: RoundResult[] }) => (a.rounds?.length ? roundsPct(a.rounds) : scorePct(a.correct, a.total))

/** Whether a share of right answers (0 to 1) reaches the share a test asks for. */
export const reaches = (share: number, asked: number) => roundScore(share * 100) >= roundScore(asked * 100)

/** Right answers needed to reach a score, in a test of `total` questions. */
export function marksFor(from: number, total: number): number {
  let marks = 0
  while (marks < total && scorePct(marks, total) < from) marks++
  return marks
}

/** Right answers needed to win. */
export const passMark = (total: number) => marksFor(PASS_FROM, total)

export const hasPassed = (correct: number, total: number) => total > 0 && scorePct(correct, total) >= PASS_FROM

const comma = (n: number) => String(n).replace('.', ',')

/** Points between two scores: "3", or "2,5". */
export const fmtPoints = comma

/** "70%", or "69,5%" when the score stopped at an exact half. */
export const fmtPct = (pct: number) => `${comma(pct)}%`

/** The score of one round with a decimal ("78,6%"), so the traveler can check the final score. */
export const fmtRoundPct = ({ correct, total }: RoundResult) => `${comma(total > 0 ? Math.round((correct / total) * 1000) / 10 : 0)}%`
