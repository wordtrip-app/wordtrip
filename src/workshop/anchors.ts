import type { Sense } from '../content/types.ts'
import type { Mnemonic } from '../db/db.ts'
import { plain } from '../favorites/favorites.ts'

// "⚓ Minhas âncoras": every anchor the learner wrote in the Oficina, to read, edit or delete.

export interface AnchorRow { sense: Sense; anchor: Mnemonic }

/** The anchors with their words, alphabetical by the English word; unknown ids are left out. */
export function anchorRows(anchors: Mnemonic[], senseOf: (id: string) => Sense | undefined): AnchorRow[] {
  return anchors
    .map((anchor) => ({ anchor, sense: senseOf(anchor.senseId) }))
    .filter((r): r is AnchorRow => !!r.sense)
    .sort((a, b) => a.sense.lemma.localeCompare(b.sense.lemma, 'en') || a.sense.id.localeCompare(b.sense.id))
}

/** Search in the English word, its translation or the anchor itself (accents and case ignored). */
export function filterAnchors(rows: AnchorRow[], query: string): AnchorRow[] {
  const q = plain(query)
  if (!q) return rows
  return rows.filter((r) => [r.sense.lemma, r.sense.translationPt ?? '', r.anchor.text].some((t) => plain(t).includes(q)))
}
