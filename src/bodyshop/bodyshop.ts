import { TRIP, type Trip } from '../language.ts'
import type { GapSentence, Sense, VerbForms } from '../content/types.ts'
import type { DictPos, DictSense } from '../dictionary/dictionary.ts'
import { makeGap, POS_FROM_DICT } from '../explorer/explorer.ts'
import { meaningGiveaway } from './giveaway.ts'
import { gapOf, type SkeletonSentence } from '../explorer/skeleton.ts'
import { withNumberAccepted } from '../study/number.ts'
import { whoAmICardOf } from '../whoami/picture.ts'

// 🖌 Funilaria: the learner personalizes an app card (sentences, meaning, translation, more
// about the word). The app's content never changes: the learner's version is a layer on top of
// it, field by field, so a later fix to a field they didn't touch still reaches them, and every
// field can go back to the original. Pure helpers, no React and no database.

/** The learner's own sentences, on top of the app's ones. */
export const MAX_OWN_SENTENCES = 2

/** A sentence written (or picked) by the learner: `text` has the blank as `____`. */
export interface OwnSentence {
  text: string
  answer: string
  pt?: string
}

/** What the learner changed on one card. A missing field keeps the app's version. */
export interface Customization {
  senseId: string
  /** When the card went to the Funilaria (🖌 lit). */
  markedAt: Date
  /** Last save of an edit; absent while the card is only marked. */
  editedAt?: Date
  translationPt?: string
  definition?: string
  definitionPt?: string
  /** App sentences the learner rewrote, by their position in the app's list. */
  sentences?: Record<number, OwnSentence>
  /**
   * The two English trips (language.ts) can have different sentences on the same card, so each keeps
   * its own rewrites: `trip` says whose `sentences` are (undefined = 🗽), and the other trip's wait
   * in `otherSentences`. Screens read the row through `onThisTrip`.
   */
  trip?: Trip
  otherSentences?: Record<number, OwnSentence>
  /** The learner's extra sentences (at most MAX_OWN_SENTENCES). */
  extra?: OwnSentence[]
  synonyms?: string[]
  /** An empty string removes the app's antonym. */
  antonym?: string
  forms?: VerbForms
  /** 💾 Salvar rascunho: the edit as it was left, not on the card yet. A save of the card drops it. */
  draft?: { fields: Draft; anchor: string; at: Date }
}

/** The fields a customization can replace. */
export const CUSTOM_FIELDS = ['translationPt', 'definition', 'definitionPt', 'examples', 'synonyms', 'antonym', 'forms'] as const
export type CustomFields = Pick<Sense, (typeof CUSTOM_FIELDS)[number]>

/** Only plain word cards go to the Funilaria (everyday phrases and mini-dialogues have other parts). */
export const canCustomize = (sense: Sense) => !sense.kind

/** The row as the trip in use reads it: its own rewritten sentences in `sentences`. */
export function onThisTrip(c: Customization, trip: Trip = TRIP): Customization {
  if ((c.trip ?? 'us') === trip) return c
  const { sentences, otherSentences, draft: _, ...rest } = c
  return { ...rest, trip, ...(otherSentences ? { sentences: otherSentences } : {}), ...(sentences ? { otherSentences: sentences } : {}) }
}

/** Whether a customization changes anything on the card. */
export function hasChanges(c: Partial<Customization>): boolean {
  return c.translationPt !== undefined || c.definition !== undefined || c.definitionPt !== undefined ||
    Object.keys(c.sentences ?? {}).length > 0 || Object.keys(c.otherSentences ?? {}).length > 0 || (c.extra?.length ?? 0) > 0 ||
    c.synonyms !== undefined || c.antonym !== undefined || c.forms !== undefined
}

function asGap(sense: Sense, s: OwnSentence): GapSentence {
  const gap: GapSentence = { text: s.text, answer: s.answer, own: true, ...(s.pt ? { pt: s.pt } : {}) }
  return sense.pos === 'noun' ? withNumberAccepted(sense.lemma, gap, sense.topics.includes('food')) : gap
}

/** The card's fields with the learner's changes over the app's (original) ones. */
export function customize(original: Sense, c: Customization | undefined): CustomFields {
  const fields: CustomFields = {
    translationPt: original.translationPt,
    definition: original.definition,
    definitionPt: original.definitionPt,
    examples: original.examples,
    synonyms: original.synonyms,
    antonym: original.antonym,
    forms: original.forms,
  }
  if (!c) return fields
  const examples = original.examples.map((e, i) => (c.sentences?.[i] ? asGap(original, c.sentences[i]) : e))
  return {
    translationPt: c.translationPt ?? fields.translationPt,
    definition: c.definition ?? fields.definition,
    definitionPt: c.definitionPt ?? fields.definitionPt,
    examples: [...examples, ...(c.extra ?? []).slice(0, MAX_OWN_SENTENCES).map((s) => asGap(original, s))],
    synonyms: c.synonyms ?? fields.synonyms,
    antonym: c.antonym === undefined ? fields.antonym : c.antonym || undefined,
    forms: c.forms ?? fields.forms,
  }
}

/** A sentence for the ↻ button, with where it came from. */
export interface SuggestedSentence extends OwnSentence {
  from: 'app' | 'dictionary'
}

/**
 * Real sentences for the ↻ button: the app's sentences of other cards that use the word (they
 * come translated), then the WordNet examples of the same part of speech. The card's own
 * sentences and repeated ones are left out. It can bring another meaning of the word: the
 * learner chooses.
 */
export function suggestSentences(sense: Sense, others: Sense[], dictSenses: DictSense[] = []): SuggestedSentence[] {
  const seen = new Set(sense.examples.map((e) => full(e).toLowerCase()))
  const out: SuggestedSentence[] = []
  const add = (text: string, pt: string | undefined, from: SuggestedSentence['from'], otherAnswer?: string) => {
    const key = text.toLowerCase()
    if (seen.has(key)) return
    const gap = makeGap(text, sense.lemma)
    // "left" in a card of the word "left" (esquerda) is another word, not a form of "leave".
    if (!gap || gap.answer.toLowerCase() === otherAnswer) return
    seen.add(key)
    out.push({ text: gap.text, answer: gap.answer, ...(pt ? { pt } : {}), from })
  }
  // Other meanings of the same word first, then any card that uses it.
  const lemma = sense.lemma.toLowerCase()
  const ordered = [...others.filter((o) => o.lemma.toLowerCase() === lemma), ...others.filter((o) => o.lemma.toLowerCase() !== lemma)]
  for (const other of ordered) {
    if (other.id === sense.id || other.kind === 'dialogue') continue
    const sameWord = other.lemma.toLowerCase() === lemma
    for (const e of other.examples) if (!e.own) add(full(e), e.pt, 'app', sameWord ? undefined : e.answer.toLowerCase())
  }
  for (const d of dictSenses) {
    if (d.example && POS_FROM_DICT[d.pos as DictPos] === sense.pos) add(capitalize(d.example), undefined, 'dictionary')
  }
  return out
}

const full = (e: GapSentence) => e.text.replace('____', e.answer)
const capitalize = (s: string) => {
  const t = s.trim()
  const sentence = t[0].toUpperCase() + t.slice(1)
  return /[.!?]$/.test(sentence) ? sentence : `${sentence}.`
}

// ---- The edit screen ---------------------------------------------------------------------------

/** What the edit screen holds: the card as the learner sees it now, every field editable. */
export interface Draft {
  translationPt: string
  definition: string
  definitionPt: string
  /** One per app sentence, in the app's order. */
  sentences: SkeletonSentence[]
  /** The learner's extra sentences (empty ones are dropped on save). */
  extra: SkeletonSentence[]
  /** Comma-separated. */
  synonyms: string
  antonym: string
  forms?: VerbForms
}

const sentenceOf = (e: GapSentence): SkeletonSentence => ({ text: full(e), pt: e.pt ?? '', fixed: e })

/** The draft for a card: the app's card (`original`) with the learner's saved changes on it. */
export function draftOf(original: Sense, c: Customization | undefined): Draft {
  const now = customize(original, c)
  return {
    translationPt: now.translationPt ?? '',
    definition: now.definition,
    definitionPt: now.definitionPt ?? '',
    sentences: now.examples.slice(0, original.examples.length).map(sentenceOf),
    extra: now.examples.slice(original.examples.length).map(sentenceOf),
    synonyms: now.synonyms.join(', '),
    antonym: now.antonym ?? '',
    forms: now.forms,
  }
}

const same = (a: string | undefined, b: string | undefined) => (a ?? '').trim() === (b ?? '').trim()
const ownOf = (g: GapSentence): OwnSentence => ({ text: g.text, answer: g.answer, ...(g.pt ? { pt: g.pt } : {}) })
const listOf = (text: string) => text.split(',').map((w) => w.trim()).filter(Boolean)

/** Whether an app sentence of the draft is the app's one (nothing to restore). */
export function sentenceIsOriginal(original: GapSentence, s: SkeletonSentence, lemma: string): boolean {
  const gap = gapOf(s, lemma)
  return !gap || (gap.text === original.text && gap.answer === original.answer && same(gap.pt, original.pt))
}

/** Turns the draft into what is saved: only the fields that differ from the app's card. */
export function customizationFrom(original: Sense, draft: Draft, base: Pick<Customization, 'senseId' | 'markedAt'>): Customization {
  const c: Customization = { ...base }
  if (!same(draft.translationPt, original.translationPt)) c.translationPt = draft.translationPt.trim()
  if (draft.definition.trim() && !same(draft.definition, original.definition)) c.definition = draft.definition.trim()
  if (!same(draft.definitionPt, original.definitionPt)) c.definitionPt = draft.definitionPt.trim()
  const sentences: Record<number, OwnSentence> = {}
  original.examples.forEach((e, i) => {
    const s = draft.sentences[i]
    const gap = s && gapOf(s, original.lemma)
    if (gap && !sentenceIsOriginal(e, s, original.lemma)) sentences[i] = ownOf(gap)
  })
  if (Object.keys(sentences).length) c.sentences = sentences
  const extra = draft.extra.flatMap((s) => {
    const gap = gapOf(s, original.lemma)
    return gap ? [ownOf(gap)] : []
  }).slice(0, MAX_OWN_SENTENCES)
  if (extra.length) c.extra = extra
  if (listOf(draft.synonyms).join(',') !== original.synonyms.join(',')) c.synonyms = listOf(draft.synonyms)
  if (!same(draft.antonym, original.antonym)) c.antonym = draft.antonym.trim()
  if (draft.forms && original.forms && JSON.stringify(draft.forms) !== JSON.stringify(original.forms)) c.forms = draft.forms
  return c
}

/** What stops the save: a sentence whose blank the app couldn't find, a meaning that is empty or gives the answer away. */
export function draftProblems(original: Sense, draft: Draft): string[] {
  const problems: string[] = []
  const blank = (s: SkeletonSentence) => !!s.text.trim() && !gapOf(s, original.lemma)
  draft.sentences.forEach((s, i) => {
    if (!s.text.trim()) problems.push(`Frase ${i + 1}: escreva a frase ou restaure a original.`)
    else if (blank(s)) problems.push(`Frase ${i + 1}: toque na palavra que vira a lacuna.`)
  })
  draft.extra.forEach((s, i) => {
    if (blank(s)) problems.push(`Frase ${original.examples.length + i + 1}: toque na palavra que vira a lacuna.`)
  })
  if (!draft.definition.trim()) problems.push('O significado não pode ficar vazio.')
  const answers = [...draft.sentences, ...draft.extra].flatMap((s) => gapOf(s, original.lemma)?.answer ?? [])
  const found = meaningGiveaway(original, { definition: draft.definition.trim(), definitionPt: draft.definitionPt.trim() }, answers)
  if (found) problems.push(`O significado tem a resposta: "${found}". Escreva de outro jeito, porque ele aparece antes da resposta, também nas provas.`)
  return problems
}

// ---- The Funilaria page and the correction sent to the app --------------------------------------

/**
 * The two lists of the page: marked and not changed yet (oldest first), and personalized. A card
 * with the learner's picture counts as personalized, even with nothing else changed.
 */
export function bodyshopLists(rows: Customization[], pictures: string[] = []): { toDo: Customization[]; done: Customization[] } {
  // Pictures of the Who am I? cards have nothing to do with the Funilaria.
  const onCards = pictures.filter((id) => whoAmICardOf(id) === undefined)
  const pictured = new Set(onCards)
  const known = new Set(rows.map((r) => r.senseId))
  const toDo = rows.filter((r) => !r.editedAt && !pictured.has(r.senseId)).sort((a, b) => +a.markedAt - +b.markedAt)
  const done = rows.filter((r) => r.editedAt || pictured.has(r.senseId))
  const onlyPicture = onCards.filter((id) => !known.has(id)).map((senseId) => ({ senseId, markedAt: new Date(0) }))
  return { toDo, done: [...done, ...onlyPicture] }
}

/** What was changed, short, for the tag of a personalized word ("2 frases · tradução"). */
export function changeTags(c: Customization, picture = false): string {
  const sentences = Object.keys(c.sentences ?? {}).length + (c.extra?.length ?? 0)
  return [
    sentences ? `${sentences} ${sentences === 1 ? 'frase' : 'frases'}` : '',
    c.translationPt !== undefined ? 'tradução' : '',
    c.definition !== undefined || c.definitionPt !== undefined ? 'significado' : '',
    c.synonyms !== undefined || c.antonym !== undefined || c.forms !== undefined ? 'mais' : '',
    picture ? 'imagem' : '',
  ].filter(Boolean).join(' · ')
}

/**
 * The text of "📤 Enviar correção para o app": the word and each change (app's version → the
 * learner's), ready to paste in the suggestions form.
 */
export function correctionText(original: Sense, c: Customization): string {
  const lines = [`🖌️ Funilaria: ${original.lemma} (${original.id})`]
  const change = (label: string, before: string | undefined, after: string | undefined) => {
    if (after !== undefined) lines.push(`${label}: "${before ?? ''}" → "${after}"`)
  }
  change('Tradução', original.translationPt, c.translationPt)
  change('Significado', original.definition, c.definition)
  change('Tradução do significado', original.definitionPt, c.definitionPt)
  for (const [i, s] of Object.entries(c.sentences ?? {})) {
    const e = original.examples[Number(i)]
    lines.push(`Frase ${Number(i) + 1}: "${e ? full(e) : ''}" → "${s.text.replace('____', s.answer)}"${s.pt ? ` (${s.pt})` : ''}`)
  }
  for (const s of c.extra ?? []) lines.push(`Frase nova: "${s.text.replace('____', s.answer)}"${s.pt ? ` (${s.pt})` : ''}`)
  change('Sinônimos', original.synonyms.join(', '), c.synonyms?.join(', '))
  change('Antônimo', original.antonym, c.antonym)
  if (c.forms) lines.push(`Formas do verbo: ${c.forms.thirdPerson}, ${c.forms.past}, ${c.forms.pastParticiple}, ${c.forms.ing}`)
  return lines.join('\n')
}
