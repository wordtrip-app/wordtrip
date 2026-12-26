import type { CourseContent } from '../course.ts'
import { italianCities } from './journey.ts'
import { phase01 } from './phases/01-sua-cidade.ts'

// Everything the Italian course teaches, in a file of its own: the app loads only the one in use (content/course.ts).

export const course: CourseContent = { phases: [phase01], cities: italianCities, packs: [], wildcards: [], extraExamples: {} }
