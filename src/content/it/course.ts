import type { CourseContent } from '../course.ts'
import { italianCities } from './journey.ts'
import { phase01 } from './phases/01-sua-cidade.ts'
import { phase02 } from './phases/02-santa-teresa.ts'
import { phase03 } from './phases/03-venda-nova-do-imigrante.ts'
import { phase04 } from './phases/04-belo-horizonte.ts'
import { phase05 } from './phases/05-pocos-de-caldas.ts'
import { phase06 } from './phases/06-campos-do-jordao.ts'
import { phase07 } from './phases/07-santos.ts'
import { phase08 } from './phases/08-nova-trento.ts'
import { phase09 } from './phases/09-nova-veneza.ts'
import { phase10 } from './phases/10-antonio-prado.ts'
import { phase11 } from './phases/11-bento-goncalves.ts'
import { phase12 } from './phases/12-sao-miguel-das-missoes.ts'

// Everything the Italian course teaches, in a file of its own: the app loads only the one in use (content/course.ts).

export const course: CourseContent = { phases: [phase01, phase02, phase03, phase04, phase05, phase06, phase07, phase08, phase09, phase10, phase11, phase12], cities: italianCities, packs: [], wildcards: [], extraExamples: {} }
