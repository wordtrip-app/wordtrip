import { describe, expect, it } from 'vitest'
import { numberAutoRating, numberGradeInput } from './grading.ts'

describe('numberAutoRating', () => {
  it('typed right with no typo is Fácil', () => {
    expect(numberAutoRating(numberGradeInput(true, true, false))).toMatchObject({ rating: 'easy', grade: 'easy' })
  })
  it('never gives Super Fácil', () => {
    expect(numberAutoRating(numberGradeInput(true, true, false)).grade).not.toBe('superEasy')
  })
  it('a typo goes one step down', () => {
    expect(numberAutoRating(numberGradeInput(true, true, true)).rating).toBe('good')
  })
  it('chosen among the options is Bom', () => {
    expect(numberAutoRating(numberGradeInput(true, false, false))).toMatchObject({ rating: 'good', reason: 'escolheu nas alternativas, sem ajuda' })
  })
  it('wrong is Errei', () => {
    expect(numberAutoRating(numberGradeInput(false, true, false)).rating).toBe('wrong')
  })
})
