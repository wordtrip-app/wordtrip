import { isSpanish } from '../language.ts'
import * as en from './en/stories.ts'
import * as es from './es/stories.ts'

// The characters and curiosities of the language being studied.

const course = isSpanish ? es : en
export const { STORIES, CUSTOMS_OFFICERS, FINAL_BOSS } = course
export type { CityStory } from './en/stories.ts'
