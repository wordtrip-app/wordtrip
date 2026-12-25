import { GUESS_GAME } from '../language.ts'
import { FEATURES, featureStatus, milestoneOrder, type FeatureId, type FeatureStatus, type TripState } from './features.ts'

// The two blocks of buttons on the home screen: 🚗 Autoescola (the trails, with medals) and
// 🎛️ Painel do motorhome (the tools of the trip). In each block the open buttons come first, by
// importance, and the locked ones (🔒) at the end, in the order they open. Every button shows from
// day one: a locked one opens a peek of its page. Only the first BLOCK_VISIBLE show until the
// traveler taps "Ver todas".

export const BLOCK_VISIBLE = 4

export type BlockId = 'school' | 'panel'

/** The order the traveler gave the open buttons of each block, by dragging them. */
export type BlockOrders = Partial<Record<BlockId, string[]>>

export interface PracticeButton {
  /** A panel feature, or one of the pages that are always open (Habilitação, Favoritos, Funilaria). */
  id: FeatureId | 'license' | 'favorites' | 'bodyshop' | 'roteiro'
  icon: string
  /** Short (one word when it can be): the full name stays on the page itself. */
  label: string
  to: string
}

const feature = (id: FeatureId, label: string): PracticeButton => {
  const f = FEATURES.find((x) => x.id === id)!
  return { id, icon: f.icon, label, to: f.to }
}

const LICENSE: PracticeButton = { id: 'license', icon: '🪪', label: 'Habilitação', to: '/autoescola' }

/** Every button of each block, most important first. */
export const BLOCKS: Record<BlockId, PracticeButton[]> = {
  school: [
    feature('grammar', 'Gramática'),
    feature('wildcards', 'Coringas'),
    feature('numbers', 'Números'),
    feature('directions', 'Direções'),
    feature('dictation', 'Ditado'),
    feature('ipa', 'IPA'),
    feature('whoami', GUESS_GAME),
    LICENSE,
  ],
  panel: [
    feature('reviews', 'Revisões'),
    feature('workshop', 'Oficina'),
    { id: 'favorites', icon: '⭐', label: 'Favoritos', to: '/favoritos' },
    feature('shop', 'Lojinha'),
    { id: 'bodyshop', icon: '🖌️', label: 'Funilaria', to: '/funilaria' },
    // Non-breaking hyphen: the label stays one word, on one line.
    feature('glovebox', 'Porta‑luvas'),
    feature('hotel', 'Hotel'),
    feature('caravan', 'Caravana'),
    feature('radio', 'Rádio'),
  ],
}

/**
 * A shortcut to the 📋 Roteiro in the Painel (developer mode, with the illustrated map: without it
 * the 🗺️ Mapa tab already is the roteiro). It isn't a page of the Painel, so ‹ › don't stop there.
 */
export const ROTEIRO: PracticeButton = { id: 'roteiro', icon: '📋', label: 'Roteiro', to: '/mapa' }

/** Where each feature lives, for the eyebrow of a locked page. */
export function blockOf(id: FeatureId): BlockId | undefined {
  return (Object.keys(BLOCKS) as BlockId[]).find((block) => BLOCKS[block].some((b) => b.id === id))
}

export const BLOCK_TITLE: Record<BlockId, string> = { school: '🚗 Autoescola', panel: '🎛️ Painel do motorhome' }

export type PracticeEntry = PracticeButton & { status: Exclude<FeatureStatus, 'hidden'> }

/**
 * The buttons of a block, in order: open ones by importance, then locked ones by when they open.
 * Habilitação comes first while the traveler still needs the CNH; after it, it is just a refresher
 * and goes to the end of the open ones. With the traveler's own `order`, the open buttons follow it,
 * and one that opened later comes right after them; the locked ones stay at the end. `extra` are
 * always open buttons that only some screens show.
 */
export function blockButtons(block: BlockId, trip: TripState, dev = false, order?: string[], extra: PracticeButton[] = []): PracticeEntry[] {
  const status = (b: PracticeButton): PracticeEntry['status'] =>
    b.id === 'license' || b.id === 'favorites' || b.id === 'bodyshop' || b.id === 'roteiro' ? 'open' : featureStatus(b.id, trip, dev) === 'open' ? 'open' : 'locked'
  const entries = [...BLOCKS[block], ...extra].map((b) => ({ ...b, status: status(b) }))
  const opens = (b: PracticeEntry) => milestoneOrder(FEATURES.find((f) => f.id === b.id)!.opens)
  const open = entries.filter((b) => b.status === 'open')
  const license = open.filter((b) => b.id === 'license')
  const rest = open.filter((b) => b.id !== 'license')
  return [
    ...inOrder(trip.license ? [...rest, ...license] : [...license, ...rest], order),
    ...entries.filter((b) => b.status === 'locked').sort((a, b) => opens(a) - opens(b)),
  ]
}

/**
 * The pages one after the other, as the ‹ › under a page's cover walk them: the open buttons of the
 * 🚗 Autoescola, then those of the 🎛️ Painel, each block in the order its window shows.
 */
export function pageSequence(trip: TripState, dev: boolean, orders?: Partial<Record<BlockId, string[]>>): PracticeEntry[] {
  return (['school', 'panel'] as BlockId[]).flatMap((b) => blockButtons(b, trip, dev, orders?.[b]).filter((x) => x.status === 'open'))
}

/** The page before and after `id` in the sequence, going round from the last to the first. */
export function pageNeighbours<T extends { id: string }>(pages: T[], id: string): { prev: T; next: T } | null {
  const i = pages.findIndex((p) => p.id === id)
  if (i < 0 || pages.length < 2) return null
  return { prev: pages[(i - 1 + pages.length) % pages.length], next: pages[(i + 1) % pages.length] }
}

/** Puts the buttons in the traveler's order; the ones not in it keep the app's order, at the end. */
function inOrder<T extends { id: string }>(buttons: T[], order: string[] = []): T[] {
  const place = (b: T) => (order.includes(b.id) ? order.indexOf(b.id) : order.length)
  return [...buttons].sort((a, b) => place(a) - place(b))
}

/** The ids with `id` moved to the place where `target` is; the ones between them shift by one. */
export function moveTo(ids: string[], id: string, target: string): string[] {
  const to = ids.indexOf(target)
  if (to < 0 || !ids.includes(id)) return ids
  const out = ids.filter((x) => x !== id)
  out.splice(to, 0, id)
  return out
}
