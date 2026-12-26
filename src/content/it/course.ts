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
import { phase13 } from './phases/13-esteros-del-ibera.ts'
import { phase14 } from './phases/14-colonia-caroya.ts'
import { phase15 } from './phases/15-la-plata.ts'
import { phase16 } from './phases/16-mar-del-plata.ts'
import { phase17 } from './phases/17-pucon.ts'
import { phase18 } from './phases/18-capitan-pastene.ts'
import { phase19 } from './phases/19-chiloe.ts'
import { phase20 } from './phases/20-sydney.ts'
import { phase21 } from './phases/21-griffith.ts'
import { phase22 } from './phases/22-melbourne.ts'
import { phase23 } from './phases/23-uluru.ts'
import { phase24 } from './phases/24-fremantle.ts'

// Everything the Italian course teaches, in a file of its own: the app loads only the one in use (content/course.ts).

const phases = [
  phase01, phase02, phase03, phase04, phase05, phase06, phase07, phase08, phase09, phase10, phase11, phase12,
  phase13, phase14, phase15, phase16, phase17, phase18, phase19, phase20, phase21, phase22, phase23, phase24,
]

export const course: CourseContent = { phases, cities: italianCities, packs: [], wildcards: [], extraExamples: {} }
