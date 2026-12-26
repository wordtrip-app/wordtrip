import { byLanguage } from '../language.ts'
import type { City, Explanation, GapSentence, Pack, Phase, WildcardChallenge } from './types.ts'

// The words of one course are megabytes of text, so each course is a file of its own and the app
// reads only the one in use. All of them are still kept on the phone, to change language offline.

export interface CourseContent {
  phases: Phase[]
  cities: City[]
  packs: Pack[]
  wildcards: WildcardChallenge[]
  /** More sentences for the words of the route, by sense id. */
  extraExamples: Record<string, GapSentence[]>
  /** The "💬 Explicação" of the cards that don't carry their own, by sense id (English). */
  explanations?: Record<string, Explanation>
}

let inUse: CourseContent | undefined
export function courseInUse(): CourseContent {
  if (!inUse) throw new Error('Load the course before content/index.ts (content/course.ts)')
  return inUse
}

/** Reads the content of the language being studied. It has to finish before any screen is imported (main.tsx). */
export async function loadCourse(): Promise<void> {
  const { course } = await byLanguage({
    en: () => import('./en/course.ts'),
    es: () => import('./es/course.ts'),
    fr: () => import('./fr/course.ts'),
    it: () => import('./it/course.ts'),
  })()
  inUse = course
}
