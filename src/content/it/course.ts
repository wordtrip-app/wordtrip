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
import { phase25 } from './phases/25-massaua.ts'
import { phase26 } from './phases/26-asmara.ts'
import { phase27 } from './phases/27-abu-simbel.ts'
import { phase28 } from './phases/28-luxor.ts'
import { phase29 } from './phases/29-gize.ts'
import { phase30 } from './phases/30-alessandria.ts'
import { phase31 } from './phases/31-valletta.ts'
import { phase32 } from './phases/32-mdina.ts'
import { phase33 } from './phases/33-gozo.ts'
import { phase34 } from './phases/34-santorini.ts'
import { phase35 } from './phases/35-rodi.ts'
import { phase36 } from './phases/36-chania.ts'
import { phase37 } from './phases/37-corfu.ts'
import { phase38 } from './phases/38-berat.ts'
import { phase39 } from './phases/39-tirana.ts'
import { phase40 } from './phases/40-kotor.ts'
import { phase41 } from './phases/41-dubrovnik.ts'
import { phase42 } from './phases/42-split.ts'
import { phase43 } from './phases/43-zadar.ts'
import { phase44 } from './phases/44-rovigno.ts'
import { phase45 } from './phases/45-pirano.ts'
import { phase46 } from './phases/46-bled.ts'
import { phase47 } from './phases/47-poschiavo.ts'
import { phase48 } from './phases/48-bellinzona.ts'
import { phase49 } from './phases/49-locarno.ts'
import { phase50 } from './phases/50-lugano.ts'

// Everything the Italian course teaches, in a file of its own: the app loads only the one in use (content/course.ts).

const phases = [
  phase01, phase02, phase03, phase04, phase05, phase06, phase07, phase08, phase09, phase10, phase11, phase12,
  phase13, phase14, phase15, phase16, phase17, phase18, phase19, phase20, phase21, phase22, phase23, phase24,
  phase25, phase26, phase27, phase28, phase29, phase30, phase31, phase32, phase33, phase34, phase35, phase36,
  phase37, phase38, phase39, phase40, phase41, phase42, phase43, phase44, phase45, phase46, phase47, phase48,
  phase49, phase50,
]

export const course: CourseContent = { phases, cities: italianCities, packs: [], wildcards: [], extraExamples: {} }
