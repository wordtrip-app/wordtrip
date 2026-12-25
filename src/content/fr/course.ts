import type { CourseContent } from '../course.ts'
import { frenchCities } from './journey.ts'
import { phase01 } from './phases/01-sua-cidade.ts'

// Everything the French course teaches, in a file of its own: the app loads only the one in use (content/course.ts).

const phases = [phase01]

// The shop packs and the Palavras-coringa come later.
export const course: CourseContent = { phases, cities: frenchCities, packs: [], wildcards: [], extraExamples: {} }
