import type { LanguageCode } from './content/types.ts'
import { isDevMode } from './dev.ts'

// The language being studied. Each language is a course of its own: its content, its route and its
// progress (another database, see db/db.ts), like two profiles that never mix. It is read once when
// the app opens; changing it reloads the app, so every module can treat it as a constant.
// Portuguese is always the base language. Spanish is being built: only developer mode opens it.

const KEY = 'wordtrip.language'

function savedLanguage(): LanguageCode {
  try {
    return isDevMode() && localStorage.getItem(KEY) === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export const LANGUAGE: LanguageCode = savedLanguage()
export const isSpanish = LANGUAGE === 'es'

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
  /** The two accents. The learner's data keeps the slots `US` and `UK` in every language (db/db.ts). */
  accents: Record<'US' | 'UK', { flag: 'US' | 'UK' | 'MX' | 'ES'; label: string; about: string; adjective: string; tags: string[]; hello: string }>
  /** Read aloud in Ajustes to test the speed. */
  sample: string
}

const COURSES: Record<LanguageCode, Course> = {
  en: {
    name: 'inglês', short: 'EN', destination: 'Nova York', destinationIcon: '🗽',
    accents: {
      US: { flag: 'US', label: 'Americano (US)', about: 'O dos filmes, das séries e da maior parte da internet.', adjective: 'americana', tags: ['en-US'], hello: 'Hello! Nice to meet you.' },
      UK: { flag: 'UK', label: 'Britânico (UK)', about: 'O da Inglaterra, comum em escolas e provas internacionais.', adjective: 'britânica', tags: ['en-GB'], hello: 'Hello! Lovely to meet you.' },
    },
    sample: 'Where is the train station?',
  },
  es: {
    name: 'espanhol', short: 'ES', destination: 'Toledo', destinationIcon: '🗡️',
    accents: {
      US: { flag: 'MX', label: 'Latino', about: 'O da América Latina: z e c (em ce, ci) soam como s. É o de quase toda a viagem.', adjective: 'latina', tags: ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR'], hello: '¡Hola! Mucho gusto.' },
      UK: { flag: 'ES', label: 'Da Espanha', about: 'O de Madri: z e c (em ce, ci) soam com a língua entre os dentes. É o do último trecho.', adjective: 'da Espanha', tags: ['es-ES'], hello: '¡Hola! Encantado de conocerte.' },
    },
    sample: '¿Dónde está la estación de tren?',
  },
}

export const COURSE = COURSES[LANGUAGE]

/** A route id of the English course (`en:a1:05`, the milestones in the code) as the current course's. */
export const routeId = (id: string): string => id.replace(/^en:/, `${LANGUAGE}:`)

/** Whether a test id is a city of the route (`en:a1:05`), not a trail, a pack or an Aduana. */
export const isCityId = (id: string): boolean => id.startsWith(`${LANGUAGE}:`)

/** The 🕵️ guessing game, named in the language being studied. */
export const GUESS_GAME = isSpanish ? '¿Quién soy?' : 'Who am I?'

/** What the Final Boss hands over. */
export const TROPHY = isSpanish ? 'Chave de Toledo' : 'Chave das Américas'
