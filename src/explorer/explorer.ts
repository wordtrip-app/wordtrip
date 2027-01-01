import { getSense } from '../content/index.ts'
import type { GapSentence, PartOfSpeech, Sense } from '../content/types.ts'
import { db, type ExplorerEntry } from '../db/db.ts'
import type { DictPos } from '../dictionary/dictionary.ts'
import { lemmaCandidates, wordPattern } from '../dictionary/lemmatize.ts'
import { spanishFormScore } from '../dictionary/spanish.ts'
import { frenchFormScore } from '../dictionary/french.ts'
import { italianFormScore } from '../dictionary/italian.ts'
import { isFrench, isItalian, isSpanish, LANGUAGE } from '../language.ts'
import { COURSE_FORMS } from '../study/courseForms.ts'

// Explorer mode: words the learner found in podcasts, series or texts. They live in the
// "Diário de bordo", get priority within the daily new-word limit, earn XP and stats, but do not
// count towards unlocking bosses.

export const EXPLORER_PREFIX = 'ex:'

export const POS_FROM_DICT: Record<DictPos, PartOfSpeech> = { n: 'noun', v: 'verb', a: 'adjective', r: 'adverb', o: 'expression' }

/** Sense id of an explorer entry's own word. */
export function explorerSenseId(entryId: number): string {
  return `${EXPLORER_PREFIX}${entryId}`
}

/**
 * Turns a sentence into a gap sentence by blanking the first occurrence of the word or one of
 * its forms ("She went home" + "go" → "She ____ home", answer "went"). Null if it's not there.
 */
export function makeGap(sentence: string, lemma: string): GapSentence | null {
  const target = lemma.toLowerCase()
  if (isSpanish) return makeCourseGap(sentence, target, spanishFormScore)
  if (isFrench) return makeCourseGap(sentence, target, frenchFormScore)
  if (isItalian) return makeCourseGap(sentence, target, italianFormScore)
  // Multi-word expressions ("pick up"): plain case-insensitive search.
  if (target.includes(' ')) {
    const at = sentence.toLowerCase().indexOf(target)
    if (at < 0) return null
    const answer = sentence.slice(at, at + target.length)
    return { text: sentence.slice(0, at) + '____' + sentence.slice(at + target.length), answer }
  }
  const re = wordPattern()
  for (let m = re.exec(sentence); m; m = re.exec(sentence)) {
    const word = m[0]
    if (word.toLowerCase() === target || lemmaCandidates(word).includes(target)) {
      return { text: sentence.slice(0, m.index) + '____' + sentence.slice(m.index + word.length), answer: word }
    }
  }
  return null
}

const plainApostrophe = (word: string) => word.toLowerCase().replace(/[’‘]/g, "'")

/** The same in the other courses, where a word has many more forms: the surest one wins ("para" is the preposition before it is parar). */
function makeCourseGap(sentence: string, lemma: string, formScore: (word: string, lemma: string) => number): GapSentence | null {
  const words = [...sentence.matchAll(wordPattern())]
  // Split as the sentence is: "courant d'air" has three words there. The pronoun of a French verb changes and may be away from it ("se tromper": je me suis trompé).
  const parts = [...lemma.matchAll(wordPattern())].map((m) => plainApostrophe(m[0]))
  const [first, ...rest] = isFrench && parts.length > 1 && /^s[e']$/.test(parts[0]) ? parts.slice(1) : parts
  if (!first) return null
  let best: { score: number; start: number; end: number } | null = null
  words.forEach((m, i) => {
    // "echar de menos": only the first word changes ("echo de menos").
    if (rest.some((r, k) => plainApostrophe(words[i + 1 + k]?.[0] ?? '') !== r)) return
    const score = formScore(m[0], first)
    const last = words[i + rest.length]
    if (score > (best?.score ?? 0)) best = { score, start: m.index, end: last.index + last[0].length }
  })
  if (!best) return null
  const { start, end } = best as { start: number; end: number }
  return { text: `${sentence.slice(0, start)}____${sentence.slice(end)}`, answer: sentence.slice(start, end) }
}

/** The sense studied for an entry: the route sense, or one built from the learner's word. */
export function senseOfEntry(entry: ExplorerEntry): Sense | undefined {
  if (entry.status !== 'ready') return undefined
  if (entry.senseId) return getSense(entry.senseId)
  if (!entry.custom || entry.id === undefined) return undefined
  const w = entry.custom
  return {
    id: explorerSenseId(entry.id),
    familyId: `${EXPLORER_PREFIX}fam:${w.lemma.toLowerCase()}`,
    lemma: w.lemma,
    pos: w.pos,
    gender: w.gender,
    // Spanish is read as it is written, so the app always knows the sounds.
    ipaUS: w.ipa ?? COURSE_FORMS?.ipa(w.lemma, 'US') ?? '',
    ipaUK: w.ipa ?? COURSE_FORMS?.ipa(w.lemma, 'UK') ?? '',
    cefr: 'A1', // not used for explorer words
    definition: w.definition,
    definitionPt: w.meaningPt ?? '',
    translationPt: w.translationPt ?? '',
    examples: [w.gap, ...(w.moreGaps ?? [])],
    synonyms: w.synonyms,
    forms: w.forms,
    antonym: w.antonym,
    relatedPt: w.relatedPt,
    topics: [],
    area: 'general',
  }
}

/** Ready explorer entries with their senses, oldest first. */
export async function explorerSenses(): Promise<{ entry: ExplorerEntry; sense: Sense }[]> {
  const entries = await db.explorer.where('status').equals('ready').sortBy('createdAt')
  return entries.flatMap((entry) => {
    const sense = senseOfEntry(entry)
    return sense ? [{ entry, sense }] : []
  })
}

/** Quick capture: saves a word to the inbox ("Caixa de entrada") and returns its id. */
export async function captureWord(word: string, sentence?: string, source?: string): Promise<number> {
  return (await db.explorer.add({
    word: word.trim(),
    sentence: sentence?.trim() || undefined,
    source: source?.trim() || undefined,
    status: 'inbox',
    createdAt: new Date(),
  })) as number
}

/**
 * The sentence to save with a word tapped on a card: the card's sentence when the word is in it,
 * otherwise the definition (where it was tapped).
 */
export function sentenceWith(word: string, sentence: string, definition: string): string {
  const target = word.toLowerCase()
  const has = (text: string) => (text.toLowerCase().match(wordPattern()) ?? ([] as string[])).includes(target)
  return has(sentence) || !has(definition) ? sentence : definition
}

/** The Diário entry of a word (typed or completed with that lemma), if the learner saved it. */
export async function journalEntryOf(lemma: string): Promise<ExplorerEntry | undefined> {
  const target = lemma.toLowerCase()
  return db.explorer.filter((e) => (e.custom?.lemma ?? e.word).toLowerCase() === target).first()
}

/** The letter a word is filed under in "Minhas palavras": its first letter without accents, or "#". */
export function letterOf(word: string): string {
  const first = word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().charAt(0).toUpperCase()
  return /[A-Z]/.test(first) ? first : '#'
}

/** Items grouped by the letter of their word, letters in order ("#" last) and words alphabetical inside. */
export function groupByLetter<T>(items: T[], wordOf: (item: T) => string): { letter: string; items: T[] }[] {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const letter = letterOf(wordOf(item))
    groups.set(letter, [...(groups.get(letter) ?? []), item])
  }
  const order = (l: string) => (l === '#' ? 'ZZ' : l)
  return [...groups]
    .sort(([a], [b]) => (order(a) < order(b) ? -1 : 1))
    .map(([letter, list]) => ({ letter, items: [...list].sort((a, b) => wordOf(a).localeCompare(wordOf(b), LANGUAGE, { sensitivity: 'base' })) }))
}

/** Removes an entry. A word of the learner's own also loses its card; a route word stays on the route. */
export async function deleteEntry(entry: ExplorerEntry): Promise<void> {
  if (entry.id === undefined) return
  const id = entry.id
  await db.transaction('rw', db.explorer, db.cards, db.cardPictures, async () => {
    await db.cardPictures.delete(explorerSenseId(id))
    if (entry.custom) await db.cards.where('senseId').equals(explorerSenseId(id)).delete()
    await db.explorer.delete(id)
  })
}
