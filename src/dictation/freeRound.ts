import type { SchoolLesson } from '../db/db.ts'
import { matchesFilters, shuffle, type RoundCandidate, type RoundFilters } from '../study/customRound.ts'
import { dictationSentences, type DictationItem } from './dictation.ts'
import { freeModeOpen, STAGES, stageBeaten } from './trail.ts'

// 🎧 Treino livre do ditado (/ditado/livre): a round built with the same filters as the 🔁
// Revisões (level, traffic light, theme, origin) over the sentences of the words already
// answered, plus two of its own: the type of sentence (one per trail stage, opened by its mini
// boss) and "only the ones I missed". With no filter at all, most sentences come from the last
// cities reached, so the round follows the trip.
// Kept free of React and of the database so it is easy to test.

/** The trail stages that are also a type of sentence (speed and pairs are about how it is read). */
export const SENTENCE_TYPES = STAGES.filter((s) => !['speed', 'pairs'].includes(s.id))

/** A dictation sentence with what the filters look at. */
export interface FreeSentence {
  item: DictationItem
  candidate: RoundCandidate
  /** Ids of the SENTENCE_TYPES it fits. */
  types: string[]
  /** Its worst accuracy in past dictations, while the last try was not perfect. */
  missed?: number
}

export interface FreeFilters extends RoundFilters {
  /** SENTENCE_TYPES ids kept; empty = every type. */
  types: string[]
  /** Only sentences missed in past dictations, the worst first. */
  missed: boolean
}

export const NO_FREE_FILTERS: FreeFilters = { levels: [], lights: [], topics: [], origins: [], types: [], missed: false }

/** A past dictation, as saved in the `dictations` table. */
export interface PastDictation { text: string; accuracy: number; at: Date }

/** The sentences missed in past dictations, by text, with their worst accuracy; written perfectly the last time = out. */
export function missedSentences(records: PastDictation[]): Map<string, number> {
  const byText = new Map<string, { worst: number; last: number; lastAt: number }>()
  for (const r of records) {
    const seen = byText.get(r.text)
    const at = r.at.getTime()
    if (!seen) byText.set(r.text, { worst: r.accuracy, last: r.accuracy, lastAt: at })
    else {
      seen.worst = Math.min(seen.worst, r.accuracy)
      if (at >= seen.lastAt) Object.assign(seen, { last: r.accuracy, lastAt: at })
    }
  }
  return new Map([...byText].filter(([, s]) => s.worst < 1 && s.last < 1).map(([text, s]) => [text, s.worst]))
}

/** Every dictation sentence of the cards already answered (one sentence once, even if two cards share it). */
export function freeSentences(candidates: RoundCandidate[], missed: Map<string, number> = new Map()): FreeSentence[] {
  const out: FreeSentence[] = []
  const seen = new Set<string>()
  for (const candidate of candidates) {
    for (const item of dictationSentences(candidate.sense)) {
      if (seen.has(item.text)) continue
      seen.add(item.text)
      out.push({ item, candidate, types: SENTENCE_TYPES.filter((t) => t.fits(item)).map((t) => t.id), missed: missed.get(item.text) })
    }
  }
  return out
}

export function matchesFree(s: FreeSentence, f: FreeFilters): boolean {
  if (f.missed && s.missed === undefined) return false
  if (f.types.length && !s.types.some((t) => f.types.includes(t))) return false
  return matchesFilters(s.candidate, f)
}

const noFilter = (f: FreeFilters) => !f.missed && ![f.levels, f.lights, f.topics, f.origins ?? [], f.types].some((list) => list.length)

/** Share of a round without filters that comes from the last cities reached. */
export const RECENT_SHARE = 0.7

/**
 * The round: the missed ones worst first; with no filter, RECENT_SHARE from the words of the last
 * cities (`recent`) and the rest from everything else; otherwise a plain draw. Always shuffled.
 */
export function pickFree(sentences: FreeSentence[], f: FreeFilters, size: number, recent: Set<string> = new Set(), random = Math.random): DictationItem[] {
  const kept = sentences.filter((s) => matchesFree(s, f))
  let picked: FreeSentence[]
  if (f.missed) picked = [...kept].sort((a, b) => a.missed! - b.missed!).slice(0, size)
  else if (noFilter(f) && recent.size) {
    const [fresh, older] = [kept.filter((s) => recent.has(s.item.senseId)), kept.filter((s) => !recent.has(s.item.senseId))]
    const fromFresh = shuffle(fresh, random).slice(0, Math.ceil(size * RECENT_SHARE))
    picked = [...fromFresh, ...shuffle(older, random).slice(0, size - fromFresh.length)]
    if (picked.length < size) picked.push(...shuffle(fresh.filter((s) => !picked.includes(s)), random).slice(0, size - picked.length))
  } else picked = shuffle(kept, random).slice(0, size)
  return shuffle(picked, random).map((s) => s.item)
}

/** What has opened in the free practice: the page, the Tema filter, "only the ones I missed" and each type. */
export function freeUnlocks(lessons: SchoolLesson[], dev = false) {
  return {
    page: dev || freeModeOpen('mixed', lessons),
    topics: dev || freeModeOpen('topic', lessons),
    missed: dev || freeModeOpen('hardest', lessons),
    types: new Set(SENTENCE_TYPES.filter((t) => dev || stageBeaten(t.id, lessons)).map((t) => t.id)),
  }
}
