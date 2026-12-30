import type { GapSentence, Sense } from '../content/types.ts'
import { VERB_FORMS } from '../content/en/verbForms.ts'
import { makeSession, variants, type GrammarQuestion, type GrammarTopic } from '../grammar/exercises.ts'
import type { RuleTopic } from '../grammar/rules.ts'
import { COURSE_FORMS } from '../study/courseForms.ts'
import { formSlot } from '../study/examples.ts'
import { ERROR_KINDS, topicOfMistake, type ErrorKind } from '../study/errorKind.ts'
import { contrasts, fitsKind, NEEDS_TRANSLATION, slotFor, whyThisForm } from './formContrast.ts'

// "Treinar com as suas frases" (Oficina → 🩺 Reforço sob medida): a training round built from the
// sentences of the cards where the learner keeps making the same form mistake. A few come exactly
// as on the card (📌); the others are variations of them. For the present simple (-s of the 3rd
// person, and the -s where it doesn't go) the variations change who does the action ("She goes" →
// "My brother goes" / "I go"), and add the negative ("She doesn't go") and the question ("Does she
// go?"), so the form always follows from the sentence and is never ambiguous. Other kinds use the
// card sentences as they are. Any room left is filled with the usual generated sentences.
//
// Half of the round asks for the form the learner keeps missing and half for the other forms of the
// same cards ("Every child…" among "Three children…"), shuffled: knowing that all ten are plurals
// would train the spelling only, not reading the sentence to find out which form it needs.

/** Questions in a round. */
export const OWN_ROUND = 10
/** Questions in the form the learner keeps missing; the rest of the round asks for the other forms. */
export const OWN_MISSED = 5
/** Card sentences shown as they are in each half, when the kind also has variations. */
export const OWN_ORIGINALS = 3
/** Most times one card sentence (itself or its variations) shows up in a round. */
export const OWN_PER_SENTENCE = 2
/** Card sentences needed to offer the button. */
export const OWN_MIN = 3

type Rng = () => number

/** In Spanish and French: a verb, or an expression that starts with one (echar de menos, faire peur). */
const isCourseVerb = (lemma: string) => !!COURSE_FORMS && (COURSE_FORMS.isVerb(lemma) || COURSE_FORMS.isVerb(lemma.split(' ')[0]))

/** A question of this round (its `source` and `origin` say where it came from). */
export type OwnQuestion = GrammarQuestion

/** The kinds whose sentences get variations (the present simple). */
const VARIED: ErrorKind[] = ['third-person', 'extra-s']

/** The card answers that train a kind: the same form that was missed (in Spanish and French, a form of the same topic). */
function trains(kind: ErrorKind, lemma: string, answer: string, topic?: string): boolean {
  if (kind === 'conjugation') return isCourseVerb(lemma) && topicOfMistake(kind, lemma, answer) === topic
  // "gender": only a form that shows it (mucha, not mucho) is worth typing.
  if (kind === 'agreement') return !isCourseVerb(lemma) && formSlot(lemma, answer) !== null && topicOfMistake(kind, lemma, answer) === topic
  const slot = slotFor(kind, lemma, answer)
  switch (kind) {
    case 'third-person': return slot === 'thirdPerson'
    case 'past': case 'irregular-past': return slot === 'past'
    case 'participle': return slot === 'pastParticiple'
    case 'ing': return slot === 'ing'
    case 'plural': return slot === 'plural'
    case 'extra-s': case 'singular': case 'base-form': return answer.toLowerCase() === lemma
    default: return false
  }
}

interface Subject { en: string; third: boolean; pronoun: string }

/** People who can do anything a person does: the subjects a sentence can be switched to. */
const SWAP_SUBJECTS: Subject[] = [
  { en: 'He', third: true, pronoun: 'he' }, { en: 'She', third: true, pronoun: 'she' },
  { en: 'My brother', third: true, pronoun: 'he' }, { en: 'My friend', third: true, pronoun: 'he' },
  { en: 'I', third: false, pronoun: 'I' }, { en: 'You', third: false, pronoun: 'you' },
  { en: 'We', third: false, pronoun: 'we' }, { en: 'They', third: false, pronoun: 'they' },
  { en: 'My parents', third: false, pronoun: 'they' },
]

/** Subjects a card sentence may start with, as people (not "It" or "The bus", which can't become "I"). */
const START = /^(He|She|I|You|We|They|My (?:mom|dad|mother|father|brother|sister|friend|son|daughter|wife|husband|boss|grandma|grandpa|parents|friends|kids|children))( (?:usually|often|always|never|sometimes|also|really|still|rarely))? ____ (.+)$/

/** Words that tie the rest of the sentence to who does the action: the sentence keeps its subject. */
const TIED = /\b(his|her|hers|him|himself|herself|he|she|my|me|myself|our|us|ourselves|their|them|themselves|your|yourself|mine|ours|yours|theirs)\b/i

/** "and reads", "or watches": another verb of the same person later in the sentence. */
const COORDINATED = /\b(and|or|but|then)\s+(?:\w+ly\s+)?\w+(?:s|es)\b/

const THIRD_START = new Set(['He', 'She', 'My mom', 'My dad', 'My mother', 'My father', 'My brother', 'My sister', 'My friend', 'My son', 'My daughter', 'My wife', 'My husband', 'My boss', 'My grandma', 'My grandpa'])

const pronounOf = (subject: string) => (['He', 'She', 'I', 'You', 'We', 'They'].includes(subject) ? (subject === 'I' ? 'I' : subject.toLowerCase())
  : /parents|friends|kids|children/.test(subject) ? 'they' : /mom|mother|sister|daughter|wife|grandma/.test(subject) ? 'she' : 'he')
const lower = (subject: string) => (subject === 'I' ? 'I' : subject.charAt(0).toLowerCase() + subject.slice(1))

/** The rule shown after a variation: why this form. */
function ruleFor(subject: string, third: boolean, kind: 'plain' | 'negative' | 'question'): string {
  const who = ['He', 'She', 'I', 'You', 'We', 'They'].includes(subject) ? '' : `${subject} = ${pronounOf(subject)}: `
  if (kind === 'negative') return `Depois de ${third ? "doesn't" : "don't"}, o verbo fica sem -s.`
  if (kind === 'question') return `Na pergunta com ${third ? 'does' : 'do'}, o verbo fica sem -s.`
  const rule = third ? 'com he, she, it, o verbo ganha -s.' : 'com I, you, we, they, o verbo fica sem -s.'
  return who ? `${who}${rule}` : rule.charAt(0).toUpperCase() + rule.slice(1)
}

/**
 * Variations of a present simple card sentence ("She ____ to the gym every morning."): other
 * people, the negative and the question. None when the sentence doesn't start with a person
 * right before the blank, or when the rest refers back to that person ("her teeth").
 */
export function presentVariations(example: GapSentence, lemma: string, gloss = '', topic: GrammarTopic | RuleTopic = 'present-simple'): OwnQuestion[] {
  const forms = VERB_FORMS[lemma]
  const match = START.exec(example.text)
  // "be" and "have got" make their negative and question another way.
  if (!forms || lemma === 'be' || lemma.includes('got') || !match) return []
  const [, subject, adverbPart = '', rest] = match
  // A second verb tied to the same person ("sits by the window and reads") would need to change too.
  if (COORDINATED.test(rest)) return []
  const third = variants(forms.thirdPerson)[0]
  const isThird = THIRD_START.has(subject)
  // The card answer must be the form this subject asks for.
  if (example.answer.toLowerCase() !== (isThird ? third : lemma)) return []
  const adverb = adverbPart.trim()
  const origin = { full: example.text.replace('____', example.answer), pt: example.pt }
  const make = (text: string, answer: string, note: string): OwnQuestion => ({
    topic, choiceOnly: false, text, hint: gloss ? `(${lemma} = ${gloss})` : '', answer, accepted: [answer], options: [answer],
    full: text.replace('____', answer), translation: '', note, source: 'variation', origin,
  })
  const out: OwnQuestion[] = []
  if (!TIED.test(rest)) {
    for (const s of SWAP_SUBJECTS) {
      if (s.en === subject) continue
      out.push(make(`${s.en}${adverb ? ` ${adverb}` : ''} ____ ${rest}`, s.third ? third : lemma, ruleFor(s.en, s.third, 'plain')))
    }
  }
  // One sentence only (no "… . Then …"), so the negative and the question stay one clause.
  if (!/[.!?] /.test(rest) && /[.!]$/.test(rest) && (!adverb || adverb === 'usually' || adverb === 'often' || adverb === 'always' || adverb === 'sometimes' || adverb === 'also' || adverb === 'really')) {
    const body = rest.slice(0, -1)
    const aux = isThird ? "doesn't" : "don't"
    out.push(make(`${subject} ${aux} ____ ${body}.`, lemma, ruleFor(subject, isThird, 'negative')))
    out.push(make(`${isThird ? 'Does' : 'Do'} ${lower(subject)}${adverb ? ` ${adverb}` : ''} ____ ${body}?`, lemma, ruleFor(subject, isThird, 'question')))
  }
  return out
}

/** A card sentence as it is, typed like the rest of the round. */
function original(example: GapSentence, sense: Pick<Sense, 'lemma' | 'translationPt'>, topic: GrammarTopic | RuleTopic, kind: ErrorKind): OwnQuestion {
  const answers = [example.answer, ...(example.accepted ?? [])]
  return {
    topic, choiceOnly: false, text: example.text, hint: `(${sense.lemma} = ${sense.translationPt})`, answer: example.answer,
    accepted: answers, options: answers, full: example.text.replace('____', example.answer), translation: example.pt ?? '',
    translationFirst: NEEDS_TRANSLATION.includes(kind), source: 'original', ...whyThisForm(kind, sense.lemma.toLowerCase(), example),
  }
}

/** The card sentences that train a kind, from the senses most missed first. */
export function ownSentences(kind: ErrorKind, senseIds: string[], senses: Map<string, Sense>, topic = ERROR_KINDS[kind].topic): { sense: Sense; example: GapSentence }[] {
  const out: { sense: Sense; example: GapSentence }[] = []
  for (const id of senseIds) {
    const sense = senses.get(id)
    if (!sense || !fitsKind(kind, sense.pos)) continue
    for (const example of sense.examples) if (example.text.includes('____') && trains(kind, sense.lemma.toLowerCase(), example.answer, topic)) out.push({ sense, example })
  }
  return out
}

/** The senses with mistakes of this kind, most mistakes first (ties: the latest first). */
export function missedSenses(kind: ErrorKind, misses: { senseId: string; kind?: ErrorKind; at: Date }[]): string[] {
  const count = new Map<string, { n: number; last: number }>()
  for (const m of misses) {
    if (m.kind !== kind || !m.senseId) continue
    const c = count.get(m.senseId) ?? { n: 0, last: 0 }
    count.set(m.senseId, { n: c.n + 1, last: Math.max(c.last, m.at.getTime()) })
  }
  return [...count.entries()].sort((a, b) => b[1].n - a[1].n || b[1].last - a[1].last).map(([id]) => id)
}

function shuffle<T>(rng: Rng, items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Takes from the lists in turns, one each, while `take` accepts and there is room. */
function inTurns<T>(lists: T[][], room: () => boolean, take: (item: T) => boolean) {
  const left = lists.map((l) => [...l])
  while (room() && left.some((l) => l.length)) {
    for (const list of left) {
      while (room() && list.length) if (take(list.shift()!)) break
    }
  }
}

/**
 * The round, shuffled: 5 questions in the missed form and 5 in the other forms of the same cards.
 * Each half starts with card sentences as they are and, in the present simple, goes on with
 * variations (each card sentence at most twice in all). Room left goes to generated sentences.
 */
export function ownRound(kind: ErrorKind, sentences: { sense: Sense; example: GapSentence }[], rng: Rng = Math.random, topicId = ERROR_KINDS[kind].topic): OwnQuestion[] {
  const topic = topicId as GrammarTopic | RuleTopic
  const varied = VARIED.includes(kind)
  const seen = new Set<string>()
  const missed = sentences.filter(({ example }) => !seen.has(example.text) && seen.add(example.text))
  // Most missed cards first, one sentence of each at a time.
  const others = [...new Set(missed.map((m) => m.sense))].map((sense) => shuffle(rng, sense.examples
    .filter((e) => e.text.includes('____') && !seen.has(e.text) && !trains(kind, sense.lemma.toLowerCase(), e.answer, topicId) && contrasts(kind, sense.lemma.toLowerCase(), e.answer))
    .map((example) => ({ sense, example }))))

  const used = new Map<GapSentence, number>()
  const texts = new Set<string>()
  const halves: { missed: OwnQuestion[]; other: OwnQuestion[] } = { missed: [], other: [] }
  const add = (half: OwnQuestion[], q: OwnQuestion, from: GapSentence) => {
    if (texts.has(q.text) || (used.get(from) ?? 0) >= OWN_PER_SENTENCE) return false
    texts.add(q.text)
    used.set(from, (used.get(from) ?? 0) + 1)
    half.push(q)
    return true
  }
  const originals = (half: OwnQuestion[], lists: { sense: Sense; example: GapSentence }[][], max: number) =>
    inTurns(lists, () => half.length < max, ({ sense, example }) => add(half, original(example, sense, topic, kind), example))
  originals(halves.missed, [missed], varied ? OWN_ORIGINALS : OWN_MISSED)
  originals(halves.other, others, varied ? OWN_ORIGINALS : OWN_ROUND - OWN_MISSED)

  if (varied) {
    const pools = [...missed, ...others.flat()].map(({ sense, example }) => {
      const lemma = sense.lemma.toLowerCase()
      return shuffle(rng, presentVariations(example, lemma, sense.translationPt, topic)).map((q) => ({ q, example, isMissed: trains(kind, lemma, q.answer, topicId) }))
    })
    for (const [half, isMissed, size] of [[halves.missed, true, OWN_MISSED], [halves.other, false, OWN_ROUND - OWN_MISSED]] as const)
      inTurns(pools.map((p) => p.filter((v) => v.isMissed === isMissed)), () => half.length < size, ({ q, example }) => add(half, q, example))
  }
  const round = [...halves.missed, ...halves.other]
  if (round.length < OWN_ROUND) round.push(...makeSession([varied ? 'present-simple' : topic], OWN_ROUND, rng).filter((q) => !texts.has(q.text)).slice(0, OWN_ROUND - round.length))
  return shuffle(rng, round)
}

const DAY = 24 * 60 * 60 * 1000
/** Days of mistakes looked at first; with too few sentences there, all of them. */
export const OWN_WINDOW = 30

/**
 * The card sentences for a kind from the wrong answers (lessons and tests: test mistakes are
 * logged as reviews too), the last 30 days first. `words` are the missed answers, for the preview.
 */
export function ownSentencesFor(
  kind: ErrorKind,
  reviews: { senseId: string; at: Date; correct: boolean; errorKind?: ErrorKind }[],
  senses: Map<string, Sense>,
  now: Date,
  topic = ERROR_KINDS[kind].topic,
): { sentences: { sense: Sense; example: GapSentence }[]; words: string[] } {
  const wrong = reviews.filter((r) => !r.correct && r.errorKind === kind)
  const recent = wrong.filter((r) => r.at.getTime() >= now.getTime() - OWN_WINDOW * DAY)
  let sentences = ownSentences(kind, missedSenses(kind, recent.map((r) => ({ ...r, kind: r.errorKind }))), senses, topic)
  if (sentences.length < OWN_MIN) sentences = ownSentences(kind, missedSenses(kind, wrong.map((r) => ({ ...r, kind: r.errorKind }))), senses, topic)
  const words = [...new Set(sentences.map((s) => s.example.answer))]
  return { sentences, words }
}
