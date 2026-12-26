import { byLanguage } from '../language.ts'
import * as en from './en/stories.ts'
import * as es from './es/stories.ts'
import * as fr from './fr/stories.ts'
import * as it from './it/stories.ts'

// The characters and curiosities of the language being studied.

const course = byLanguage({ en, es, fr, it })
export const { STORIES, CUSTOMS_OFFICERS, FINAL_BOSS } = course
export type { CityStory } from './en/stories.ts'
