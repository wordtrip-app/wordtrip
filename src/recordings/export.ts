import { cardFileName, cardWords, dayName, emptyResult, parseCardFileName, wordSlug, type ImportResult } from '../cardFiles.ts'
import { db, type Recording } from '../db/db.ts'
import { buildZip, readZip } from './zip.ts'

// "Suas gravações" out of the app and back: one .zip with every recording, which can be loaded on
// another device, or the audio files themselves handed to the phone's share sheet (WhatsApp,
// Drive…), which does not accept .zip files.

const EXTENSIONS: Record<string, string> = { 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3', 'audio/wav': 'wav' }
const TYPES = Object.fromEntries(Object.entries(EXTENSIONS).map(([type, extension]) => [extension, type]))
const SLOT_NAMES = { first: 'primeira', latest: 'recente' } as const

export const audioExtension = (type: string) => EXTENSIONS[type.split(';')[0].trim()] ?? 'webm'

/** The word, which recording it is, the day and the card's id: `serve-primeira-2026-12-02__en_serve_v_1.webm`. */
export const recordingFileName = (r: Recording, word = 'gravacao') =>
  cardFileName(`${wordSlug(word)}-${SLOT_NAMES[r.slot]}-${dayName(r.at)}`, r.senseId, audioExtension(r.audio.type))

export interface RecordingName {
  slug: string
  senseId: string
  slot: Recording['slot']
  type: string
  /** Midnight of the day in the name. */
  day: Date
}

/** Reads a name back; null for anything that is not one of our recordings (or has no card id, as in older files). */
export function parseRecordingName(path: string): RecordingName | null {
  const name = parseCardFileName(path)
  const label = name && /^(.+)-(primeira|recente)-(\d{4})-(\d\d)-(\d\d)$/.exec(name.label)
  if (!name || !label || !TYPES[name.extension]) return null
  return {
    slug: label[1],
    senseId: name.senseId,
    slot: label[2] === SLOT_NAMES.first ? 'first' : 'latest',
    type: TYPES[name.extension],
    day: new Date(Number(label[3]), Number(label[4]) - 1, Number(label[5])),
  }
}

export const zipFileName = (now: Date) => `wordtrip-gravacoes-${dayName(now)}.zip`

const oldestFirst = (recordings: Recording[]) => [...recordings].sort((a, b) => +a.at - +b.at)

/** Every recording in one .zip, oldest first. */
export async function recordingsZip(recordings: Recording[]): Promise<Blob> {
  const { wordOf } = await cardWords()
  const entries = await Promise.all(oldestFirst(recordings).map(async (r) => ({
    name: recordingFileName(r, wordOf(r.senseId)),
    data: new Uint8Array(await r.audio.arrayBuffer()),
    date: r.at,
  })))
  return new Blob([buildZip(entries).buffer as ArrayBuffer], { type: 'application/zip' })
}

/** The recordings as audio files, ready for the share sheet. `wordOf` comes from `cardWords`. */
export const recordingFiles = (recordings: Recording[], wordOf: (senseId: string) => string | undefined) =>
  oldestFirst(recordings).map((r) => new File([r.audio], recordingFileName(r, wordOf(r.senseId)), { type: r.audio.type || 'audio/webm' }))

type Clip = Pick<Recording, 'slot' | 'audio' | 'at'>

/**
 * A card's recordings after a file is loaded: of all of them, the oldest is the first and the newest
 * is the latest, so loading never loses the learner's progress. The same clip loaded twice (same day
 * and size: the .zip rounds the time) counts once, and one alone keeps its place.
 */
export function mergeClips(mine: Clip[], loaded: Clip[]): Clip[] {
  const all = [...mine]
  for (const clip of loaded) {
    if (!all.some((c) => c.audio.size === clip.audio.size && dayName(c.at) === dayName(clip.at))) all.push(clip)
  }
  if (all.length < 2) return all
  const sorted = all.sort((a, b) => +a.at - +b.at)
  return [{ ...sorted[0], slot: 'first' }, { ...sorted[sorted.length - 1], slot: 'latest' }]
}

/** Puts the recordings of a .zip back on their cards, together with the ones already there. */
export async function importRecordings(file: Blob): Promise<ImportResult> {
  const { matches } = await cardWords()
  const result = emptyResult()
  const bySense = new Map<string, Clip[]>()
  for (const entry of await readZip(new Uint8Array(await file.arrayBuffer()))) {
    const name = parseRecordingName(entry.name)
    if (!name) continue
    if (!matches(name.senseId, name.slug)) {
      result.noCard++
      continue
    }
    if (!entry.data.length) {
      result.unreadable++
      continue
    }
    // The hour comes from the .zip; when the files were zipped again on another day, only the day in the name counts.
    const at = entry.date && dayName(entry.date) === dayName(name.day) ? entry.date : name.day
    const audio = new Blob([entry.data as Uint8Array<ArrayBuffer>], { type: name.type })
    bySense.set(name.senseId, [...(bySense.get(name.senseId) ?? []), { slot: name.slot, audio, at }])
    result.saved++
  }
  await db.transaction('rw', db.recordings, async () => {
    for (const [senseId, loaded] of bySense) {
      const mine = await db.recordings.where('senseId').equals(senseId).toArray()
      const clips = mergeClips(mine, loaded)
      await db.recordings.where('senseId').equals(senseId).delete()
      await db.recordings.bulkPut(clips.map(({ slot, audio, at }) => ({ id: `${senseId}#${slot}`, senseId, slot, audio, at })))
    }
  })
  return result
}
