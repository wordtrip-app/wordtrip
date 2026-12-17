import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { allSenses } from '../content/index.ts'
import { db } from '../db/db.ts'
import { deleteDetour } from '../detour/detour.ts'
import { createSong, deleteSongDraft, saveSongDraft } from './store.ts'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

const routeSense = allSenses()[0]
const song = { artist: 'Mia Lane', genre: 'folk', verses: [{ en: 'Maybe we can strike a deal with the sun', pt: 'Talvez a gente faça um trato com o sol', times: 1 }] }

describe('createSong', () => {
  it('keeps what the card skeleton added (more sentences, antonym)', async () => {
    const id = await createSong({
      title: 'Sun',
      song,
      picks: [{
        verse: song.verses[0].en,
        gap: { text: 'Maybe we can ____ with the sun', answer: 'strike a deal' },
        lemma: 'strike a deal', pos: 'expression', definition: 'to agree', synonyms: [],
        extra: { moreGaps: [{ text: 'They ____ at last.', answer: 'struck a deal' }], antonym: 'disagree' },
      }],
    })
    const [entry] = await db.explorer.where('detourId').equals(id).toArray()
    expect(entry.custom?.moreGaps).toHaveLength(1)
    expect(entry.custom?.antonym).toBe('disagree')
  })

  it('saves the song and its cards: own cards use the verse, route words point to the route card', async () => {
    const id = await createSong({
      title: 'Open Road',
      song,
      picks: [
        {
          verse: song.verses[0].en,
          versePt: song.verses[0].pt,
          gap: { text: 'Maybe we can ____ with the sun', answer: 'strike a deal' },
          lemma: 'strike a deal',
          pos: 'expression',
          definition: '',
          synonyms: [],
          translationPt: 'fazer um trato',
        },
        { verse: song.verses[0].en, gap: { text: '____ we can', answer: 'Maybe' }, routeSenseId: routeSense.id, lemma: routeSense.lemma, pos: routeSense.pos, definition: '', synonyms: [] },
      ],
    })
    const saved = await db.detours.get(id)
    expect(saved?.song?.artist).toBe('Mia Lane')
    const entries = await db.explorer.where('detourId').equals(id).toArray()
    expect(entries).toHaveLength(2)
    expect(entries[0].custom?.gap).toEqual({ text: 'Maybe we can ____ with the sun', answer: 'strike a deal', pt: 'Talvez a gente faça um trato com o sol' })
    expect(entries[0].source).toBe('📻 Open Road · Mia Lane')
    expect(entries[1].senseId).toBe(routeSense.id)

    await deleteDetour(id)
    expect(await db.explorer.count()).toBe(0)
    expect(await db.detours.count()).toBe(0)
  })
})

describe('song drafts', () => {
  it('saves and updates a draft, then deletes it (never a finished song)', async () => {
    const draftSong = { artist: 'Mia Lane', genre: 'folk', verses: [], draft: { step: 1 } }
    const id = await saveSongDraft(undefined, 'Open Road', draftSong)
    expect(await saveSongDraft(id, 'Open Road 2', { ...draftSong, draft: { step: 2 } })).toBe(id)
    expect((await db.detours.get(id))?.song?.draft).toEqual({ step: 2 })
    const songId = await createSong({ title: 'Paper Boats', song, picks: [] })
    await deleteSongDraft(songId)
    expect(await db.detours.get(songId)).toBeDefined()
    await deleteSongDraft(id)
    expect(await db.detours.get(id)).toBeUndefined()
  })
})
