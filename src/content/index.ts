import { withNumberAccepted } from '../study/number.ts'
import { isEnglish } from '../language.ts'
import { courseInUse } from './course.ts'
import type { City, Pack, Phase, Sense, WildcardChallenge } from './types.ts'

// Only the course being studied is served: its route, packs and trails (src/language.ts). It is
// loaded before this module runs: by main.tsx in the app, by src/testSetup.ts in the tests.
const course = courseInUse()
export const { phases, cities, packs, wildcards } = course

/** Packs out for everyone (not `devOnly`): what the 💎/💯 totals and the content counts read. */
export const releasedPacks = packs.filter((p) => !p.devOnly)

/** The cities of one leg (same level), in order: the last one is the border. */
export const legOf = (city: City, route: City[] = cities) => route.filter((c) => c.cefr === city.cefr)

/** Every card of a city: its words, then its everyday phrases, then its mini-dialogues. */
export function phaseCards(phase: Phase): Sense[] {
  return [...phase.senses, ...(phase.phrases ?? []), ...(phase.dialogues ?? [])]
}

// Each card's extra sentences (it shows a different one each time it comes back).
for (const phase of phases) {
  for (const s of phase.senses) {
    const extra = course.extraExamples[s.id]
    if (extra) s.examples = [...s.examples, ...extra]
  }
}

const senseById = new Map<string, Sense>()
const phaseBySense = new Map<string, Phase>()
/** The cities of the other English trip (language.ts); empty when it isn't loaded. */
export const otherTripPhases: Phase[] = course.otherTrip?.phases ?? []
export const otherTripCities: City[] = course.otherTrip?.cities ?? []
/** The words only the other trip has: they come back in the reviews, and stay out of this trip's new words. */
for (const phase of otherTripPhases) {
  for (const s of phaseCards(phase)) {
    s.examples = [...s.examples, ...(course.otherTrip?.extraExamples[s.id] ?? [])]
    senseById.set(s.id, s)
    phaseBySense.set(s.id, phase)
  }
}
// A word both trips have is the one of the trip in use, with its city and sentences.
for (const phase of phases) {
  for (const s of phaseCards(phase)) {
    senseById.set(s.id, s)
    phaseBySense.set(s.id, phase)
  }
}
// Shop packs: their words are studied and reviewed like any other, but they are not on the route.
const packBySense = new Map<string, Pack>()
for (const pack of packs) {
  for (const s of pack.senses) {
    senseById.set(s.id, s)
    packBySense.set(s.id, pack)
  }
}
// The words only the other trip's version of a pack has: studied over there, they come back here too.
for (const pack of course.otherTrip?.packs ?? []) {
  for (const s of pack.senses.filter((x) => !senseById.has(x.id))) {
    senseById.set(s.id, s)
    packBySense.set(s.id, packs.find((p) => p.id === pack.id) ?? pack)
  }
}

// 🃏 Palavras-coringa (Autoescola): studied and reviewed like pack words, off the route.
// The verb's senses that live on the route or in a pack join the challenge (same card) and get
// the trail's three sentences on top of their own.
const wildcardBySense = new Map<string, WildcardChallenge>()
for (const challenge of wildcards) {
  const shared = challenge.fromRoute.map(({ id, examples }) => {
    const s = senseById.get(id)
    if (!s) throw new Error(`Palavras-coringa: ${id} is not on the route or in a pack`)
    s.examples = [...s.examples, ...examples]
    return s
  })
  challenge.senses = [...shared, ...challenge.senses]
  for (const s of challenge.senses) {
    senseById.set(s.id, s)
    wildcardBySense.set(s.id, challenge)
  }
}

for (const [id, explanation] of Object.entries(course.explanations ?? {})) {
  const s = senseById.get(id)
  if (!s) throw new Error(`Explicação: ${id} is not a card`)
  s.explanation = explanation
}
// The words that only the other trip has keep theirs, when they come up in the reviews here.
for (const [id, explanation] of Object.entries(course.otherTrip?.explanations ?? {})) {
  const s = senseById.get(id)
  if (s && !s.explanation) s.explanation = explanation
}

/** The Palavras-coringa challenge a sense belongs to, if any. */
export function getWildcardOfSense(id: string): WildcardChallenge | undefined {
  return wildcardBySense.get(id)
}

export function getPackOfSense(id: string): Pack | undefined {
  return packBySense.get(id)
}

export function getSense(id: string): Sense | undefined {
  return senseById.get(id)
}

export function getPhaseOfSense(id: string): Phase | undefined {
  return phaseBySense.get(id)
}

export function allSenses(): Sense[] {
  return [...senseById.values()]
}

// A plural answer that the sentence doesn't force ("with my ____") also accepts the singular.
for (const s of senseById.values()) {
  if (s.pos === 'noun' && isEnglish) s.examples = s.examples.map((e) => withNumberAccepted(s.lemma, e, s.topics.includes('food')))
}

const sensesByLemma = new Map<string, Sense[]>()
for (const s of senseById.values()) {
  const key = s.lemma.toLowerCase()
  sensesByLemma.set(key, [...(sensesByLemma.get(key) ?? []), s])
}

/** Senses of the app's own content for a lemma (e.g. "charge" → its route senses). */
export function getSensesByLemma(lemma: string): Sense[] {
  return sensesByLemma.get(lemma.toLowerCase()) ?? []
}

/** Only the route's senses for a lemma (shop-pack words are left out until bought). */
export function getRouteSensesByLemma(lemma: string): Sense[] {
  return getSensesByLemma(lemma).filter((s) => phaseBySense.has(s.id))
}
