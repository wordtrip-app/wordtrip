import type { PartOfSpeech } from '../content/types.ts'
import { db, type ExplorerEntry, type ExplorerWord, type Song } from '../db/db.ts'

/** One card chosen in a song: a word or expression of a verse. */
export interface SongPick {
  /** The verse as written, and its translation. */
  verse: string
  versePt?: string
  /** The verse with the chosen words blanked, and the words as written there. */
  gap: { text: string; answer: string }
  /** Set to study the route's own card of this word (early, like the Desvio). */
  routeSenseId?: string
  /** For the learner's own card: base form, meaning and translations (word and meaning). */
  lemma: string
  pos: PartOfSpeech
  definition: string
  synonyms: string[]
  translationPt?: string
  meaningPt?: string
  /** What the learner filled in the card's skeleton beyond the basics (more sentences, IPA, forms, antonym…). */
  extra?: Pick<ExplorerWord, 'moreGaps' | 'ipa' | 'forms' | 'antonym' | 'relatedPt' | 'ai'>
}

export interface NewSong {
  title: string
  song: Song
  picks: SongPick[]
}

/** Saves a song and its cards (Diário entries tied to it, trained in the song's sessions). */
export async function createSong({ title, song, picks }: NewSong): Promise<number> {
  const now = new Date()
  const name = title.trim() || 'Música'
  return db.transaction('rw', db.detours, db.explorer, async () => {
    const textWords = song.verses.reduce((sum, v) => sum + v.times * v.en.split(/\s+/).length, 0)
    const songId = (await db.detours.add({ name, textWords, song, createdAt: now })) as number
    const source = `📻 ${name}${song.artist.trim() ? ` · ${song.artist.trim()}` : ''}`
    const entries: ExplorerEntry[] = picks.map((p) => {
      const base = { word: p.lemma, sentence: p.verse, source, status: 'ready' as const, detourId: songId, createdAt: now }
      if (p.routeSenseId) return { ...base, senseId: p.routeSenseId }
      return {
        ...base,
        custom: {
          lemma: p.lemma,
          pos: p.pos,
          definition: p.definition,
          gap: { text: p.gap.text, answer: p.gap.answer, ...(p.versePt ? { pt: p.versePt } : {}) },
          translationPt: p.translationPt?.trim() || undefined,
          meaningPt: p.meaningPt?.trim() || undefined,
          synonyms: p.synonyms,
          ...p.extra,
        },
      }
    })
    await db.explorer.bulkAdd(entries)
    return songId
  })
}

/** Saves a try of the song's mini-boss in the song (outside the trip's tests). */
export async function saveSongBossTry(songId: number, t: { at: Date; correct: number; total: number }): Promise<void> {
  const d = await db.detours.get(songId)
  if (!d?.song) return
  await db.detours.update(songId, { song: { ...d.song, bossTries: [...(d.song.bossTries ?? []), t] } })
}

/** Keeps the best share of "Complete a letra". */
export async function saveLyricsScore(songId: number, share: number): Promise<void> {
  const d = await db.detours.get(songId)
  if (!d?.song || (d.song.lyricsBest ?? -1) >= share) return
  await db.detours.update(songId, { song: { ...d.song, lyricsBest: share } })
}

/** Keeps the best share of a "Ditado dos versos" round. */
export async function saveDictationScore(songId: number, share: number): Promise<void> {
  const d = await db.detours.get(songId)
  if (!d?.song || (d.song.dictationBest ?? -1) >= share) return
  await db.detours.update(songId, { song: { ...d.song, dictationBest: share } })
}

/** Saves the choice screen as a draft (a song with no cards yet); returns its id. */
export async function saveSongDraft(draftId: number | undefined, title: string, song: Song): Promise<number> {
  const name = title.trim() || 'Música'
  if (draftId !== undefined && (await db.detours.get(draftId))?.song?.draft) {
    await db.detours.update(draftId, { name, song })
    return draftId
  }
  return (await db.detours.add({ name, textWords: 0, song, createdAt: new Date() })) as number
}

/** Deletes a draft once its deck is created (drafts have no cards). */
export async function deleteSongDraft(draftId: number): Promise<void> {
  if ((await db.detours.get(draftId))?.song?.draft) await db.detours.delete(draftId)
}
