import { getPhaseOfSense, getSense } from '../content/index.ts'
import type { GapSentence, PartOfSpeech, VerbForms } from '../content/types.ts'
import type { Detour, ExplorerEntry, ExplorerWord } from '../db/db.ts'
import { MAX_SENTENCES } from '../explorer/skeleton.ts'
import { COURSE, isEnglish, LANGUAGE } from '../language.ts'
import { DECK_MAX, DECK_MIN, DECK_NAME_MAX } from './deck.ts'

// 📤 Sharing a 🧤 Porta-luvas deck as a file, and 📂 reading one received. Pure rules, no React and
// no database. The file is a .txt because Chrome refuses to share .json: a line in Portuguese for
// whoever opens it, then the JSON. A word of the learner's own goes whole; a 📍 route word goes as
// its sense id, since every app has that card. Progress, anchors, pictures, recordings and where
// each word was found never go.

export const DECK_FILE_VERSION = 1
/** Far above a full deck (30 words, 3 sentences each); bigger files are not decks. */
export const DECK_FILE_MAX_BYTES = 1_000_000
const FROM_MAX = 40

/** One word of a shared deck: the learner's own (`custom`) or a 📍 route one (`senseId`). */
export type SharedWord = { custom: ExplorerWord; senseId?: undefined } | { senseId: string; custom?: undefined }

export interface SharedDeck {
  name: string
  /** Who sent it, when they signed. */
  from?: string
  words: SharedWord[]
  /** 📍 words this app doesn't have yet (the sender's app is newer): left out. */
  unknown: number
}

/** The word as it travels: only the card's own fields. */
const ownWord = (w: ExplorerWord): ExplorerWord => ({
  lemma: w.lemma, pos: w.pos, definition: w.definition, gap: w.gap, moreGaps: w.moreGaps, translationPt: w.translationPt,
  meaningPt: w.meaningPt, synonyms: w.synonyms, ipa: w.ipa, forms: w.forms, gender: w.gender, antonym: w.antonym, relatedPt: w.relatedPt, ai: w.ai,
})

/** The words of a deck that can be shared. */
export function sharedWords(entries: ExplorerEntry[]): SharedWord[] {
  return entries.flatMap((e): SharedWord[] => (e.senseId ? [{ senseId: e.senseId }] : e.custom ? [{ custom: ownWord(e.custom) }] : []))
}

/** The text of the deck's file. */
export function encodeDeck(name: string, entries: ExplorerEntry[], from?: string): string {
  const hello = `Baralho do WordTrip: ${name.replace(/\s+/g, ' ')}. Para usar, salve este arquivo e, no WordTrip, abra Diário > Meus baralhos > Carregar baralho recebido.`
  const data = { app: 'wordtrip', kind: 'deck', version: DECK_FILE_VERSION, ...(isEnglish ? {} : { language: LANGUAGE }), name, from: from?.trim().slice(0, FROM_MAX) || undefined, words: sharedWords(entries) }
  return `${hello}\n\n${JSON.stringify(data)}\n`
}

/** "Café da manhã" → "wordtrip-baralho-cafe-da-manha.txt". */
export function deckFileName(name: string): string {
  const slug = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `wordtrip-baralho${slug ? `-${slug}` : ''}.txt`
}

const POS: PartOfSpeech[] = ['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'interjection', 'expression']

type Fields = Record<string, unknown>
const isObject = (v: unknown): v is Fields => typeof v === 'object' && v !== null && !Array.isArray(v)
/** A text field: trimmed and cut, or undefined when missing, empty or not a text. */
const text = (v: unknown, max = 500): string | undefined => (typeof v === 'string' ? v.trim().slice(0, max) || undefined : undefined)

function readGap(v: unknown): GapSentence | undefined {
  if (!isObject(v)) return undefined
  const sentence = text(v.text, 1000)
  const answer = text(v.answer, 80)
  return sentence?.includes('____') && answer ? { text: sentence, answer, pt: text(v.pt, 1000) } : undefined
}

function readForms(v: unknown): VerbForms | undefined {
  if (!isObject(v)) return undefined
  const [thirdPerson, past, pastParticiple, ing] = [text(v.thirdPerson, 80), text(v.past, 80), text(v.pastParticiple, 80), text(v.ing, 80)]
  return thirdPerson && past && pastParticiple && ing ? { thirdPerson, past, pastParticiple, ing, irregular: v.irregular === true } : undefined
}

function readWord(v: unknown): ExplorerWord | undefined {
  if (!isObject(v)) return undefined
  const lemma = text(v.lemma, 80)
  const definition = text(v.definition, 1000)
  const gap = readGap(v.gap)
  const pos = POS.find((p) => p === v.pos)
  if (!lemma || !definition || !gap || !pos) return undefined
  const moreGaps = (Array.isArray(v.moreGaps) ? v.moreGaps : []).flatMap((g) => readGap(g) ?? []).slice(0, MAX_SENTENCES - 1)
  const relatedPt = isObject(v.relatedPt)
    ? Object.fromEntries(Object.entries(v.relatedPt).slice(0, 10).flatMap(([word, pt]) => { const t = text(pt, 80); return t ? [[word.slice(0, 80), t]] : [] }))
    : {}
  return {
    lemma, pos, definition, gap,
    moreGaps: moreGaps.length ? moreGaps : undefined,
    translationPt: text(v.translationPt),
    meaningPt: text(v.meaningPt, 1000),
    synonyms: (Array.isArray(v.synonyms) ? v.synonyms : []).flatMap((s) => text(s, 80) ?? []).slice(0, 4),
    ipa: text(v.ipa, 80),
    forms: pos === 'verb' ? readForms(v.forms) : undefined,
    gender: pos === 'noun' && (v.gender === 'm' || v.gender === 'f') ? v.gender : undefined,
    antonym: text(v.antonym, 80),
    relatedPt: Object.keys(relatedPt).length ? relatedPt : undefined,
    ...(v.ai === true && { ai: true }),
  }
}

const NOT_A_DECK = 'Este arquivo não é um baralho do WordTrip. Escolha o arquivo wordtrip-baralho que você recebeu.'
const BROKEN = 'Este baralho chegou incompleto ou estragado. Peça para enviarem de novo.'

/** Reads a deck's file. Everything in it is checked, since anyone can write one; throws with a message for the learner. */
export function decodeDeck(content: string): SharedDeck {
  const start = /^\s*\{/m.exec(content)
  let data: unknown
  try {
    data = start ? JSON.parse(content.slice(start.index)) : undefined
  } catch {
    throw new Error(content.includes('"kind":"deck"') ? BROKEN : NOT_A_DECK)
  }
  if (!isObject(data) || data.app !== 'wordtrip' || data.kind !== 'deck') throw new Error(NOT_A_DECK)
  if (typeof data.version !== 'number') throw new Error(BROKEN)
  if (data.version > DECK_FILE_VERSION) throw new Error('Este baralho foi feito numa versão mais nova do WordTrip. Atualize o app e tente de novo.')
  // Decks of the English course carry no language (the first ones were made before the Spanish course).
  if ((data.language ?? 'en') !== LANGUAGE) throw new Error(`Este baralho é de outro idioma: a sua viagem agora é de ${COURSE.name}.`)
  if (!Array.isArray(data.words) || data.words.length === 0 || data.words.length > DECK_MAX) throw new Error(BROKEN)
  const words: SharedWord[] = []
  const routeIds = new Set<string>()
  let unknown = 0
  for (const w of data.words as unknown[]) {
    if (!isObject(w)) throw new Error(BROKEN)
    if (typeof w.senseId === 'string') {
      if (!getPhaseOfSense(w.senseId)) unknown++
      else if (!routeIds.has(w.senseId)) {
        routeIds.add(w.senseId)
        words.push({ senseId: w.senseId })
      }
      continue
    }
    const custom = readWord(w.custom)
    if (!custom) throw new Error(BROKEN)
    words.push({ custom })
  }
  if (words.length === 0) throw new Error('As palavras deste baralho são de uma versão mais nova do WordTrip. Atualize o app e tente de novo.')
  return { name: text(data.name, DECK_NAME_MAX) ?? '', from: text(data.from, FROM_MAX), words, unknown }
}

/**
 * How a received word meets the learner's own Diário: `new`; `route` (📍, studied with the route's
 * card); `repeated` (a word of theirs already has it: comes unticked); `taken` (a 📍 word already in
 * one of their decks or Passeios: stays there, can't be ticked).
 */
export type WordStatus = 'new' | 'route' | 'repeated' | 'taken'

export function wordStatus(word: SharedWord, entries: ExplorerEntry[], rows: Detour[]): WordStatus {
  if (word.senseId !== undefined) {
    const deckIds = new Set(rows.filter((d) => d.deck).map((d) => d.id))
    const taken = entries.some((e) => e.senseId === word.senseId && (e.tripId !== undefined || deckIds.has(e.detourId)))
    return taken ? 'taken' : 'route'
  }
  const lemma = word.custom.lemma.toLowerCase()
  return entries.some((e) => (e.custom?.lemma ?? e.word).toLowerCase() === lemma) ? 'repeated' : 'new'
}

export const startsTicked = (status: WordStatus) => status === 'new' || status === 'route'

/** With fewer words than a deck takes, the ticked ones go to the loose ready words instead. */
export const becomesDeck = (ticked: number) => ticked >= DECK_MIN

/** The word, its Portuguese and its first sentence, to show in lists. */
export function sharedWordText(word: SharedWord): { lemma: string; pt: string; sentences: GapSentence[] } {
  if (word.custom) return { lemma: word.custom.lemma, pt: word.custom.translationPt ?? '', sentences: [word.custom.gap, ...(word.custom.moreGaps ?? [])] }
  const sense = getSense(word.senseId)
  return { lemma: sense?.lemma ?? '', pt: sense?.translationPt ?? '', sentences: [] }
}
