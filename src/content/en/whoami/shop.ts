import type { Shelf } from '../../types.ts'
import type { WhoAmICard, WhoAmIDeck } from '../../../whoami/game.ts'
import { COUNTRIES_1 } from './countries1.ts'
import { COUNTRIES_2 } from './countries2.ts'
import { COUNTRIES_3 } from './countries3.ts'
import { COUNTRIES_4 } from './countries4.ts'
import { countryFlag } from './flags.ts'

// 🕵️ Who am I? decks sold on the shelves of the shop (🏪 Lojinha): bought with ⛽ at the shelf's
// price, they open at once, even before the game opens on the map. Ids are stable: the purchase
// (`en:whoami:<deck id>`) and the saved records point to them.

export interface ShopDeck extends WhoAmIDeck {
  shelf: Shelf
  /** One line, in Portuguese, for the shelf. */
  about: string
  /** Still being prepared: only developer mode sees it on the shelf (whoever bought it keeps it). */
  devOnly?: boolean
}

const COUNTRY = 'I am a country.'

/** Country cards with their flag, shown beside the answer once the card is turned. */
const withFlags = (cards: WhoAmICard[]): WhoAmICard[] => cards.map((c) => ({ ...c, flag: countryFlag(c.id) }))

export const SHOP_DECKS: ShopDeck[] = [
  { id: 'countries-1', shelf: 'basic', devOnly: true, icon: '🌍', name: 'Países 1: os mais famosos', kind: COUNTRY, cards: withFlags(COUNTRIES_1),
    about: 'Os 30 países que todo mundo conhece, com pistas em inglês bem simples: bandeira, capital, comida e futebol.' },
  { id: 'countries-2', shelf: 'daily', devOnly: true, icon: '🌏', name: 'Países 2: pelo mundo', kind: COUNTRY, cards: withFlags(COUNTRIES_2),
    about: 'Vizinhos da América do Sul, nórdicos, Oriente Médio e Ásia: 30 países que aparecem no noticiário e nas viagens.' },
  { id: 'countries-3', shelf: 'special', devOnly: true, icon: '🎌', name: 'Países 3: rotas e notícias', kind: COUNTRY, cards: withFlags(COUNTRIES_3),
    about: 'África, Bálcãs, Ásia Central e do Sul: 30 países com pistas de história, guerra, cultura e geografia.' },
  { id: 'countries-4', shelf: 'premium', devOnly: true, icon: '🇺🇳', name: 'Países 4: para especialistas', kind: COUNTRY, cards: withFlags(COUNTRIES_4),
    about: 'Os países que quase ninguém acerta: ilhas do Caribe e do Pacífico, Cáucaso, Bálcãs e África Austral.' },
]

/** The purchase id of a shop deck. */
export const shopDeckItemId = (deckId: string) => `en:whoami:${deckId}`

/** Shop decks out for everyone: what the 💎 Platina counts. */
export const releasedShopDecks = SHOP_DECKS.filter((d) => !d.devOnly)

/** Shop decks the traveler bought (developer mode opens every one). */
export const ownedShopDecks = (itemIds: string[], dev = false) =>
  SHOP_DECKS.filter((d) => dev || itemIds.includes(shopDeckItemId(d.id)))
