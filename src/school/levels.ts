import type { EnglishLevel } from '../db/db.ts'
import { byLanguage, isEnglish } from '../language.ts'

// The level question on first launch and what each answer does to the start of the trip.

interface Level { value: EnglishLevel; icon: string; label: string; text: string; plan: string }

const ENGLISH_LEVELS: Level[] = [
  {
    value: 'zero', icon: '🌱', label: 'Do zero', text: 'Nunca estudei, ou sei só "hello" e "thank you".',
    plan: '🚗 Você começa na Autoescola: aulas iniciais e a prova da CNH, que libera o mapa. O modo iniciante vem ligado.',
  },
  {
    value: 'pre', icon: '🎒', label: 'Pré-iniciante', text: 'O básico da escola: verbo to be, números, cores, cumprimentos.',
    plan: '🚗 Você começa na Autoescola e pode fazer a prova da CNH direto. O modo iniciante vem ligado.',
  },
  {
    value: 'beginner', icon: '🚐', label: 'Iniciante', text: 'Entendo frases simples e conheço algumas centenas de palavras.',
    plan: '🗺️ Você vai direto para o mapa, com o modo iniciante ligado (tradução da definição já aberta).',
  },
  {
    value: 'intermediate', icon: '🛣️', label: 'Intermediário', text: 'Leio textos simples e acompanho séries com legenda.',
    plan: '🗺️ Todas as cidades do Brasil (A1) já começam abertas. Faça alguns exercícios para pegar o jeito do app e, quando quiser, tente a prova de nivelamento: ela pula o A1 e, depois, o A2.',
  },
  {
    value: 'advanced', icon: '🗽', label: 'Avançado', text: 'Converso e entendo quase tudo sem legenda.',
    plan: '🗺️ Todas as cidades do Brasil (A1) já começam abertas. Faça alguns exercícios para pegar o jeito do app e, quando quiser, tente a prova de nivelamento: ela pula o A1 e, depois, o A2.',
  },
]

// The Spanish course has no placement test, and its CNH is optional (a Brazilian already reads the
// simple sentences of the first city): every level starts on the map.
const SPANISH_LEVELS: Level[] = [
  { value: 'zero', icon: '🌱', label: 'Do zero', text: 'Nunca estudei: entendo uma coisa ou outra porque parece português.', plan: '🗺️ O mapa já começa aberto, com o modo iniciante ligado (tradução da definição já aberta). As aulas da Autoescola são o melhor aquecimento, e a prova da CNH é opcional.' },
  { value: 'beginner', icon: '🚐', label: 'Iniciante', text: 'Entendo o básico, mas falo portunhol.', plan: '🗺️ Você vai direto para o mapa, com o modo iniciante ligado (tradução da definição já aberta).' },
  { value: 'intermediate', icon: '🛣️', label: 'Intermediário', text: 'Leio bem e acompanho séries com legenda.', plan: '🗺️ Você vai direto para o mapa, com o modo iniciante desligado.' },
]

// The French course works the same way: the map is open and the CNH is optional.
const FRENCH_LEVELS: Level[] = [
  { value: 'zero', icon: '🌱', label: 'Do zero', text: 'Nunca estudei, ou sei só "bonjour" e "merci".', plan: '🗺️ O mapa já começa aberto, com o modo iniciante ligado (tradução da definição já aberta). As aulas da Autoescola são o melhor aquecimento, e a prova da CNH é opcional.' },
  { value: 'beginner', icon: '🚐', label: 'Iniciante', text: 'Entendo frases simples, mas a pronúncia me derruba.', plan: '🗺️ Você vai direto para o mapa, com o modo iniciante ligado (tradução da definição já aberta).' },
  { value: 'intermediate', icon: '🛣️', label: 'Intermediário', text: 'Leio textos simples e acompanho séries com legenda.', plan: '🗺️ Você vai direto para o mapa, com o modo iniciante desligado.' },
]

// In Italian the Autoescola is an optional warm-up: every level starts on the map.
const ITALIAN_LEVELS: Level[] = [
  { value: 'zero', icon: '🌱', label: 'Do zero', text: 'Nunca estudei, ou sei só "ciao" e "grazie".', plan: '🗺️ O mapa já começa aberto, com o modo iniciante ligado (tradução da definição já aberta). As aulas da Autoescola são o melhor aquecimento, e a prova da CNH é opcional.' },
  { value: 'beginner', icon: '🚐', label: 'Iniciante', text: 'Entendo o básico, mas troco as terminações e as letras duplas.', plan: '🗺️ Você vai direto para o mapa, com o modo iniciante ligado (tradução da definição já aberta).' },
  { value: 'intermediate', icon: '🛣️', label: 'Intermediário', text: 'Leio textos simples e acompanho séries com legenda.', plan: '🗺️ Você vai direto para o mapa, com o modo iniciante desligado.' },
]

export const LEVELS = byLanguage({ en: ENGLISH_LEVELS, es: SPANISH_LEVELS, fr: FRENCH_LEVELS, it: ITALIAN_LEVELS })

/** Levels that start at the Autoescola: the map stays locked until the driving test. */
export const NEEDS_LICENSE: EnglishLevel[] = isEnglish ? ['zero', 'pre'] : []
/** Levels that start with the beginner mode on. */
export const STARTS_AS_BEGINNER: EnglishLevel[] = ['zero', 'pre', 'beginner']
/** Levels offered the placement test. */
export const OFFERS_PLACEMENT: EnglishLevel[] = isEnglish ? ['intermediate', 'advanced'] : []
