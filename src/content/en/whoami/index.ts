import type { WhoAmIDeck } from '../../../whoami/game.ts'
import { byLanguage, byTrip, isEnglish } from '../../../language.ts'
import { SPANISH_DECKS } from '../../es/whoami/index.ts'
import { FRENCH_DECKS } from '../../fr/whoami/index.ts'
import { ITALIAN_DECKS } from '../../it/whoami/index.ts'
import { inBritishClues } from '../uk/whoami/clues.ts'
import { BRITISH_PLACES } from '../uk/whoami/places.ts'
import { BUSINESS } from './business.ts'
import { FOOD } from './food.ts'
import { HOME } from './home.ts'
import { JOBS } from './jobs.ts'
import { PLACES } from './places.ts'
import { SCREEN } from './screen.ts'
import { SHOP_DECKS } from './shop.ts'

// 🕵️ Who am I?: the six decks, in the order shown (the easiest themes first).
// Ids are stable: the saved records and the traveler's picks point to them.

const ENGLISH_DECKS: WhoAmIDeck[] = [
  { id: 'food', icon: '🍔', name: 'Comida', kind: 'I am something to eat or drink.', about: 'Comidas e bebidas, das clássicas americanas às do mundo todo, com pistas sobre sabor, origem e jeito de comer.', cards: FOOD },
  { id: 'home', icon: '🛋️', name: 'Objetos de casa', kind: 'I am an object.', about: 'Objetos da casa, da cozinha ao banheiro, com pistas sobre forma, material e para que servem.', cards: HOME },
  { id: 'jobs', icon: '👩‍⚕️', name: 'Profissões', kind: 'I am a job.', about: 'Profissões do dia a dia, do hospital à obra, com pistas sobre o que cada uma faz, onde trabalha e que ferramentas usa.', cards: JOBS },
  { id: 'screen', icon: '🎬', name: 'Filmes e séries', kind: 'I am a movie or a series.', about: 'Filmes e séries famosos, com pistas sobre a história, os personagens e as cenas que todo mundo lembra.', cards: SCREEN },
  { id: 'business', icon: '💼', name: 'Negócios e finanças', kind: 'I am a business word.', about: 'Palavras de negócios e finanças: empresa, banco, mercado e dinheiro, com pistas do mundo do trabalho.', cards: BUSINESS },
  { id: 'places', icon: '🏞️', name: 'Lugares dos EUA', kind: 'I am a place.', about: 'Parques, cidades, monumentos e paisagens famosas dos Estados Unidos, com pistas em inglês sobre história e geografia.', cards: PLACES },
]

/** On the 🎡 British trip: the same decks in British English, and Lugares with the places of that world. */
const BRITISH_DECKS: WhoAmIDeck[] = ENGLISH_DECKS.map((d) => d.id === 'places'
  ? { ...d, icon: '🏰', name: 'Lugares do mundo britânico', about: 'Castelos, montanhas, estádios e paisagens famosas do Reino Unido à Austrália, com pistas em inglês sobre história e geografia.', cards: BRITISH_PLACES }
  : inBritishClues(d))

/** The decks of the 🎡/🗽 trip the learner is not on: a picture they gave to one of those cards still belongs here. */
export const OTHER_TRIP_DECKS: WhoAmIDeck[] = isEnglish ? byTrip(BRITISH_DECKS, ENGLISH_DECKS) : []

/** The six decks of the language being studied. */
export const DECKS = byLanguage({ en: byTrip(ENGLISH_DECKS, BRITISH_DECKS), es: SPANISH_DECKS, fr: FRENCH_DECKS, it: ITALIAN_DECKS })

/** A deck of the map or of the shop, by id. */
export const deckById = (id: string) => DECKS.find((d) => d.id === id) ?? SHOP_DECKS.find((d) => d.id === id)
