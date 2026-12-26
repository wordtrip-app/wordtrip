import type { Explanation, ExplanationBlock, ExplanationRow } from '../../types.ts'

// The "💬 Explicação" of the English cards, kept apart from the cards and joined by sense id
// (docs/08). The IPA of the examples comes from ipa.ts.

export type Explanations = Record<string, Explanation>

/** The one block of examples: a title, a short text and `['depend **on** the weather', 'depender do tempo']`. */
export const block = (title: string, text: string, rows: ExplanationRow[]): ExplanationBlock => ({ title, text, rows })

/** One idea and, only where Portuguese speakers slip, one block of examples. */
export const why = (lead: string, only?: ExplanationBlock): Explanation => ({ lead, blocks: only ? [only] : [] })
