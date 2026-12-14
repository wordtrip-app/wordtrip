import { FEATURES, featureStatus, milestoneOrder, type FeatureId, type FeatureStatus, type TripState } from './features.ts'

// The Prática livre buttons on the home screen: one word each (so every button has the same
// height), the open ones by importance and the locked ones (🔒) at the end, in the order they open.
// Only the first PRACTICE_VISIBLE show until the traveler taps "Ver todas".

export const PRACTICE_VISIBLE = 4

export interface PracticeButton {
  /** A panel feature, or one of the two pages that are always open (Favoritos and Garagem). */
  id: FeatureId | 'favorites' | 'garage'
  icon: string
  /** One word: the full name stays on the page itself. */
  label: string
  to: string
}

const feature = (id: FeatureId, label: string): PracticeButton => {
  const f = FEATURES.find((x) => x.id === id)!
  return { id, icon: f.icon, label, to: f.to }
}

/** Every button, most important first. */
export const PRACTICE: PracticeButton[] = [
  feature('reviews', 'Revisões'),
  feature('workshop', 'Oficina'),
  feature('grammar', 'Gramática'),
  feature('wildcards', 'Coringas'),
  feature('numbers', 'Números'),
  feature('directions', 'Direções'),
  feature('dictation', 'Ditado'),
  feature('whoami', 'Who?'),
  feature('ipa', 'IPA'),
  { id: 'favorites', icon: '⭐', label: 'Favoritos', to: '/favoritos' },
  feature('shop', 'Lojinha'),
  feature('hotel', 'Hotel'),
  feature('radio', 'Rádio'),
  { id: 'garage', icon: '🎛️', label: 'Garagem', to: '/garagem' },
]

export type PracticeEntry = PracticeButton & { status: Exclude<FeatureStatus, 'hidden'> }

/** The buttons to show, in order: open ones by importance, then locked ones by when they open. */
export function practiceButtons(trip: TripState, dev = false): PracticeEntry[] {
  const entries = PRACTICE.map((b) => ({ ...b, status: b.id === 'favorites' || b.id === 'garage' ? 'open' as const : featureStatus(b.id, trip, dev) }))
    .filter((b): b is PracticeEntry => b.status !== 'hidden')
  const opens = (b: PracticeEntry) => milestoneOrder(FEATURES.find((f) => f.id === b.id)!.opens)
  return [...entries.filter((b) => b.status === 'open'), ...entries.filter((b) => b.status === 'locked').sort((a, b) => opens(a) - opens(b))]
}
