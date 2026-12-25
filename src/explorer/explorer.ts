import { getSense } from '../content/index.ts'
import type { GapSentence, PartOfSpeech, Sense } from '../content/types.ts'
import { db, type ExplorerEntry } from '../db/db.ts'
import type { DictPos } from '../dictionary/dictionary.ts'
import { lemmaCandidates } from '../dictionary/lemmatize.ts'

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
  // Multi-word expressions ("pick up"): plain case-insensitive search.
  if (target.includes(' ')) {
    const at = sentence.toLowerCase().indexOf(target)
    if (at < 0) return null
    const answer = sentence.slice(at, at + target.length)
    return { text: sentence.slice(0, at) + '____' + sentence.slice(at + target.length), answer }
  }
  const re = /[A-Za-z][A-Za-z'’-]*/g
  for (let m = re.exec(sentence); m; m = re.exec(sentence)) {
    const word = m[0]
    if (word.toLowerCase() === target || lemmaCandidates(word).includes(target)) {
      return { text: sentence.slice(0, m.index) + '____' + sentence.slice(m.index + word.length), answer: word }
    }
  }
  return null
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
    ipaUS: w.ipa ?? '',
    ipaUK: w.ipa ?? '',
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
  const has = (text: string) => (text.toLowerCase().match(/[a-z][a-z'’-]*/g) ?? ([] as string[])).includes(target)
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
    .map(([letter, list]) => ({ letter, items: [...list].sort((a, b) => wordOf(a).localeCompare(wordOf(b), 'en', { sensitivity: 'base' })) }))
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
