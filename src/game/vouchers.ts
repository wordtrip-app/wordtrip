import type { Purchase } from '../db/db.ts'
import type { DeckVouchers } from '../whoami/game.ts'
import type { FeatureId } from './features.ts'
import { GUESS_GAME } from '../language.ts'

// 🎫 VIP shelf of the shop: vouchers that open a panel part (Rádio, Who am I?) before its map
// milestone, and Who am I? decks before the next pick of the map. Without a voucher everything
// still opens on the map; a voucher is only a shortcut paid with ⛽.

export interface FeatureVoucher { id: string; feature: Extract<FeatureId, 'radio' | 'whoami'>; icon: string; name: string; about: string; price: number }

export const FEATURE_VOUCHERS: FeatureVoucher[] = [
  { id: 'voucher:radio', feature: 'radio', icon: '📻', name: 'Voucher do Rádio', about: 'Abre o 📻 Rádio no painel agora. Pelo mapa, ele abre na 🛂 Aduana do A2.', price: 4000 },
  { id: 'voucher:whoami', feature: 'whoami', icon: '🕵️', name: `Voucher do ${GUESS_GAME}`, about: `Abre o 🕵️ ${GUESS_GAME} no painel com o baralho 🍔 Comida. Pelo mapa, ele abre na 🛂 Aduana do B1.`, price: 7000 },
]

/** Price of a voucher that opens one Who am I? deck. */
export const DECK_VOUCHER_PRICE = 1000

export const deckVoucherId = (deckId: string) => `voucher:deck:${deckId}`

/** Panel parts opened by a voucher. */
export const featuresByVoucher = (purchases: Purchase[]): Set<FeatureId> =>
  new Set(FEATURE_VOUCHERS.filter((v) => purchases.some((p) => p.itemId === v.id)).map((v) => v.feature))

/**
 * Panel parts open whatever the map says: by a voucher, and the Rádio of who has a song (songs made
 * before it moved to the Aduana do A2 keep it open).
 */
export const partsKeptOpen = (purchases: Purchase[], songs: number): FeatureId[] =>
  [...featuresByVoucher(purchases), ...(songs > 0 ? ['radio' as const] : [])]

/** Who am I? decks opened by a voucher, by deck id. */
export const decksByVoucher = (purchases: Purchase[]): string[] =>
  purchases.filter((p) => p.itemId.startsWith('voucher:deck:')).map((p) => p.itemId.slice('voucher:deck:'.length))

/** The vouchers that open Who am I? decks, in the shape `deckAccess` reads. */
export const deckVouchers = (purchases: Purchase[]): DeckVouchers =>
  ({ game: purchases.some((p) => p.itemId === 'voucher:whoami'), decks: decksByVoucher(purchases) })
