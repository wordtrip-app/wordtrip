import { byLanguage, byTrip } from '../language.ts'
import * as us from './en/stories.ts'
import * as uk from './en/uk/stories.ts'
import * as es from './es/stories.ts'
import * as fr from './fr/stories.ts'
import * as it from './it/stories.ts'

// The characters and curiosities of the language being studied.

const course = byLanguage({ en: byTrip<Pick<typeof us, 'STORIES' | 'CUSTOMS_OFFICERS' | 'FINAL_BOSS'>>(us, uk), es, fr, it })
export const { STORIES, CUSTOMS_OFFICERS, FINAL_BOSS } = course
export type { CityStory } from './en/stories.ts'
