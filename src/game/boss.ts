import { withoutReleases } from './released.ts'
import { examVersionOf, originalOf } from '../bodyshop/overlay.ts'
import type { City, Dialogue, DialogueTurn, Passage, Phase, Sense } from '../content/types.ts'
import { byLanguage, byTrip } from '../language.ts'
import { referenceOptions } from '../study/passage.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'
import { customsId } from './customs.ts'

// Boss battles. Each city has a boss: written questions with no translation and no hint, and from B1
// on a second round, a conversation.
// The leg's last city has a boss like any other; the test of the whole leg is the customs (customs.ts).
// Kept free of the database so it is easy to test.

export const CITY_BOSS_QUESTIONS = 20
/** B1 on, the boss has two rounds worth half of the score each: written questions, then a conversation. */
export const ROUND_ONE_QUESTIONS = 14
/** Share of right answers needed to win. */
export const BOSS_PASS_SHARE = 0.7
/** Tries in a row before the boss asks for a break. */
export const BOSS_TRIES_IN_A_ROW = 2
/** After using up the tries in a row, the boss can be faced again after this many hours. */
export const BOSS_RETRY_HOURS = 24

/** Visual motorhome upgrades, one per customs passed (A1, A2, B1, B2). */
const ENGLISH_UPGRADES = [
  { icon: '⛺', name: 'Barraca no teto', text: 'Agora dá para acampar em qualquer canto da América do Sul.' },
  { icon: '🚲', name: 'Suporte de bicicletas', text: 'Para passear pela América Central, o México e os EUA.' },
  { icon: '☀️', name: 'Placas solares', text: 'Energia limpa para o Canadá, o Alasca e a chegada a Nova York.' },
  { icon: '✨', name: 'Pintura nova', text: 'Pronto para chegar em grande estilo a Nova York.' },
]

const BRITISH_UPGRADE_TEXTS = [
  'Agora dá para acampar em qualquer canto, de Belize à Austrália.',
  'Para passear pela Ásia e pela África.',
  'Energia limpa até nos dias nublados da Irlanda e do Reino Unido.',
  'Pronto para chegar em grande estilo a Londres.',
]

/** The same upgrades, with the roads of the Spanish trip. */
const SPANISH_UPGRADE_TEXTS = [
  'Agora dá para acampar em qualquer canto dos Andes.',
  'Para passear pelo Equador, pelo Caribe e pelo México.',
  'Energia limpa para rodar a Espanha inteira.',
  'Pronto para entrar em grande estilo em Toledo.',
]

const FRENCH_UPGRADE_TEXTS = [
  'Agora dá para acampar em qualquer praia do Caribe.',
  'Para passear pelo Canadá, pela África e pelas ilhas do Índico.',
  'Energia limpa para rodar a Europa inteira.',
  'Pronto para entrar em grande estilo em Paris.',
]

const ITALIAN_UPGRADE_TEXTS = [
  'Agora dá para acampar em qualquer canto da Argentina, do Chile e da Austrália.',
  'Para passear do Mar Vermelho à Suíça italiana.',
  'Energia limpa para rodar a Itália inteira.',
  'Pronto para entrar em grande estilo no Coliseu.',
]

export const MOTORHOME_UPGRADES = byLanguage({
  en: byTrip(ENGLISH_UPGRADES, ENGLISH_UPGRADES.map((u, i) => ({ ...u, text: BRITISH_UPGRADE_TEXTS[i] }))),
  es: ENGLISH_UPGRADES.map((u, i) => ({ ...u, text: SPANISH_UPGRADE_TEXTS[i] })),
  fr: ENGLISH_UPGRADES.map((u, i) => ({ ...u, text: FRENCH_UPGRADE_TEXTS[i] })),
  it: ENGLISH_UPGRADES.map((u, i) => ({ ...u, text: ITALIAN_UPGRADE_TEXTS[i] })),
})

export interface BossQuestion {
  sense: Sense
  /** The example sentence with its blank (`____`). */
  sentence: string
  answer: string
  /** Other answers that also fit the blank. */
  accepted: string[]
  /** Portuguese translation of the full sentence, shown after answering. */
  pt?: string
  /** Bible packs: the passage, without its reference; every blank and the reference must be right. */
  passage?: Passage
  /** Bible packs: the 4 references to choose from (the right one among them). */
  references?: string[]
}


/** Words the boss asks about: the city's words already studied. */
export function bossPool(city: City, phases: Phase[], cards: Pick<StudyCard, 'senseId'>[]): Sense[] {
  const studied = new Set(cards.map((c) => c.senseId))
  return phases.filter((p) => p.id === city.phaseId).flatMap((p) => p.senses).filter((s) => studied.has(s.id))
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Picks `count` different words and, for each, one of its example sentences at random. A card
 * personalized in the 🖌 Funilaria is asked with the learner's version, when it doesn't show the answer.
 */
export function makeBossQuestions(pool: Sense[], count: number, rng: () => number = Math.random): BossQuestion[] {
  // Bible packs: the wrong references come from the other passages asked about.
  const references = pool.flatMap((s) => (s.passage ? [s.passage.reference] : []))
  return shuffle(pool.map(examVersionOf).filter((s) => s.examples.length > 0), rng)
    .slice(0, count)
    .map((sense) => {
      const example = sense.examples[Math.floor(rng() * sense.examples.length)]
      const question: BossQuestion = { sense, sentence: example.text, answer: example.answer, accepted: example.accepted ?? [], pt: example.pt }
      if (!sense.passage) return question
      return { ...question, passage: sense.passage, references: referenceOptions(sense.passage.reference, references, rng) }
    })
}

/**
 * When the boss can be faced again. Losses come in rounds of BOSS_TRIES_IN_A_ROW tries: after
 * the first loss of a round the rematch is right away; after the last one it opens 24 h later.
 * Null once the boss was beaten (a city released by a placement test was not).
 */
export function nextTryAt(phaseId: string, attempts: BossAttempt[], now: Date): Date | null {
  const mine = withoutReleases(attempts).filter((a) => a.phaseId === phaseId)
  if (mine.some((a) => a.passed)) return null
  const last = mine.reduce<BossAttempt | undefined>((latest, a) => (!latest || a.at > latest.at ? a : latest), undefined)
  if (!last || mine.length % BOSS_TRIES_IN_A_ROW !== 0) return now
  const retry = new Date(last.at.getTime() + BOSS_RETRY_HOURS * 3600_000)
  return retry > now ? retry : now
}

/** Customs passed so far, which is how many motorhome upgrades the traveler has. */
export function upgradesEarned(legs: City[][], attempts: BossAttempt[]) {
  const beaten = new Set(attempts.filter((a) => a.passed).map((a) => a.phaseId))
  const crossed = legs.filter((leg) => leg.length > 0 && beaten.has(customsId(leg[0].cefr))).length
  return MOTORHOME_UPGRADES.slice(0, crossed)
}

/**
 * B1 on, the boss is a conversation: the words of the city behind the lines the traveler missed,
 * so they come back for review like the words a written boss catches.
 */
export function sensesForMissedLines(phase: Phase, missed: DialogueTurn[]): Sense[] {
  const found = new Map<string, Sense>()
  for (const t of missed) {
    const sense = senseOfLine(phase, t)
    if (sense) found.set(sense.id, sense)
  }
  return [...found.values()]
}

/**
 * The city word (or phrase) a line's blank practices, if any. When several share the written form
 * (Italian "influenza" is a noun and a form of "influenzare"), it is the one whose example has the
 * most words in common around the blank, since the lines repeat the sentences of the lesson.
 */
export function senseOfLine(phase: Phase, t: DialogueTurn): Sense | undefined {
  const answer = t.answer?.toLowerCase()
  if (!answer) return undefined
  const words = [...phase.senses, ...(phase.phrases ?? [])].map(originalOf)
  const sameForm = words.filter((s) => s.lemma.toLowerCase() === answer || s.examples.some((e) => e.answer.toLowerCase() === answer))
  if (sameForm.length < 2) return sameForm[0]
  const closeness = (s: Sense) =>
    Math.max(-1, ...s.examples.filter((e) => e.answer.toLowerCase() === answer).map((e) => sharedAroundBlank(t.text, e.text)))
  return sameForm.reduce((best, s) => (closeness(s) > closeness(best) ? s : best))
}

/** How many words in a row two sentences share on each side of their blanks (`____`). */
function sharedAroundBlank(a: string, b: string): number {
  const sides = (text: string) => {
    const [before, after = ''] = text.toLowerCase().split('____').map((side) => side.match(/[\p{L}\p{M}\d'’-]+/gu) ?? [])
    return [[...before].reverse(), [...after]]
  }
  const sidesOfB = sides(b)
  return sides(a).reduce((sum, side, i) => {
    const firstDifferent = side.findIndex((word, j) => word !== sidesOfB[i][j])
    return sum + (firstDifferent < 0 ? side.length : firstDifferent)
  }, 0)
}

/**
 * The index of the next boss conversation: at random among the ones not played yet. After all of
 * them, a new turn starts, never with the one just played.
 */
export function pickBossTalk(phase: Phase, attempts: BossAttempt[] = [], rng: () => number = Math.random): number {
  const count = phase.bossTalks?.length ?? 0
  let played = new Set<number>()
  for (const { talk } of triesOf(phase.id, attempts)) {
    if (talk === undefined || talk >= count) continue
    played.add(talk)
    if (played.size === count) played = new Set([talk])
  }
  const all = Array.from({ length: count }, (_, i) => i)
  const left = all.filter((i) => !played.has(i))
  const from = left.length ? left : all
  return from[Math.floor(rng() * from.length)] ?? 0
}

/** The tries of a test, oldest first. */
const triesOf = (id: string, attempts: BossAttempt[]) => attempts.filter((a) => a.phaseId === id).sort((a, b) => a.at.getTime() - b.at.getTime())

/** The city words a conversation asks for. */
export const talkSenseIds = (phase: Phase, talk: Dialogue): string[] => [
  ...new Set(talk.turns.filter((t) => t.speaker === 'you').flatMap((t) => senseOfLine(phase, t)?.id ?? [])),
]

/**
 * The words of Round 1 (B1 on): the ones the drawn conversation doesn't ask come first and, among
 * them, the ones that came up the fewest times in earlier tries. So a few tries go through the city.
 */
export function roundOneWords(pool: Sense[], inTalk: string[], phaseId: string, attempts: BossAttempt[], rng: () => number = Math.random): Sense[] {
  const talked = new Set(inTalk)
  const asked = new Map<string, number>()
  for (const a of triesOf(phaseId, attempts)) for (const id of a.senseIds ?? []) asked.set(id, (asked.get(id) ?? 0) + 1)
  const order = (s: Sense) => (talked.has(s.id) ? 1000 : 0) + (asked.get(s.id) ?? 0)
  return shuffle(pool, rng).sort((a, b) => order(a) - order(b)).slice(0, ROUND_ONE_QUESTIONS)
}

/**
 * The boss only asks to type words the traveler has already studied: a blank whose city word has
 * no card yet becomes multiple choice.
 */
export function choiceForUnstudied(phase: Phase, talk: Dialogue, studied: Set<string>): Dialogue {
  return {
    ...talk,
    turns: talk.turns.map((t) => {
      const sense = senseOfLine(phase, t)
      return sense && !studied.has(sense.id) ? { ...t, choiceOnly: true } : t
    }),
  }
}
