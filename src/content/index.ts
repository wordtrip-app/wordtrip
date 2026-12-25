import { allCities } from './en/journey.ts'
import { phase01 } from './en/phases/01-santo-andre.ts'
import { phase02 } from './en/phases/02-sao-paulo.ts'
import { phase03 } from './en/phases/03-rio.ts'
import { phase04 } from './en/phases/04-ouro-preto.ts'
import { phase05 } from './en/phases/05-salvador.ts'
import { phase06 } from './en/phases/06-lencois.ts'
import { phase07 } from './en/phases/07-noronha.ts'
import { phase08 } from './en/phases/08-manaus.ts'
import { phase09 } from './en/phases/09-pantanal.ts'
import { phase10 } from './en/phases/10-bonito.ts'
import { phase11 } from './en/phases/11-balneario.ts'
import { phase12 } from './en/phases/12-foz.ts'
import { phase13 } from './en/phases/13-buenos-aires.ts'
import { phase14 } from './en/phases/14-bariloche.ts'
import { phase15 } from './en/phases/15-patagonia.ts'
import { phase16 } from './en/phases/16-santiago.ts'
import { phase17 } from './en/phases/17-atacama.ts'
import { phase18 } from './en/phases/18-uyuni.ts'
import { phase19 } from './en/phases/19-machu-picchu.ts'
import { phase20 } from './en/phases/20-lima.ts'
import { phase21 } from './en/phases/21-galapagos.ts'
import { phase22 } from './en/phases/22-medellin.ts'
import { phase23 } from './en/phases/23-cartagena.ts'
import { phase24 } from './en/phases/24-panama.ts'
import { phase25 } from './en/phases/25-costa-rica.ts'
import { phase26 } from './en/phases/26-tikal.ts'
import { phase27 } from './en/phases/27-cancun.ts'
import { phase28 } from './en/phases/28-tulum.ts'
import { phase29 } from './en/phases/29-cidade-do-mexico.ts'
import { phase30 } from './en/phases/30-acapulco.ts'
import { phase31 } from './en/phases/31-houston.ts'
import { phase32 } from './en/phases/32-san-antonio.ts'
import { phase33 } from './en/phases/33-nova-orleans.ts'
import { phase34 } from './en/phases/34-miami.ts'
import { phase35 } from './en/phases/35-key-west.ts'
import { phase36 } from './en/phases/36-orlando.ts'
import { phase37 } from './en/phases/37-nashville.ts'
import { phase38 } from './en/phases/38-memphis.ts'
import { phase39 } from './en/phases/39-santa-fe.ts'
import { phase40 } from './en/phases/40-grand-canyon.ts'
import { phase41 } from './en/phases/41-monument-valley.ts'
import { phase42 } from './en/phases/42-las-vegas.ts'
import { phase43 } from './en/phases/43-san-diego.ts'
import { phase44 } from './en/phases/44-los-angeles.ts'
import { phase45 } from './en/phases/45-big-sur.ts'
import { phase46 } from './en/phases/46-san-francisco.ts'
import { phase47 } from './en/phases/47-yosemite.ts'
import { phase48 } from './en/phases/48-portland.ts'
import { phase49 } from './en/phases/49-seattle.ts'
import { phase50 } from './en/phases/50-vancouver.ts'
import { phase51 } from './en/phases/51-anchorage.ts'
import { phase52 } from './en/phases/52-denali.ts'
import { phase53 } from './en/phases/53-juneau.ts'
import { phase54 } from './en/phases/54-yukon.ts'
import { phase55 } from './en/phases/55-banff.ts'
import { phase56 } from './en/phases/56-lake-louise.ts'
import { phase57 } from './en/phases/57-calgary.ts'
import { phase58 } from './en/phases/58-yellowstone.ts'
import { phase59 } from './en/phases/59-mount-rushmore.ts'
import { phase60 } from './en/phases/60-denver.ts'
import { phase61 } from './en/phases/61-chicago.ts'
import { phase62 } from './en/phases/62-detroit.ts'
import { phase63 } from './en/phases/63-toronto.ts'
import { phase64 } from './en/phases/64-niagara-falls.ts'
import { phase65 } from './en/phases/65-ottawa.ts'
import { phase66 } from './en/phases/66-montreal.ts'
import { phase67 } from './en/phases/67-quebec.ts'
import { phase68 } from './en/phases/68-boston.ts'
import { phase69 } from './en/phases/69-salem.ts'
import { phase70 } from './en/phases/70-cape-cod.ts'
import { phase71 } from './en/phases/71-philadelphia.ts'
import { phase72 } from './en/phases/72-washington.ts'
import { phase73 } from './en/phases/73-the-hamptons.ts'
import { phase74 } from './en/phases/74-brooklyn.ts'
import { phase75 } from './en/phases/75-statue-of-liberty.ts'
import { phase76 } from './en/phases/76-central-park.ts'
import { phase77 } from './en/phases/77-broadway.ts'
import { phase78 } from './en/phases/78-wall-street.ts'
import { phase79 } from './en/phases/79-times-square.ts'
import { phase80 } from './en/phases/80-empire-state-building.ts'
import { packs as englishPacks } from './en/packs/index.ts'
import { packs as spanishPacks } from './es/packs/index.ts'
import { wildcards as englishWildcards } from './en/wildcards/index.ts'
import { wildcards as spanishWildcards } from './es/wildcards/index.ts'
import { EXTRA_EXAMPLES } from './en/examples/index.ts'
import { spanishCities } from './es/journey.ts'
import { phase01 as spanish01 } from './es/phases/01-sua-cidade.ts'
import { phase02 as spanish02 } from './es/phases/02-jericoacoara.ts'
import { phase03 as spanish03 } from './es/phases/03-olinda.ts'
import { phase04 as spanish04 } from './es/phases/04-brasilia.ts'
import { phase05 as spanish05 } from './es/phases/05-paraty.ts'
import { phase06 as spanish06 } from './es/phases/06-gramado.ts'
import { phase07 as spanish07 } from './es/phases/07-assuncao.ts'
import { phase08 as spanish08 } from './es/phases/08-encarnacion.ts'
import { phase09 as spanish09 } from './es/phases/09-salto.ts'
import { phase10 as spanish10 } from './es/phases/10-punta-del-este.ts'
import { phase11 as spanish11 } from './es/phases/11-montevideu.ts'
import { phase12 as spanish12 } from './es/phases/12-colonia.ts'
import { phase13 as spanish13 } from './es/phases/13-rosario.ts'
import { phase14 as spanish14 } from './es/phases/14-salta.ts'
import { phase15 as spanish15 } from './es/phases/15-mendoza.ts'
import { phase16 as spanish16 } from './es/phases/16-peninsula-valdes.ts'
import { phase17 as spanish17 } from './es/phases/17-ushuaia.ts'
import { phase18 as spanish18 } from './es/phases/18-torres-del-paine.ts'
import { phase19 as spanish19 } from './es/phases/19-valparaiso.ts'
import { phase20 as spanish20 } from './es/phases/20-ilha-de-pascoa.ts'
import { phase21 as spanish21 } from './es/phases/21-la-paz.ts'
import { phase22 as spanish22 } from './es/phases/22-lago-titicaca.ts'
import { phase23 as spanish23 } from './es/phases/23-arequipa.ts'
import { phase24 as spanish24 } from './es/phases/24-nazca.ts'
import { phase25 as spanish25 } from './es/phases/25-quito.ts'
import { phase26 as spanish26 } from './es/phases/26-salento.ts'
import { phase27 as spanish27 } from './es/phases/27-bogota.ts'
import { phase28 as spanish28 } from './es/phases/28-barranquilla.ts'
import { phase29 as spanish29 } from './es/phases/29-salto-angel.ts'
import { phase30 as spanish30 } from './es/phases/30-los-roques.ts'
import { phase31 as spanish31 } from './es/phases/31-san-juan.ts'
import { phase32 as spanish32 } from './es/phases/32-punta-cana.ts'
import { phase33 as spanish33 } from './es/phases/33-santo-domingo.ts'
import { phase34 as spanish34 } from './es/phases/34-trinidad.ts'
import { phase35 as spanish35 } from './es/phases/35-havana.ts'
import { phase36 as spanish36 } from './es/phases/36-bocas-del-toro.ts'
import { phase37 as spanish37 } from './es/phases/37-ometepe.ts'
import { phase38 as spanish38 } from './es/phases/38-roatan.ts'
import { phase39 as spanish39 } from './es/phases/39-copan.ts'
import { phase40 as spanish40 } from './es/phases/40-el-tunco.ts'
import { phase41 as spanish41 } from './es/phases/41-antigua.ts'
import { phase42 as spanish42 } from './es/phases/42-lago-atitlan.ts'
import { phase43 as spanish43 } from './es/phases/43-chichen-itza.ts'
import { phase44 as spanish44 } from './es/phases/44-san-cristobal-de-las-casas.ts'
import { phase45 as spanish45 } from './es/phases/45-oaxaca.ts'
import { phase46 as spanish46 } from './es/phases/46-guadalajara.ts'
import { phase47 as spanish47 } from './es/phases/47-guanajuato.ts'
import { phase48 as spanish48 } from './es/phases/48-teotihuacan.ts'
import { phase49 as spanish49 } from './es/phases/49-puebla.ts'
import { phase50 as spanish50 } from './es/phases/50-veracruz.ts'
import { phase51 as spanish51 } from './es/phases/51-tenerife.ts'
import { phase52 as spanish52 } from './es/phases/52-lanzarote.ts'
import { phase53 as spanish53 } from './es/phases/53-cadiz.ts'
import { phase54 as spanish54 } from './es/phases/54-jerez.ts'
import { phase55 as spanish55 } from './es/phases/55-ronda.ts'
import { phase56 as spanish56 } from './es/phases/56-sevilha.ts'
import { phase57 as spanish57 } from './es/phases/57-cordoba.ts'
import { phase58 as spanish58 } from './es/phases/58-malaga.ts'
import { phase59 as spanish59 } from './es/phases/59-granada.ts'
import { phase60 as spanish60 } from './es/phases/60-valencia.ts'
import { phase61 as spanish61 } from './es/phases/61-ibiza.ts'
import { phase62 as spanish62 } from './es/phases/62-maiorca.ts'
import { phase63 as spanish63 } from './es/phases/63-barcelona.ts'
import { phase64 as spanish64 } from './es/phases/64-montserrat.ts'
import { phase65 as spanish65 } from './es/phases/65-cadaques.ts'
import { phase66 as spanish66 } from './es/phases/66-andorra-a-velha.ts'
import { phase67 as spanish67 } from './es/phases/67-zaragoza.ts'
import { phase68 as spanish68 } from './es/phases/68-la-rioja.ts'
import { phase69 as spanish69 } from './es/phases/69-pamplona.ts'
import { phase70 as spanish70 } from './es/phases/70-san-sebastian.ts'
import { phase71 as spanish71 } from './es/phases/71-bilbao.ts'
import { phase72 as spanish72 } from './es/phases/72-altamira.ts'
import { phase73 as spanish73 } from './es/phases/73-picos-de-europa.ts'
import { phase74 as spanish74 } from './es/phases/74-santiago.ts'
import { phase75 as spanish75 } from './es/phases/75-leon.ts'
import { phase76 as spanish76 } from './es/phases/76-salamanca.ts'
import { phase77 as spanish77 } from './es/phases/77-avila.ts'
import { phase78 as spanish78 } from './es/phases/78-segovia.ts'
import { phase79 as spanish79 } from './es/phases/79-madrid.ts'
import { phase80 as spanish80 } from './es/phases/80-toledo.ts'
import { withNumberAccepted } from '../study/number.ts'
import { isSpanish } from '../language.ts'
import type { City, Pack, Phase, Sense, WildcardChallenge } from './types.ts'

// Only the course being studied is served: its route, packs and trails (src/language.ts).
const englishPhases: Phase[] = [phase01, phase02, phase03, phase04, phase05, phase06, phase07, phase08, phase09, phase10, phase11, phase12, phase13, phase14, phase15, phase16, phase17, phase18, phase19, phase20, phase21, phase22, phase23, phase24, phase25, phase26, phase27, phase28, phase29, phase30, phase31, phase32, phase33, phase34, phase35, phase36, phase37, phase38, phase39, phase40, phase41, phase42, phase43, phase44, phase45, phase46, phase47, phase48, phase49, phase50, phase51, phase52, phase53, phase54, phase55, phase56, phase57, phase58, phase59, phase60, phase61, phase62, phase63, phase64, phase65, phase66, phase67, phase68, phase69, phase70, phase71, phase72, phase73, phase74, phase75, phase76, phase77, phase78, phase79, phase80]
const spanishPhases: Phase[] = [
  spanish01, spanish02, spanish03, spanish04, spanish05, spanish06, spanish07, spanish08, spanish09, spanish10,
  spanish11, spanish12, spanish13, spanish14, spanish15, spanish16, spanish17, spanish18, spanish19, spanish20,
  spanish21, spanish22, spanish23, spanish24, spanish25, spanish26, spanish27, spanish28, spanish29, spanish30,
  spanish31, spanish32, spanish33, spanish34, spanish35, spanish36, spanish37, spanish38, spanish39, spanish40,
  spanish41, spanish42, spanish43, spanish44, spanish45, spanish46, spanish47, spanish48, spanish49, spanish50,
  spanish51, spanish52, spanish53, spanish54, spanish55, spanish56, spanish57, spanish58, spanish59, spanish60,
  spanish61, spanish62, spanish63, spanish64, spanish65, spanish66, spanish67, spanish68, spanish69, spanish70,
  spanish71, spanish72, spanish73, spanish74, spanish75, spanish76, spanish77, spanish78, spanish79, spanish80,
]

export const phases = isSpanish ? spanishPhases : englishPhases
export const cities = isSpanish ? spanishCities : allCities
export const packs = isSpanish ? spanishPacks : englishPacks
export const wildcards = isSpanish ? spanishWildcards : englishWildcards

/** Packs out for everyone (not `devOnly`): what the 💎/💯 totals and the content counts read. */
export const releasedPacks = packs.filter((p) => !p.devOnly)

/** The cities of one leg (same level), in order: the last one is the border. */
export const legOf = (city: City, route: City[] = cities) => route.filter((c) => c.cefr === city.cefr)

/** Every card of a city: its words, then its everyday phrases, then its mini-dialogues. */
export function phaseCards(phase: Phase): Sense[] {
  return [...phase.senses, ...(phase.phrases ?? []), ...(phase.dialogues ?? [])]
}

// Each card's extra sentences (it shows a different one each time it comes back).
for (const phase of phases) {
  for (const s of phase.senses) {
    const extra = EXTRA_EXAMPLES[s.id]
    if (extra) s.examples = [...s.examples, ...extra]
  }
}

const senseById = new Map<string, Sense>()
const phaseBySense = new Map<string, Phase>()
for (const phase of phases) {
  for (const s of phaseCards(phase)) {
    senseById.set(s.id, s)
    phaseBySense.set(s.id, phase)
  }
}
// Shop packs: their words are studied and reviewed like any other, but they are not on the route.
const packBySense = new Map<string, Pack>()
for (const pack of packs) {
  for (const s of pack.senses) {
    senseById.set(s.id, s)
    packBySense.set(s.id, pack)
  }
}

// 🃏 Palavras-coringa (Autoescola): studied and reviewed like pack words, off the route.
// The verb's senses that live on the route or in a pack join the challenge (same card) and get
// the trail's three sentences on top of their own.
const wildcardBySense = new Map<string, WildcardChallenge>()
for (const challenge of wildcards) {
  const shared = challenge.fromRoute.map(({ id, examples }) => {
    const s = senseById.get(id)
    if (!s) throw new Error(`Palavras-coringa: ${id} is not on the route or in a pack`)
    s.examples = [...s.examples, ...examples]
    return s
  })
  challenge.senses = [...shared, ...challenge.senses]
  for (const s of challenge.senses) {
    senseById.set(s.id, s)
    wildcardBySense.set(s.id, challenge)
  }
}

/** The Palavras-coringa challenge a sense belongs to, if any. */
export function getWildcardOfSense(id: string): WildcardChallenge | undefined {
  return wildcardBySense.get(id)
}

export function getPackOfSense(id: string): Pack | undefined {
  return packBySense.get(id)
}

export function getSense(id: string): Sense | undefined {
  return senseById.get(id)
}

export function getPhaseOfSense(id: string): Phase | undefined {
  return phaseBySense.get(id)
}

export function allSenses(): Sense[] {
  return [...senseById.values()]
}

// A plural answer that the sentence doesn't force ("with my ____") also accepts the singular.
for (const s of senseById.values()) {
  if (s.pos === 'noun' && !isSpanish) s.examples = s.examples.map((e) => withNumberAccepted(s.lemma, e, s.topics.includes('food')))
}

const sensesByLemma = new Map<string, Sense[]>()
for (const s of senseById.values()) {
  const key = s.lemma.toLowerCase()
  sensesByLemma.set(key, [...(sensesByLemma.get(key) ?? []), s])
}

/** Senses of the app's own content for a lemma (e.g. "charge" → its route senses). */
export function getSensesByLemma(lemma: string): Sense[] {
  return sensesByLemma.get(lemma.toLowerCase()) ?? []
}

/** Only the route's senses for a lemma (shop-pack words are left out until bought). */
export function getRouteSensesByLemma(lemma: string): Sense[] {
  return getSensesByLemma(lemma).filter((s) => phaseBySense.has(s.id))
}
