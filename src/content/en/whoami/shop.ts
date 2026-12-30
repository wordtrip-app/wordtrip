import type { Shelf } from '../../types.ts'
import { byLanguage, byTrip, LANGUAGE } from '../../../language.ts'
import { SPANISH_SHOP_DECKS } from '../../es/whoami/shop.ts'
import { FRENCH_SHOP_DECKS } from '../../fr/whoami/shop.ts'
import { ITALIAN_SHOP_DECKS } from '../../it/whoami/shop.ts'
import { inBritishClues } from '../uk/whoami/clues.ts'
import type { WhoAmICard, WhoAmIDeck } from '../../../whoami/game.ts'
import { COUNTRIES_1 } from './countries1.ts'
import { COUNTRIES_2 } from './countries2.ts'
import { COUNTRIES_3 } from './countries3.ts'
import { COUNTRIES_4 } from './countries4.ts'
import { COUNTRIES_1_PT } from './countries1.pt.ts'
import { COUNTRIES_2_PT } from './countries2.pt.ts'
import { COUNTRIES_3_PT } from './countries3.pt.ts'
import { COUNTRIES_4_PT } from './countries4.pt.ts'
import { CAPITALS_1 } from './capitals1.ts'
import { CAPITALS_2 } from './capitals2.ts'
import { CAPITALS_1_PT } from './capitals1.pt.ts'
import { CAPITALS_2_PT } from './capitals2.pt.ts'
import { LITERATURE_2 } from './literature2.ts'
import { LITERATURE_2_PT } from './literature2.pt.ts'
import { countryFlag } from './flags.ts'

// 🕵️ Who am I? decks sold on the shelves of the shop (🏪 Lojinha): bought with ⛽ at the shelf's
// price, they open at once, even before the game opens on the map. Ids are stable: the purchase
// (`en:whoami:<deck id>`) and the saved records point to them.

export interface ShopDeck extends WhoAmIDeck {
  shelf: Shelf
  /** One word and the level, e.g. "Países 1"; `name` is "Tema · Título". */
  theme: string
  /** Bold line on the shelf. */
  title: string
  /** Line under the title. */
  subtitle: string
  /** One line, in Portuguese, for the shelf. */
  about: string
  /** Still being prepared: only developer mode sees it on the shelf (whoever bought it keeps it). */
  devOnly?: boolean
}

const COUNTRY = 'I am a country.'
const CAPITAL = 'I am a capital.'
const BOOK = 'I am a classic book.'

/** A country or capital in Portuguese: its name and the 10 clues translated, in the order of the English ones. */
export interface CountryPt {
  name: string
  clues: string[]
}

/**
 * Country cards with their flag (beside the answer once the card is turned) and the Portuguese
 * translation behind the Traduzir button (on by default in beginner mode). Keyed by the slug after
 * the colon in the card id.
 */
const countryCards = (cards: WhoAmICard[], pt: Record<string, CountryPt>): WhoAmICard[] =>
  cards.map((c) => {
    const tr = pt[c.id.slice(c.id.indexOf(':') + 1)]
    return { ...c, flag: countryFlag(c.id), answerPt: tr?.name, cluesPt: tr?.clues }
  })

/** Book cards with the Brazilian title on the turned card and the clues translated (no flag). */
const bookCards = (cards: WhoAmICard[], pt: Record<string, CountryPt>): WhoAmICard[] =>
  cards.map((c) => {
    const tr = pt[c.id.slice(c.id.indexOf(':') + 1)]
    return { ...c, answerPt: tr?.name, cluesPt: tr?.clues }
  })

const ENGLISH_SHOP_DECKS: Omit<ShopDeck, 'name'>[] = [
  { id: 'countries-1', shelf: 'basic', devOnly: true, icon: '🌍', theme: 'Países 1', title: 'Os mais famosos', subtitle: 'Who am I? com os países que todo mundo conhece', kind: COUNTRY, cards: countryCards(COUNTRIES_1, COUNTRIES_1_PT),
    about: 'Os 30 países que todo mundo conhece, com pistas em inglês bem simples: bandeira, capital, comida e futebol.' },
  { id: 'countries-2', shelf: 'daily', devOnly: true, icon: '🌏', theme: 'Países 2', title: 'Pelo mundo', subtitle: 'Who am I? com países de todos os continentes', kind: COUNTRY, cards: countryCards(COUNTRIES_2, COUNTRIES_2_PT),
    about: 'Vizinhos da América do Sul, nórdicos, Oriente Médio e Ásia: 30 países que aparecem no noticiário e nas viagens.' },
  { id: 'countries-3', shelf: 'special', devOnly: true, icon: '🎌', theme: 'Países 3', title: 'Rotas e notícias', subtitle: 'Who am I? com países que aparecem no noticiário', kind: COUNTRY, cards: countryCards(COUNTRIES_3, COUNTRIES_3_PT),
    about: 'África, Bálcãs, Ásia Central e do Sul: 30 países com pistas de história, guerra, cultura e geografia.' },
  { id: 'countries-4', shelf: 'premium', devOnly: true, icon: '🇺🇳', theme: 'Países 4', title: 'Para especialistas', subtitle: 'Who am I? com os países difíceis', kind: COUNTRY, cards: countryCards(COUNTRIES_4, COUNTRIES_4_PT),
    about: 'Os países que quase ninguém acerta: ilhas do Caribe e do Pacífico, Cáucaso, Bálcãs e África Austral.' },
  { id: 'capitals-1', shelf: 'special', devOnly: true, icon: '🌇', theme: 'Capitais 1', title: 'As mais famosas', subtitle: 'Who am I? com as capitais conhecidas', kind: CAPITAL, cards: countryCards(CAPITALS_1, CAPITALS_1_PT),
    about: 'As 30 capitais que todo mundo já ouviu falar, de Brasília a Tóquio, com pistas de monumentos, rios, comida e história.' },
  { id: 'capitals-2', shelf: 'premium', devOnly: true, icon: '⛩️', theme: 'Capitais 2', title: 'Para especialistas', subtitle: 'Who am I? com as capitais difíceis', kind: CAPITAL, cards: countryCards(CAPITALS_2, CAPITALS_2_PT),
    about: 'Capitais que derrubam até quem viaja muito: Assunção, Reykjavík, Abuja, Riad, Wellington, Katmandu e outras 24.' },
  { id: 'literature-2', shelf: 'premium', devOnly: true, icon: '📗', theme: 'Literatura 2', title: 'Clássicos', subtitle: 'Who am I? com os títulos em inglês dos grandes livros', kind: BOOK, cards: bookCards(LITERATURE_2, LITERATURE_2_PT),
    about: 'O Sol é Para Todos é To Kill a Mockingbird; A Revolução dos Bichos é Animal Farm: 30 clássicos que mudam de nome na tradução.' },
]

/** The decks on the shelves, in the language being studied. */
export const SHOP_DECKS: ShopDeck[] = byLanguage({ en: byTrip(ENGLISH_SHOP_DECKS, ENGLISH_SHOP_DECKS.map(inBritishClues)), es: SPANISH_SHOP_DECKS, fr: FRENCH_SHOP_DECKS, it: ITALIAN_SHOP_DECKS }).map((d) => ({ ...d, name: `${d.theme} · ${d.title}` }))

/** The purchase id of a shop deck. */
export const shopDeckItemId = (deckId: string) => `${LANGUAGE}:whoami:${deckId}`

/** Shop decks out for everyone: what the 💎 Platina counts. */
export const releasedShopDecks = SHOP_DECKS.filter((d) => !d.devOnly)

/** Shop decks the traveler bought (developer mode opens every one). */
export const ownedShopDecks = (itemIds: string[], dev = false) =>
  SHOP_DECKS.filter((d) => dev || itemIds.includes(shopDeckItemId(d.id)))
