import { autoGrade, autoReason, type AutoGrade, type AutoGradeInput } from '../study/autoGrade.ts'
import type { NumberRating } from './store.ts'

// 🧪 Automatic grading on the numbers trail: the same ladder as the word cards (typed from memory
// = Fácil, chosen among options = Bom, a "Quase!" typo one step down, wrong = Errei). There is no
// Super Fácil here (deck cards have no "new card" bonus) and no Traduzir or Dica to use.

/** The automatic-grading input for one numbers question. */
export function numberGradeInput(correct: boolean, typed: boolean, typo: boolean): AutoGradeInput {
  return { correct, typed, typo, usedTranslation: false, usedHint: false, isNew: false, superEasyAllowed: false }
}

const RATING: Record<AutoGrade, NumberRating> = { superEasy: 'easy', easy: 'easy', good: 'good', hard: 'hard', again: 'wrong' }

/** The trail rating the app gives on its own, and the short reason shown under the answer. */
export function numberAutoRating(input: AutoGradeInput): { rating: NumberRating; grade: AutoGrade; reason: string } {
  const grade = autoGrade(input)
  return { rating: RATING[grade], grade, reason: autoReason(input) }
}
