import type { Country } from './content/countries.ts'
import type { LanguageCode } from './content/types.ts'
import { isDevMode } from './dev.ts'
import { isNewLook } from './release.ts'

// The language being studied. Each language is a course of its own: its content, its route and its
// progress (another database, see db/db.ts), like two profiles that never mix. It is read once when
// the app opens; changing it reloads the app, so every module can treat it as a constant.
// Portuguese is always the base language. Spanish, French and Italian are being built: only developer mode opens them.

const KEY = 'wordtrip.language'

function savedLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(KEY)
    return isDevMode() && (saved === 'es' || saved === 'fr' || saved === 'it') ? saved : 'en'
  } catch {
    return 'en'
  }
}

export const LANGUAGE: LanguageCode = savedLanguage()
export const isEnglish = LANGUAGE === 'en'
export const isSpanish = LANGUAGE === 'es'
export const isFrench = LANGUAGE === 'fr'
export const isItalian = LANGUAGE === 'it'
/** Whether the course has a single accent: then no screen asks for one or shows the other (both slots hold the same). */
export const ONE_ACCENT = isItalian

/**
 * The two trips of the English course, both from "Sua cidade": 🗽 the Americas up to New York and
 * 🎡 the British world up to London. Unlike a language, they share the same database: the cards,
 * km, ⛽ and streak are one, and each trip keeps its own cities, customs and trophies
 * (game/trips.ts). Like the language, it is read once when the app opens; the second one comes with the release (release.ts).
 */
export type Trip = 'us' | 'uk'
const TRIP_KEY = 'wordtrip.trip'

function savedTrip(): Trip {
  try {
    return LANGUAGE === 'en' && isNewLook() && localStorage.getItem(TRIP_KEY) === 'uk' ? 'uk' : 'us'
  } catch {
    return 'us'
  }
}

export const TRIP: Trip = savedTrip()
export const isBritish = TRIP === 'uk'

/** Leaves the trip chosen for the next time the app opens; false when the browser didn't keep it. */
export function rememberTrip(to: Trip): boolean {
  try {
    localStorage.setItem(TRIP_KEY, to)
    return localStorage.getItem(TRIP_KEY) === to
  } catch {
    return false
  }
}

/** What each trip of the English course uses (the other courses have one trip, the first value). */
export const byTrip = <T>(us: T, uk: T): T => (isBritish ? uk : us)

/**
 * What each course uses, picked once: a new language has to say what it does here.
 */
export const byLanguage = <T>(options: Record<LanguageCode, T>): T => options[LANGUAGE]

/** Opens the app in another language (its first time shows the setup screen of that course). */
export function switchLanguage(to: LanguageCode): void {
  localStorage.setItem(KEY, to)
  window.location.hash = '#/'
  window.location.reload()
}

interface Course {
  /** "vocabulário de inglês". */
  name: string
  /** Name of the language in the language itself, for the text attribute and the short label. */
  short: string
  /** Where the trip ends. */
  destination: string
  destinationIcon: string
  /** The country where the trip ends, with its prepositions ("na Espanha", "rumo à Espanha"). */
  finalCountry: { flag: Country; name: string; inIt: string; toIt: string }
  /** The two accents. The learner's data keeps the slots `US` and `UK` in every language (db/db.ts). */
  accents: Record<'US' | 'UK', { flag: Country; label: string; about: string; adjective: string; tags: string[]; hello: string }>
  /** Read aloud in Ajustes to test the speed. */
  sample: string
}

const STANDARD_ITALIAN: Course['accents']['US'] = {
  flag: 'IT', label: 'Italiano padrão', about: 'O dos cursos, da TV e do cinema, entendido no país inteiro.', adjective: 'italiana', tags: ['it-IT'], hello: 'Ciao! Piacere di conoscerti.',
}

const COURSES: Record<LanguageCode, Course> = {
  en: {
    name: 'inglês', short: 'EN', destination: 'Nova York', destinationIcon: '🗽',
    finalCountry: { flag: 'US', name: 'Estados Unidos', inIt: 'nos EUA', toIt: 'aos EUA' },
    accents: {
      US: { flag: 'US', label: 'Americano (US)', about: 'O dos filmes, das séries e da maior parte da internet.', adjective: 'americana', tags: ['en-US'], hello: 'Hello! Nice to meet you.' },
      UK: { flag: 'UK', label: 'Britânico (UK)', about: 'O da Inglaterra, comum em escolas e provas internacionais.', adjective: 'britânica', tags: ['en-GB'], hello: 'Hello! Lovely to meet you.' },
    },
    sample: 'Where is the train station?',
  },
  es: {
    name: 'espanhol', short: 'ES', destination: 'Toledo', destinationIcon: '🗡️',
    finalCountry: { flag: 'ES', name: 'Espanha', inIt: 'na Espanha', toIt: 'à Espanha' },
    accents: {
      US: { flag: 'MX', label: 'Latino', about: 'O da América Latina: z e c (em ce, ci) soam como s. É o de quase toda a viagem.', adjective: 'latina', tags: ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR'], hello: '¡Hola! Mucho gusto.' },
      UK: { flag: 'ES', label: 'Da Espanha', about: 'O de Madri: z e c (em ce, ci) soam com a língua entre os dentes. É o do último trecho.', adjective: 'da Espanha', tags: ['es-ES'], hello: '¡Hola! Encantado de conocerte.' },
    },
    sample: '¿Dónde está la estación de tren?',
  },
  fr: {
    name: 'francês', short: 'FR', destination: 'Paris', destinationIcon: '🗼',
    finalCountry: { flag: 'FR', name: 'França', inIt: 'na França', toIt: 'à França' },
    accents: {
      US: { flag: 'FR', label: 'Da França', about: 'O de Paris, o mais usado em cursos, filmes e provas.', adjective: 'da França', tags: ['fr-FR'], hello: 'Bonjour ! Enchanté.' },
      UK: { flag: 'QC', label: 'Do Quebec', about: 'O do Canadá: tu soa quase "tsu" e as vogais são mais abertas.', adjective: 'do Quebec', tags: ['fr-CA'], hello: 'Bonjour ! Ça me fait plaisir.' },
    },
    sample: 'Où est la gare ?',
  },
  it: {
    name: 'italiano', short: 'IT', destination: 'Roma', destinationIcon: '🏟️',
    finalCountry: { flag: 'IT', name: 'Itália', inIt: 'na Itália', toIt: 'à Itália' },
    // One accent, in both slots.
    accents: { US: STANDARD_ITALIAN, UK: STANDARD_ITALIAN },
    sample: 'Dov\'è la stazione dei treni?',
  },
}

/** What changes in the English course on the 🎡 British trip. */
const BRITISH_TRIP: Pick<Course, 'destination' | 'destinationIcon' | 'finalCountry'> = {
  destination: 'Londres', destinationIcon: '🎡',
  finalCountry: { flag: 'UK', name: 'Reino Unido', inIt: 'no Reino Unido', toIt: 'ao Reino Unido' },
}

export const COURSE: Course = isBritish ? { ...COURSES.en, ...BRITISH_TRIP } : COURSES[LANGUAGE]

/** The Portuguese name of the language of an id ("fr:…" → francês), for what comes from another course. */
export const languageOfId = (id: string): string => COURSES[id.slice(0, 2) as LanguageCode]?.name ?? 'outro idioma'

/** How the city ids of the trip in use start (`en:a1:05`, `uk:a1:05`). */
export const ROUTE_PREFIX: string = isBritish ? 'uk' : LANGUAGE

/** A route id of the English course (`en:a1:05` or `customs:B1`, the milestones in the code) as the current trip's. */
export const routeId = (id: string): string =>
  id.replace(/^en:/, `${ROUTE_PREFIX}:`).replace(/^customs:(?=[AB]\d$)/, isBritish ? 'customs:uk:' : 'customs:')

/** Whether a test id is a city of the route (`en:a1:05`, and `uk:a1:05` in English), not a trail, a pack or an Aduana. */
export const isCityId = (id: string): boolean => id.startsWith(`${LANGUAGE}:`) || (isEnglish && id.startsWith('uk:'))

/** The 🕵️ guessing game, named in the language being studied. */
export const GUESS_GAME = byLanguage({ en: 'Who am I?', es: '¿Quién soy?', fr: 'Qui suis-je ?', it: 'Chi sono?' })

/** What the Final Boss hands over. */
export const TROPHY = byLanguage({ en: byTrip('Chave das Américas', 'Chave de Londres'), es: 'Chave de Toledo', fr: 'Chave de Paris', it: 'Chave de Roma' })
