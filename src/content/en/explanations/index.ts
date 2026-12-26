import type { ExplanationRow } from '../../types.ts'
import { a1_01 } from './a1-01.ts'
import type { Explanations } from './helpers.ts'
import { EXAMPLE_IPA } from './ipa.ts'

/** The example with its IPA in both accents. */
const withIpa = ([shown, pt]: ExplanationRow): ExplanationRow => [shown, pt, ...(EXAMPLE_IPA[shown.replaceAll('**', '')] ?? [])]

/** The "💬 Explicação" of each English card, by sense id. */
export const EXPLANATIONS: Explanations = { ...a1_01 }

for (const explanation of Object.values(EXPLANATIONS)) {
  explanation.blocks = explanation.blocks.map((b) => ({ ...b, rows: b.rows.map(withIpa) }))
}
