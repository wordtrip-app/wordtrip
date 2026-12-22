import type { Grade } from 'ts-fsrs'
import { Rating } from 'ts-fsrs'

/**
 * Automatic grading (🧪 test switch in Ajustes, on by default): the app grades the answer from
 * what the learner did, instead of the four buttons.
 *
 * - The starting grade comes from how the word was answered: typed from memory = Fácil
 *   (Super Fácil on a new card), chosen among the options = Bom. On a review (a card already
 *   learned, FSRS state Review, 🟡 or 🟢) opening the options is at most Difícil: there the goal
 *   is to recall the word alone, so the word comes back sooner.
 * - Each help used (Traduzir, Dica, a "Quase!" typo) lowers it one step, down to Difícil.
 * - A wrong answer is Errei; the right word in the wrong form (-s, -ed…) or a synonym written on
 *   the card is Difícil.
 *
 * Super Fácil exists only on a new card typed exactly with no help at all, and never when the
 * Portuguese is shown from the start (modo iniciante, everyday phrases): there typing the word
 * is a translation, not a recall from the English definition.
 */
export type AutoGrade = 'superEasy' | 'easy' | 'good' | 'hard' | 'again'

export interface AutoGradeInput {
  correct: boolean
  /** Answered by typing, without opening the options. */
  typed: boolean
  typo: boolean
  usedTranslation: boolean
  usedHint: boolean
  /** A wrong answer that was the right word in the wrong form (see isFormError). */
  formError?: boolean
  /** A wrong answer that was a synonym written on the card (see isCardSynonym). */
  synonym?: boolean
  /** First time the card is answered. */
  isNew: boolean
  /** The card was already learned (FSRS state Review) before this answer. */
  isReview?: boolean
  /** False when the Portuguese is shown from the start (modo iniciante, everyday phrases). */
  superEasyAllowed: boolean
}

/** Grades from best to worst for a right answer; helps move down this ladder. */
const LADDER: AutoGrade[] = ['superEasy', 'easy', 'good', 'hard']

export function autoGrade(i: AutoGradeInput): AutoGrade {
  if (!i.correct) return i.formError || i.synonym ? 'hard' : 'again'
  const start = !i.typed ? (i.isReview ? 3 : 2) : i.isNew && i.superEasyAllowed ? 0 : 1
  const helps = Number(i.typo) + Number(i.usedTranslation) + Number(i.usedHint)
  return LADDER[Math.min(start + helps, LADDER.length - 1)]
}

/** The 0–10 score saved for each grade (same bands as the buttons: Errei 2 · Difícil 5 · Bom 8 · Fácil 9–10). */
export const AUTO_SCORE: Record<AutoGrade, number> = { superEasy: 10, easy: 9, good: 8, hard: 5, again: 2 }

export const AUTO_LABEL: Record<AutoGrade, string> = {
  superEasy: 'Super Fácil',
  easy: 'Fácil',
  good: 'Bom',
  hard: 'Difícil',
  again: 'Errei',
}

/** FSRS rating for a grade (Super Fácil is scheduled on its own, see applySuperEasy). */
export function autoRating(g: AutoGrade): Grade {
  if (g === 'again') return Rating.Again
  if (g === 'hard') return Rating.Hard
  if (g === 'good') return Rating.Good
  return Rating.Easy
}

/** One short line on why the answer got its grade, shown after answering. */
export function autoReason(i: AutoGradeInput): string {
  if (!i.correct) return i.synonym ? 'respondeu um sinônimo' : i.formError ? 'acertou a palavra, errou só a forma' : 'resposta errada'
  const helps = [i.usedTranslation && 'tradução', i.usedHint && 'dica', i.typo && 'um erro de letra'].filter(Boolean) as string[]
  const how = i.typed ? 'digitou de memória' : i.isReview ? 'escolheu nas alternativas numa revisão' : 'escolheu nas alternativas'
  return helps.length ? `${how}, com ${helps.join(' e ')}` : `${how}, sem ajuda`
}
