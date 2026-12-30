import { getSense } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { meaningGiveaway, sentenceGivesAway } from './giveaway.ts'
import { CUSTOM_FIELDS, customize, onThisTrip, type CustomFields, type Customization } from './bodyshop.ts'

// The learner's 🖌 Funilaria changes, laid over the app's cards in memory. Every screen reads the
// cards from the content (getSense and friends), so the personalized card shows up everywhere:
// study, Revisões, free training and the tests (examVersionOf). The app's own fields stay here, for
// "restore the original", for the placement test and for what has to match a friend's app (the duel).

const originals = new Map<string, CustomFields>()

const fieldsOf = (sense: Sense) => Object.fromEntries(CUSTOM_FIELDS.map((f) => [f, sense[f]])) as CustomFields

/** Puts the learner's changes on the cards (and the app's version back on cards no longer changed). */
export function applyCustomizations(rows: Customization[]) {
  const byId = new Map(rows.map((r) => [r.senseId, onThisTrip(r)]))
  for (const [id, fields] of originals) {
    if (byId.has(id)) continue
    const sense = getSense(id)
    if (sense) Object.assign(sense, fields)
    originals.delete(id)
  }
  for (const row of byId.values()) {
    const sense = getSense(row.senseId)
    if (!sense) continue
    if (!originals.has(sense.id)) originals.set(sense.id, fieldsOf(sense))
    Object.assign(sense, customize({ ...sense, ...originals.get(sense.id)! }, row))
  }
}

/** The card as the app ships it, without the learner's changes. */
export function originalOf(sense: Sense): Sense {
  const fields = originals.get(sense.id)
  return fields ? { ...sense, ...fields } : sense
}

/**
 * The card as a test asks it: the learner's version, except the parts that would show the answer
 * (cards personalized before saving checked it): there the app's version comes back.
 */
export function examVersionOf(sense: Sense): Sense {
  const original = originalOf(sense)
  if (original === sense) return sense
  const meaning = meaningGiveaway(original, sense) ? { definition: original.definition, definitionPt: original.definitionPt } : {}
  const examples = sense.examples.filter((e) => !e.own || !sentenceGivesAway(sense.lemma, e))
  return { ...sense, ...meaning, examples: examples.length ? examples : original.examples }
}
