import type { WhoAmIDeck } from '../../../whoami/game.ts'
import { BUSINESS } from './business.ts'
import { FOOD } from './food.ts'
import { HOME } from './home.ts'
import { JOBS } from './jobs.ts'
import { PLACES } from './places.ts'
import { SCREEN } from './screen.ts'
import { SHOP_DECKS } from './shop.ts'

// 🕵️ Who am I?: the six decks, in the order shown.
// Ids are stable: the saved records and the traveler's picks point to them.

export const DECKS: WhoAmIDeck[] = [
  { id: 'places', icon: '🏞️', name: 'Lugares dos EUA', kind: 'I am a place.', cards: PLACES },
  { id: 'jobs', icon: '👩‍⚕️', name: 'Profissões', kind: 'I am a job.', cards: JOBS },
  { id: 'food', icon: '🍔', name: 'Comida', kind: 'I am something to eat or drink.', cards: FOOD },
  { id: 'home', icon: '🛋️', name: 'Objetos de casa', kind: 'I am an object.', cards: HOME },
  { id: 'screen', icon: '🎬', name: 'Filmes e séries', kind: 'I am a movie or a series.', cards: SCREEN },
  { id: 'business', icon: '💼', name: 'Negócios e finanças', kind: 'I am a business word.', cards: BUSINESS },
]

/** A deck of the map or of the shop, by id. */
export const deckById = (id: string) => DECKS.find((d) => d.id === id) ?? SHOP_DECKS.find((d) => d.id === id)
