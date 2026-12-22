import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, type Recording } from '../db/db.ts'
import { importRecordings, mergeClips, parseRecordingName, recordingFileName, recordingsZip } from './export.ts'

const APP = 'en:customer:n:1'
const rec = (senseId: string, slot: Recording['slot'], at: Date, text = 'audio'): Recording =>
  ({ id: `${senseId}#${slot}`, senseId, slot, audio: new Blob([text], { type: 'audio/webm;codecs=opus' }), at })
const dec = (day: number, ms = 0) => new Date(2026, 11, day, 10, 20, 31, ms)
const all = () => db.recordings.toArray()
const exportAll = async () => recordingsZip(await all())

beforeEach(async () => { await Promise.all([db.recordings.clear(), db.explorer.clear()]) })

describe('recordings .zip', () => {
  it('names carry the card id there and back', () => {
    const name = recordingFileName(rec(APP, 'latest', dec(2)), 'customer')
    expect(name).toBe('customer-recente-2026-12-02__en_customer_n_1.webm')
    expect(parseRecordingName(name)).toEqual({ slug: 'customer', senseId: APP, slot: 'latest', type: 'audio/webm', day: new Date(2026, 11, 2) })
    expect(parseRecordingName('customer-recente-2026-12-02.webm')).toBeNull()
  })

  it('goes back to the same cards, and loading twice changes nothing', async () => {
    const id = await db.explorer.add({ word: 'sunflower', status: 'inbox', createdAt: dec(1) }) as number
    await db.recordings.bulkPut([rec(APP, 'first', dec(2, 500), 'one'), rec(APP, 'latest', dec(9), 'three'), rec(`ex:${id}`, 'latest', dec(3))])
    const zip = await exportAll()
    await db.recordings.clear()
    for (let i = 0; i < 2; i++) {
      expect(await importRecordings(zip)).toMatchObject({ saved: 3, noCard: 0, unreadable: 0 })
      expect((await all()).map((r) => r.id).sort()).toEqual([`${APP}#first`, `${APP}#latest`, `ex:${id}#latest`].sort())
    }
    expect(await (await db.recordings.get(`${APP}#first`))!.audio.text()).toBe('one')
  })

  it('never lands on another own word with the same number', async () => {
    const id = await db.explorer.add({ word: 'sunflower', status: 'inbox', createdAt: dec(1) }) as number
    await db.recordings.put(rec(`ex:${id}`, 'first', dec(2)))
    const zip = await exportAll()
    await db.recordings.clear()
    await db.explorer.update(id, { word: 'lighthouse' })
    expect(await importRecordings(zip)).toMatchObject({ saved: 0, noCard: 1 })
    expect(await all()).toEqual([])
  })

  it('joins with the recordings already on the card: oldest first, newest latest', () => {
    const mine = [rec(APP, 'first', dec(20), 'new phone')]
    const loaded = [rec(APP, 'first', dec(2), 'a'), rec(APP, 'latest', dec(9), 'bb')]
    expect(mergeClips(mine, loaded).map((c) => [c.slot, c.at.getDate()])).toEqual([['first', 2], ['latest', 20]])
  })
})
