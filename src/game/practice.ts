import { FEATURES, featureStatus, milestoneOrder, type FeatureId, type FeatureStatus, type TripState } from './features.ts'

// The two blocks of buttons on the home screen: 🚗 Autoescola (the trails, with medals) and
// 🎛️ Painel do motorhome (the tools of the trip). In each block the open buttons come first, by
// importance, and the locked ones (🔒) at the end, in the order they open. Every button shows from
// day one: a locked one opens a peek of its page. Only the first BLOCK_VISIBLE show until the
// traveler taps "Ver todas".

export const BLOCK_VISIBLE = 4

export type BlockId = 'school' | 'panel'

export interface PracticeButton {
  /** A panel feature, or one of the pages that are always open (Habilitação, Favoritos, Funilaria). */
  id: FeatureId | 'license' | 'favorites' | 'bodyshop'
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
    feature('whoami', 'Who am I?'),
    LICENSE,
  ],
  panel: [
    feature('reviews', 'Revisões'),
    feature('workshop', 'Oficina'),
    { id: 'favorites', icon: '⭐', label: 'Favoritos', to: '/favoritos' },
    { id: 'bodyshop', icon: '🖌️', label: 'Funilaria', to: '/funilaria' },
    feature('shop', 'Lojinha'),
    // Non-breaking hyphen: the label stays one word, on one line.
    feature('glovebox', 'Porta‑luvas'),
    feature('hotel', 'Hotel'),
    feature('caravan', 'Caravana'),
    feature('radio', 'Rádio'),
  ],
}

/** Where each feature lives, for the eyebrow of a locked page. */
export function blockOf(id: FeatureId): BlockId | undefined {
  return (Object.keys(BLOCKS) as BlockId[]).find((block) => BLOCKS[block].some((b) => b.id === id))
}

export const BLOCK_TITLE: Record<BlockId, string> = { school: '🚗 Autoescola', panel: '🎛️ Painel do motorhome' }

export type PracticeEntry = PracticeButton & { status: Exclude<FeatureStatus, 'hidden'> }

/**
 * The buttons of a block, in order: open ones by importance, then locked ones by when they open.
 * Habilitação comes first while the traveler still needs the CNH; after it, it is just a refresher
 * and goes to the end of the open ones.
 */
export function blockButtons(block: BlockId, trip: TripState, dev = false): PracticeEntry[] {
  const status = (b: PracticeButton): PracticeEntry['status'] =>
    b.id === 'license' || b.id === 'favorites' || b.id === 'bodyshop' ? 'open' : featureStatus(b.id, trip, dev) === 'open' ? 'open' : 'locked'
  const entries = BLOCKS[block].map((b) => ({ ...b, status: status(b) }))
  const opens = (b: PracticeEntry) => milestoneOrder(FEATURES.find((f) => f.id === b.id)!.opens)
  const open = entries.filter((b) => b.status === 'open')
  const license = open.filter((b) => b.id === 'license')
  const rest = open.filter((b) => b.id !== 'license')
  return [
    ...(trip.license ? [...rest, ...license] : [...license, ...rest]),
    ...entries.filter((b) => b.status === 'locked').sort((a, b) => opens(a) - opens(b)),
  ]
}
