import type { BossAttempt, EnglishLevel } from '../db/db.ts'
import { byLanguage, GUESS_GAME, isCityId, isEnglish, isItalian, routeId } from '../language.ts'
import { hasLicense } from '../school/quiz.ts'
import { NEEDS_LICENSE } from '../school/levels.ts'
import { DEFAULT_HOME, routeCities } from './route.ts'

// The motorhome's panel grows with the trip, like a shop window: a feature first shows up locked
// (so the traveler sees what is coming) and opens at a milestone (the driving licence or a boss).
// Everything about what opens when lives in FEATURES, so the order is easy to change.

/** 'start' = from day one; 'license' = after the CNH exam; otherwise the phase whose boss opens it. */
export type Milestone = 'start' | 'license' | string

export type FeatureId = 'numbers' | 'directions' | 'ipa' | 'grammar' | 'dictation' | 'workshop' | 'shop' | 'caravan' | 'sync' | 'export' | 'hotel' | 'radio' | 'reviews' | 'wildcards' | 'whoami' | 'glovebox'

export interface Feature {
  id: FeatureId
  icon: string
  name: string
  /** One line for the Garagem page and the "new part" card. */
  about: string
  /** Where the feature lives in the app. */
  to: string
  /** When it shows up, still locked. */
  visible: Milestone
  /** When it opens. */
  opens: Milestone
}

const PARTS: Feature[] = [
  { id: 'numbers', icon: '🔢', name: 'Números, horas e cores', about: 'Uma trilha de 6 desafios com baralhos de 30 cards e mini chefões, para treinar antes mesmo da CNH, e treino livre com cores.', to: '/numeros', visible: 'start', opens: 'start' },
  { id: 'directions', icon: '🧭', name: 'Direções', about: 'Pedir informação e entender o caminho, na rua e em lugares fechados: palavras, Siga o caminho no mapinha e mini chefões.', to: '/direcoes', visible: 'start', opens: 'start' },
  { id: 'wildcards', icon: '🃏', name: 'Palavras-coringa', about: 'Os outros sentidos de get, take e outros verbos que servem para tudo, com os phrasal verbs mais comuns. Grátis, com cards na revisão e mini chefões.', to: '/coringas', visible: 'start', opens: 'start' },
  { id: 'ipa', icon: '🏕️', name: 'Trilha de IPA', about: 'Os sons do inglês comparados com o português. O desafio 1 é livre; as seguintes acompanham a viagem.', to: '/ipa', visible: 'start', opens: 'start' },
  { id: 'caravan', icon: '🚌', name: 'Caravana', about: 'Desafio da semana, duelo por link e convite para os amigos no WhatsApp.', to: '/caravana', visible: 'license', opens: 'en:a1:01' },
  { id: 'dictation', icon: '🎧', name: 'Ditado', about: 'O app lê uma frase e você escreve. Uma trilha de 8 desafios com mini chefões, com as palavras que você já estudou, e treino livre por assunto.', to: '/ditado', visible: 'start', opens: 'start' },
  { id: 'grammar', icon: '📝', name: 'Gramática', about: 'Uma trilha em quatro grupos (tempos verbais, regrinhas, conectivos e armadilhas), com mini chefões e treino livre dos assuntos vencidos.', to: '/gramatica', visible: 'start', opens: 'start' },
  { id: 'sync', icon: '☁️', name: 'Sincronizar pelo Google Drive', about: 'Estude no celular e no computador com o mesmo progresso.', to: '/ajustes', visible: 'license', opens: 'en:a1:03' },
  { id: 'workshop', icon: '🔧', name: 'Oficina', about: 'Conserta as palavras que você mais erra, com âncoras, ditado e frases suas. Depois, o Zé Ferrugem desafia.', to: '/oficina', visible: 'en:a1:01', opens: 'en:a1:02' },
  { id: 'shop', icon: '🏪', name: 'Parada no posto', about: 'A lojinha: gaste o combustível em pacotes de palavras, ditados temáticos e estepes.', to: '/loja', visible: 'start', opens: 'start' },
  { id: 'hotel', icon: '🏨', name: 'Hotel', about: 'Dias de descanso ganhos com a constância: reserve e a sequência continua sem estudar.', to: '/hotel', visible: 'license', opens: 'en:a1:06' },
  { id: 'radio', icon: '📻', name: 'Rádio', about: 'Aprenda com as músicas de que você gosta: cole a letra, escolha versos e palavras e treine o baralho da música.', to: '/radio', visible: 'license', opens: 'customs:A2' },
  { id: 'reviews', icon: '🔁', name: 'Revisões', about: 'Treino sob medida com os cards da rota que você já viu: filtre por nível, cor do semáforo e tema, e escolha quantos.', to: '/revisoes', visible: 'license', opens: 'en:a1:08' },
  { id: 'whoami', icon: '🕵️', name: GUESS_GAME, about: 'Adivinhe a comida, o objeto ou a profissão com o mínimo de pistas em inglês. Seis baralhos de 30 cartas: o primeiro é presente da Aduana do B1 e os outros abrem no caminho do B2.', to: '/who-am-i', visible: 'license', opens: 'customs:B1' },
  { id: 'glovebox', icon: '🧤', name: 'Porta-luvas', about: 'Os seus baralhos, montados no Diário com as palavras que você encontrou por aí, com semáforo, mini chefão e medalha.', to: '/porta-luvas', visible: 'start', opens: 'start' },
  { id: 'export', icon: '📤', name: 'Exportar para Excel e SQL', about: 'Os seus dados de estudo em planilha ou banco de dados, para analisar do seu jeito.', to: '/ajustes', visible: 'en:a1:01', opens: 'en:a1:07' },
]

/** What changes in the Spanish course. */
const SPANISH_ABOUT: Partial<Record<FeatureId, string>> = {
  wildcards: 'Os outros sentidos de hacer, tener, echar e outros verbos que servem para tudo, com as expressões mais comuns. Grátis, com cards na revisão e mini chefões.',
  whoami: 'Adivinhe a comida, o objeto ou a profissão com o mínimo de pistas em espanhol. Seis baralhos de 30 cartas: o primeiro é presente da Aduana do B1 e os outros abrem no caminho do B2.',
  ipa: 'Os sons do espanhol comparados com o português. O desafio 1 é livre; os seguintes acompanham a viagem.',
}

/** What changes in the French course. */
const FRENCH_ABOUT: Partial<Record<FeatureId, string>> = {
  wildcards: 'Os outros sentidos de faire, prendre, mettre e outros verbos que servem para tudo, com as expressões mais comuns. Grátis, com cards na revisão e mini chefões.',
  whoami: 'Adivinhe a comida, o objeto ou a profissão com o mínimo de pistas em francês. Seis baralhos de 30 cartas: o primeiro é presente da Aduana do B1 e os outros abrem no caminho do B2.',
  ipa: 'Os sons do francês comparados com o português. O desafio 1 é livre; os seguintes acompanham a viagem.',
}

/** What changes in the Italian course. */
const ITALIAN_ABOUT: Partial<Record<FeatureId, string>> = {
  shop: 'A lojinha: gaste o combustível em pacotes de palavras e estepes.',
  wildcards: 'Os outros sentidos de fare, prendere, mettere e outros verbos que servem para tudo, com as expressões mais comuns. Grátis, com cards na revisão e mini chefões.',
  whoami: 'Adivinhe a comida, o objeto ou a profissão com o mínimo de pistas em italiano. Seis baralhos de 30 cartas: o primeiro é presente da Aduana do B1 e os outros abrem no caminho do B2.',
  ipa: 'Os sons do italiano comparados com o português. O desafio 1 é livre; os seguintes acompanham a viagem.',
}
const COURSE_ABOUT = byLanguage<Partial<Record<FeatureId, string>>>({ en: {}, es: SPANISH_ABOUT, fr: FRENCH_ABOUT, it: ITALIAN_ABOUT })

/** The parts, with their milestones on the route of the language being studied. */
export const FEATURES: Feature[] = PARTS.map((f) => ({ ...f, about: COURSE_ABOUT[f.id] ?? f.about, visible: routeId(f.visible), opens: routeId(f.opens) }))

/** What the trip has reached: the driving licence and the beaten bosses. */
export interface TripState {
  license: boolean
  beaten: Set<string>
  /** Features that stay open whatever the milestone (the Rádio once the traveler has a song, a 🎫 VIP voucher). */
  kept?: Set<FeatureId>
}

export function tripState(bosses: BossAttempt[], level?: EnglishLevel): TripState {
  const beaten = new Set(bosses.filter((b) => b.passed).map((b) => b.phaseId))
  // Only travelers who start from zero take the CNH exam; the others start with it. In the
  // other courses the CNH is optional : everyone starts with the map open.
  const license = !isEnglish || !level || !NEEDS_LICENSE.includes(level) || hasLicense(bosses) || [...beaten].some((id) => isCityId(id))
  return { license, beaten }
}

/** The trip with these features kept open whatever their milestone. */
export function keepOpen(trip: TripState, ids: Iterable<FeatureId>): TripState {
  const kept = new Set([...(trip.kept ?? []), ...ids])
  return kept.size ? { ...trip, kept } : trip
}

export function reached(m: Milestone, trip: TripState): boolean {
  if (m === 'start') return true
  if (m === 'license') return trip.license
  return trip.beaten.has(m)
}

export type FeatureStatus = 'hidden' | 'locked' | 'open'

export function featureStatus(f: Feature | FeatureId, trip: TripState, dev = false): FeatureStatus {
  const feature = typeof f === 'string' ? FEATURES.find((x) => x.id === f)! : f
  if (dev || trip.kept?.has(feature.id) || reached(feature.opens, trip)) return 'open'
  return reached(feature.visible, trip) ? 'locked' : 'hidden'
}

/** "tirar a CNH" or "vencer o chefão de São Paulo", for "Abre ao …". */
export function milestoneText(m: Milestone, homeCity?: string): string {
  if (m === 'start') return 'começar a viagem'
  if (m === 'license') return 'tirar a CNH'
  if (m.startsWith('customs:')) return `passar na Aduana do ${m.slice('customs:'.length)}`
  const city = routeCities(homeCity).find((c) => c.phaseId === m)
  if (city?.name === DEFAULT_HOME) return 'vencer o chefão da sua cidade'
  return `vencer o chefão de ${city?.name ?? m}`
}

/** The parts the Italian course has so far (App.tsx, WITH_SCHOOL and WITH_SHOP). */
const IN_ITALIAN: FeatureId[] = ['numbers', 'directions', 'wildcards', 'ipa', 'dictation', 'grammar', 'shop', 'reviews', 'hotel', 'sync', 'export']

/** Features that a boss opens: shown as "new part" cards when it is beaten. */
export const featuresOpenedBy = (phaseId: string) => FEATURES.filter((f) => f.opens === phaseId && (!isItalian || IN_ITALIAN.includes(f.id)))

/** Where a milestone falls along the route, to sort what opens. */
export function milestoneOrder(m: Milestone): number {
  if (m === 'start') return -2
  if (m === 'license') return -1
  // An Aduana comes right after the last city of its leg.
  if (m.startsWith('customs:')) return routeCities().map((c) => c.cefr as string).lastIndexOf(m.slice('customs:'.length)) + 0.5
  return routeCities().findIndex((c) => c.phaseId === m)
}

/** The panel parts in the order the trip installs them (the Garagem list). */
export const featuresInOrder = () => [...FEATURES].sort((a, b) => milestoneOrder(a.opens) - milestoneOrder(b.opens))

/** The next part still closed, in route order, for "Próxima: …" (one opened by a 🎫 voucher is skipped). */
export function nextFeature(trip: TripState): Feature | undefined {
  return featuresInOrder().find((f) => featureStatus(f, trip) !== 'open')
}

/**
 * IPA trail stages follow the main trip: stage 1 is free, stage 2 needs the CNH and each stage
 * after that needs one more boss (stage 3 after the first city, stage 4 after the second…).
 */
export function ipaStageMilestone(stageIndex: number): Milestone {
  if (stageIndex === 0) return 'start'
  if (stageIndex === 1) return 'license'
  return routeCities()[stageIndex - 2]?.phaseId ?? 'start'
}

/**
 * When each grammar topic is recommended inside 📝 Gramática (every topic is open; before this
 * point the topic shows "Recomendado ao…"). Topics not listed have no recommendation.
 */
const ENGLISH_TOPIC_OPENS: Record<string, Milestone> = {
  // Tempos verbais
  'present-simple': 'start', 'present-negative': 'start', 'present-continuous': 'en:a1:05', 'past-simple': 'en:a1:08',
  'future-will': 'en:a1:12', 'going-to': 'en:a2:06', 'present-perfect': 'en:a2:12',
  // Regrinhas
  'a-an': 'start', 'plural': 'start', 'prep-time': 'en:a1:03', 'prep-place': 'en:a1:03', 'possessive': 'en:a1:04',
  'much-many': 'en:a1:12', 'comparative': 'en:a1:12', 'the-places': 'en:a2:01', 'possessive-2': 'en:a2:03', 'superlative': 'en:a2:05', 'for-since': 'en:a2:07', 'make-do': 'en:a2:12', 'say-tell': 'en:a2:12',
  // Conectivos
  'link-basic': 'start', 'link-sequence': 'en:a1:12', 'link-contrast': 'en:a2:07', 'link-talk': 'en:a2:12', 'link-formal': 'en:b1:12',
  // Armadilhas: useful from day one
  'pronunciation': 'start', 'false-friends': 'start', 'polite': 'start',
}

/** The Spanish topics, near the first cities whose sentences use them. */
const SPANISH_TOPIC_OPENS: Record<string, Milestone> = {
  // Tempos verbais
  'presente': 'start', 'presente-irregular': 'start', 'gerundio': 'es:a1:04', 'ir-a': 'es:a1:06', 'preterito': 'es:a1:08', 'imperfecto': 'es:a2:01',
  'futuro': 'es:a2:05', 'perfecto': 'es:a2:08', 'imperativo': 'es:b1:01', 'subjuntivo': 'es:b1:04', 'condicional': 'es:b1:12',
  // Regrinhas
  'gender': 'start', 'articles': 'start', 'plural': 'start', 'ser-estar': 'es:a1:02', 'hay-estar': 'es:a1:03', 'muy-mucho': 'es:a1:04', 'possessive': 'es:a1:05', 'gustar': 'es:a1:06',
  'apocope': 'es:a1:09', 'prepositions': 'es:a1:12', 'por-para': 'es:a2:02', 'comparative': 'es:a2:04', 'tu-usted': 'es:a2:06', 'indefinite': 'es:a2:08', 'pronouns': 'es:a2:11',
  // Conectivos
  'link-basic': 'start', 'link-sequence': 'es:a1:12', 'link-contrast': 'es:a2:07', 'link-talk': 'es:a2:12', 'link-formal': 'es:b1:12',
  // Armadilhas: useful from day one
  'pronunciation': 'start', 'false-friends': 'start', 'polite': 'start', 'country-words': 'start',
}

/** The French topics, near the first cities whose sentences use them. */
const FRENCH_TOPIC_OPENS: Record<string, Milestone> = {
  // Tempos verbais
  'present': 'start', 'present-irregular': 'start', 'negation': 'fr:a1:02', 'futur-proche': 'fr:a1:04', 'passe-compose': 'fr:a1:07', 'passe-compose-etre': 'fr:a1:10',
  'imparfait': 'fr:a2:02', 'futur': 'fr:a2:06', 'imperatif': 'fr:a2:09', 'subjonctif': 'fr:b1:04', 'conditionnel': 'fr:b1:08',
  // Regrinhas
  'gender': 'start', 'articles': 'start', 'partitive': 'start', 'plural': 'fr:a1:02', 'cest-ilest': 'fr:a1:03', 'possessive': 'fr:a1:04', 'question': 'fr:a1:05', 'avoir-faim': 'fr:a1:06',
  'prepositions': 'fr:a1:08', 'adjectives': 'fr:a1:10', 'reflexive': 'fr:a1:12', 'comparative': 'fr:a2:03', 'tu-vous': 'fr:a2:04', 'time': 'fr:a2:07', 'pronouns': 'fr:a2:10', 'y-en': 'fr:b1:02', 'relative': 'fr:b1:06',
  // Conectivos
  'link-basic': 'start', 'link-sequence': 'fr:a1:12', 'link-contrast': 'fr:a2:07', 'link-talk': 'fr:a2:12', 'link-formal': 'fr:b1:12',
  // Armadilhas: useful from day one
  'pronunciation': 'start', 'false-friends': 'start', 'polite': 'start', 'country-words': 'start',
}

/** The Italian topics, near the first cities whose sentences use them. */
const ITALIAN_TOPIC_OPENS: Record<string, Milestone> = {
  // Tempos verbais
  'presente': 'start', 'presente-irregolare': 'start', 'stare-gerundio': 'it:a1:04', 'passato-prossimo': 'it:a1:06', 'passato-prossimo-essere': 'it:a1:08', 'imperfetto': 'it:a2:01',
  'futuro': 'it:a2:05', 'imperativo': 'it:a2:08', 'condizionale': 'it:b1:01', 'congiuntivo': 'it:b1:04', 'congiuntivo-imperfetto': 'it:b1:12',
  // Regrinhas
  'gender': 'start', 'articles': 'start', 'plural': 'start', 'there-is': 'it:a1:02', 'avere-fame': 'it:a1:03', 'essere-stare': 'it:a1:04', 'joined': 'it:a1:05', 'places': 'it:a1:06', 'possessive': 'it:a1:07',
  'piacere': 'it:a1:08', 'adjectives': 'it:a1:10', 'reflexive': 'it:a1:12', 'tu-lei': 'it:a2:02', 'time': 'it:a2:04', 'comparative': 'it:a2:06', 'pronouns': 'it:a2:09', 'ci-ne': 'it:b1:02', 'relative': 'it:b1:06',
  // Conectivos
  'link-basic': 'start', 'link-sequence': 'it:a1:12', 'link-contrast': 'it:a2:07', 'link-talk': 'it:a2:12', 'link-formal': 'it:b1:12',
  // Armadilhas: useful from day one
  'pronunciation': 'start', 'false-friends': 'start', 'polite': 'start', 'regional-words': 'start',
}

export const GRAMMAR_TOPIC_OPENS = byLanguage<Record<string, Milestone>>({ en: ENGLISH_TOPIC_OPENS, es: SPANISH_TOPIC_OPENS, fr: FRENCH_TOPIC_OPENS, it: ITALIAN_TOPIC_OPENS })

export const grammarTopicOpens = (topic: string): Milestone => GRAMMAR_TOPIC_OPENS[topic] ?? routeId('en:a1:02')

/** The route cities whose boss the traveler still has to beat to reach a milestone ("Faltam 2 cidades"). */
export function citiesUntil(m: Milestone, trip: TripState, homeCity?: string): string[] {
  const route = routeCities(homeCity)
  let last = -1
  if (m.startsWith('customs:')) last = route.map((c) => c.cefr as string).lastIndexOf(m.slice('customs:'.length))
  else if (m !== 'start' && m !== 'license') last = route.findIndex((c) => c.phaseId === m)
  return route.slice(0, last + 1).filter((c) => !trip.beaten.has(c.phaseId)).map((c) => c.name)
}
