import type { CourseContent } from '../course.ts'
import { frenchCities } from './journey.ts'
import { phase01 } from './phases/01-sua-cidade.ts'
import { phase02 } from './phases/02-florianopolis.ts'
import { phase03 } from './phases/03-curitiba.ts'
import { phase04 } from './phases/04-petropolis.ts'
import { phase05 } from './phases/05-capitolio.ts'
import { phase06 } from './phases/06-goiania.ts'
import { phase07 } from './phases/07-jalapao.ts'
import { phase08 } from './phases/08-chapada-diamantina.ts'
import { phase09 } from './phases/09-maragogi.ts'
import { phase10 } from './phases/10-natal.ts'
import { phase11 } from './phases/11-belem.ts'
import { phase12 } from './phases/12-macapa.ts'
import { phase13 } from './phases/13-caiena.ts'
import { phase14 } from './phases/14-kourou.ts'
import { phase15 } from './phases/15-saint-laurent-du-maroni.ts'
import { phase16 } from './phases/16-fort-de-france.ts'
import { phase17 } from './phases/17-monte-pelee.ts'
import { phase18 } from './phases/18-les-saintes.ts'
import { phase19 } from './phases/19-la-soufriere.ts'
import { phase20 } from './phases/20-deshaies.ts'
import { phase21 } from './phases/21-gustavia.ts'
import { phase22 } from './phases/22-marigot.ts'
import { phase23 } from './phases/23-jacmel.ts'
import { phase24 } from './phases/24-cap-haitien.ts'

// Everything the French course teaches, in a file of its own: the app loads only the one in use (content/course.ts).

const phases = [phase01, phase02, phase03, phase04, phase05, phase06, phase07, phase08, phase09, phase10, phase11, phase12, phase13, phase14, phase15, phase16, phase17, phase18, phase19, phase20, phase21, phase22, phase23, phase24]

// The shop packs and the Palavras-coringa come later.
export const course: CourseContent = { phases, cities: frenchCities, packs: [], wildcards: [], extraExamples: {} }
