import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { copiesDb, isSimulatedCopy, listCopies } from '../db/copies.ts'
import { createBackup, encodeBackup } from '../db/backup.ts'
import { db, DEFAULT_SETTINGS, WordTripDB } from '../db/db.ts'

// A fake Drive in memory.
const drive = vi.hoisted(() => ({ file: null as { id: string; modifiedTime: string; text: string } | null, version: 0, failUpload: false }))
vi.mock('./drive.ts', () => ({
  syncAvailable: () => true,
  savedToken: () => 'token',
  signIn: async () => 'token',
  forgetToken: () => {},
  findRemote: async () => (drive.file ? { id: drive.file.id, modifiedTime: drive.file.modifiedTime } : null),
  downloadRemote: async () => drive.file!.text,
  uploadRemote: async (_t: string, text: string) => {
    if (drive.failUpload) throw new Error('offline')
    drive.file = { id: 'f1', modifiedTime: `t${++drive.version}`, text }
    return { id: 'f1', modifiedTime: drive.file.modifiedTime }
  },
}))

// A localStorage for Node.
const store = new Map<string, string>()
vi.stubGlobal('localStorage', {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, v) },
  removeItem: (k: string) => { store.delete(k) },
  clear: () => store.clear(),
})

const { disconnect, findDriveTrip, getSyncState, openCopyHere, syncNow, undoJoined } = await import('./sync.ts')

const setup = new Date('2026-11-20T12:00:00Z')
const profile = (createdAt = setup) => ({ id: 'me', name: 'Ana', character: 'female', pet: 'dog', motorhomeName: 'Estrela', language: 'en', createdAt } as const)
const studyDay = (date: string, on = db) => on.days.put({ date, activeSeconds: 60, cardsReviewed: 3, newCards: 1, xp: 10 })
const review = (hour: number, on = db) =>
  on.reviews.add({ cardId: 'en:x#meaning', senseId: 'en:x', at: new Date(Date.UTC(2026, 10, 29, hour)), mode: 'choice', selfScore: 9, finalScore: 9, correct: true, typo: false, usedTranslation: false, usedHint: false, knownShortcut: false, durationMs: 1 })
const dates = async () => (await db.days.orderBy('date').toArray()).map((d) => d.date)

/** What another device, starting from the trip in the Drive, writes there. */
async function otherDevice(change: (on: WordTripDB) => Promise<unknown>) {
  const { decodeBackup, restoreBackup } = await import('../db/backup.ts')
  const other = new WordTripDB('other-device')
  await restoreBackup(other, decodeBackup(drive.file!.text))
  await change(other)
  drive.file = { id: 'f1', modifiedTime: `t${++drive.version}`, text: encodeBackup(await createBackup(other)) }
}

describe('sync flow', () => {
  beforeEach(async () => {
    localStorage.clear()
    disconnect()
    drive.file = null
    drive.failUpload = false
    await Promise.all([...db.tables, ...copiesDb.tables].map((t) => t.clear()))
    await db.settings.put({ ...DEFAULT_SETTINGS, kmScale: 2, numbersTrail: 2 })
    await db.profile.put(profile())
  })

  it('sends the trip, then stays up to date until something changes', async () => {
    await studyDay('2026-11-28')
    expect(await syncNow({ interactive: true })).toBe('sent')
    expect(getSyncState().connected).toBe(true)
    expect(await syncNow()).toBe('up-to-date')
    await studyDay('2026-11-29')
    expect(await syncNow()).toBe('sent')
  })

  it('a new device sees the trip in Drive, then takes it', async () => {
    expect(await findDriveTrip()).toBeNull()
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    localStorage.clear()
    disconnect()
    await Promise.all([db.days.clear(), db.profile.clear()])
    expect(await findDriveTrip()).toMatchObject({ name: 'Ana', lastStudy: '2026-11-28' })
    expect(await db.profile.count()).toBe(0)
    expect(await syncNow({ interactive: true, keep: 'drive' })).toBe('received')
    expect(await dates()).toEqual(['2026-11-28'])
    expect(await syncNow()).toBe('up-to-date')
  })

  it('joins both sides without asking, tells what each brought, and can undo it', async () => {
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    await otherDevice(async (on) => { await studyDay('2026-11-30', on); await review(10, on); await review(11, on) })
    await studyDay('2026-11-29')
    await review(12)
    expect(await syncNow()).toBe('joined')
    expect(await dates()).toEqual(['2026-11-28', '2026-11-29', '2026-11-30'])
    expect(await db.reviews.count()).toBe(3)
    expect(getSyncState().joined).toMatchObject({ mine: { answers: 1 }, theirs: { answers: 2 } })
    expect(drive.file!.text).toContain('2026-11-30')
    expect(await syncNow()).toBe('up-to-date')

    const sent = drive.file!.text
    await undoJoined()
    expect(await dates()).toEqual(['2026-11-28', '2026-11-29'])
    // The Drive, and so the other device, keep everything.
    expect(getSyncState()).toMatchObject({ connected: false, joined: null })
    expect(drive.file!.text).toBe(sent)
    expect(await syncNow({ interactive: true })).toBe('joined')
    expect(await dates()).toEqual(['2026-11-28', '2026-11-29', '2026-11-30'])
    expect(await db.reviews.count()).toBe(3)
  })

  it('a join whose upload failed is sent the next time, counting nothing twice', async () => {
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    await otherDevice((on) => on.days.update('2026-11-28', { xp: 15 }))
    await db.days.update('2026-11-28', { xp: 12 })
    drive.failUpload = true
    await expect(syncNow()).rejects.toThrow('offline')
    drive.failUpload = false
    expect(await syncNow()).toBe('sent')
    expect((await db.days.get('2026-11-28'))?.xp).toBe(17)
  })

  it('never joins two different trips: asks, and neither is lost', async () => {
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    const inDrive = drive.file!.text
    disconnect()
    await db.profile.put(profile(new Date('2026-12-15T12:00:00Z')))
    await studyDay('2026-12-15')
    expect(await syncNow({ interactive: true })).toBe('ask')
    expect(getSyncState().other).toMatchObject({ lastStudy: '2026-11-28' })
    expect(drive.file!.text).toBe(inDrive)
    expect(await syncNow({ keep: 'drive' })).toBe('received')
    expect(await dates()).toEqual(['2026-11-28'])
    expect((await listCopies()).map((c) => c.summary.lastStudy)).toContain('2026-12-15')
    expect(getSyncState().other).toBeNull()
  })

  it('going back to an old copy never sends it over the Drive', async () => {
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    await otherDevice((on) => studyDay('2026-11-29', on))
    expect(await syncNow()).toBe('received')
    const old = (await listCopies()).find((c) => c.summary.lastStudy === '2026-11-28')!
    expect(await openCopyHere(old)).toBe(true)
    expect(await dates()).toEqual(['2026-11-28'])
    expect(await syncNow()).not.toBe('sent')
    expect(drive.file!.text).toContain('2026-11-29')
  })

  it('a trip from the simulator never reaches the Drive: the real one comes back', async () => {
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    const inDrive = drive.file!.text
    disconnect()
    await db.bossAttempts.add({ phaseId: 'en:a1:01', at: setup, correct: 8, total: 10, passed: true, simulated: true })
    await studyDay('2026-11-29')
    await expect(syncNow({ interactive: true, keep: 'device' })).rejects.toThrow('perfil de teste')
    expect(await syncNow({ interactive: true })).toBe('received')
    expect(await db.bossAttempts.count()).toBe(0)
    expect(await dates()).toEqual(['2026-11-28'])
    expect(drive.file!.text).toBe(inDrive)
    expect((await listCopies()).filter(isSimulatedCopy)).toHaveLength(1)
  })

  it('a trip from the simulator is not sent to an empty Drive either', async () => {
    await studyDay('2026-11-28')
    await db.bossAttempts.add({ phaseId: 'en:a1:01', at: setup, correct: 8, total: 10, passed: true, simulated: true })
    await expect(syncNow({ interactive: true })).rejects.toThrow('perfil de teste')
    expect(drive.file).toBeNull()
  })
})
