import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { copiesDb, CopiesDB, copyThisTrip, dailyCopy, listCopies, MAX_COPIES } from './copies.ts'
import { createBackup, encodeBackup } from './backup.ts'
import { db, DEFAULT_SETTINGS, WordTripDB } from './db.ts'
import { openCopy, openTrip, readBackupText } from './loadBackup.ts'

const profile = (createdAt = new Date('2026-12-15T12:00:00Z')) =>
  ({ id: 'me', name: 'Ana', character: 'female', pet: 'dog', motorhomeName: 'Estrela', homeCity: 'Santo André', language: 'en', createdAt } as const)
const studyDay = (date: string) => ({ date, activeSeconds: 600, cardsReviewed: 3, newCards: 1, xp: 10 })
const at = (day: number, hour = 12) => new Date(2026, 11, day, hour)
const word = (w: string, createdAt: Date) => ({ word: w, status: 'inbox' as const, createdAt })
const picture = (senseId: string) => ({ senseId, image: new Blob(['x']), at: at(20) })

beforeEach(async () => {
  await Promise.all([...db.tables, ...copiesDb.tables].map((t) => t.clear()))
  await db.settings.put(DEFAULT_SETTINGS)
  await db.profile.put(profile())
})

describe('copies of the trip', () => {
  it('keeps one a day when the app opens, and only the last ones', async () => {
    const source = new WordTripDB('copies-source')
    const store = new CopiesDB('copies-store')
    await dailyCopy(source, at(1), store)
    expect(await listCopies(store)).toHaveLength(0) // no trip yet
    await source.profile.put(profile())
    for (let day = 1; day <= MAX_COPIES + 2; day++) {
      await source.days.put(studyDay(`2026-12-0${day}`))
      await dailyCopy(source, at(day, 9), store)
      await source.days.put({ ...studyDay(`2026-12-0${day}`), xp: 99 })
      await dailyCopy(source, at(day, 20), store)
    }
    const copies = await listCopies(store)
    expect(copies).toHaveLength(MAX_COPIES)
    expect(copies[0].summary).toMatchObject({ name: 'Ana', city: 'Santo André', lastStudy: '2026-12-07' })
  })

  it('does not keep the same trip twice', async () => {
    await copyThisTrip('open')
    await db.settings.put({ ...DEFAULT_SETTINGS, notices: { x: { seen: '2026-12-29' } } })
    await copyThisTrip('load')
    expect(await listCopies()).toHaveLength(1)
  })

  it('opening another trip and going back loses nothing', async () => {
    await db.days.put(studyDay('2026-12-29'))
    const other = new WordTripDB('copies-other')
    await other.profile.put(profile(new Date('2026-12-15T23:00:00Z')))
    await other.days.put(studyDay('2026-12-15'))
    await openTrip(readBackupText(encodeBackup(await createBackup(other))), 'load')
    expect((await db.days.toArray()).map((d) => d.date)).toEqual(['2026-12-15'])

    const [kept] = await listCopies()
    expect(kept.summary.lastStudy).toBe('2026-12-29')
    await openCopy(kept)
    expect((await db.days.toArray()).map((d) => d.date)).toEqual(['2026-12-29'])
    expect(await listCopies()).toHaveLength(2)
    // A copy lives on this device only: going back to it is not a backup.
    expect((await db.settings.get('app'))?.lastBackupAt).toBeUndefined()
  })

  it("own words' pictures follow the word, and come back with it", async () => {
    const id = await db.explorer.add(word('gizmo', at(20)))
    await db.cardPictures.put(picture(`ex:${id}`))
    const other = new WordTripDB('copies-words')
    await other.profile.put(profile())
    await other.explorer.bulkAdd([word('first', at(1)), word('second', at(2)), word('gizmo', at(20))])
    await openTrip(await createBackup(other), 'load')
    const gizmo = (await db.explorer.toArray()).find((e) => e.word === 'gizmo')!
    expect((await db.cardPictures.toArray()).map((p) => p.senseId)).toEqual([`ex:${gizmo.id}`])

    await other.explorer.clear()
    await openTrip(await createBackup(other), 'load')
    expect(await db.cardPictures.count()).toBe(0)
    await openCopy((await listCopies())[0])
    expect(await db.cardPictures.count()).toBe(1)
  })

  it('refuses a file with no trip in it', () => {
    expect(() => readBackupText('{"app":"wordtrip","version":1,"tables":{}}')).toThrow(/não tem uma viagem/)
  })
})
