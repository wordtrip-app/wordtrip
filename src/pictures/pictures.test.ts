import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { allSenses } from '../content/index.ts'
import { createBackup, restoreBackup } from '../db/backup.ts'
import { db } from '../db/db.ts'
import { bodyshopLists } from '../bodyshop/bodyshop.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { SHOP_DECKS } from '../content/en/whoami/shop.ts'
import { whoAmIPictureId } from '../whoami/picture.ts'
import { deleteEntry } from '../explorer/explorer.ts'
import { parsePictureName, pictureFileName, picturesZipName } from './names.ts'
import { importPictures, MAX_PICTURES, PictureLimitError, picturesZip, savePicture } from './store.ts'

const now = new Date(2026, 11, 22)
const image = (text = 'img') => new Blob([text], { type: 'image/webp' })
const keep = async (b: Blob) => b
const APP = 'en:customer:n:1'
const ownWord = (word: string, createdAt = now) => ({ word, status: 'inbox' as const, createdAt })

beforeEach(async () => { await Promise.all(db.tables.map((t) => t.clear())) })

describe('picture file names', () => {
  it('carry the id of every card there and back', () => {
    for (const s of allSenses()) {
      const name = pictureFileName(s.id, s.lemma, 'image/webp')
      if (parsePictureName(name)?.senseId !== s.id || /[:*?"<>|/\\]/.test(name)) expect.fail(name)
    }
    expect(pictureFileName('ex:7', 'Café!', 'image/jpeg')).toBe('cafe__ex_7.jpg')
    expect(picturesZipName(now)).toBe('wordtrip-imagens-2026-12-22.zip')
  })
  it('survive folders and copies, and refuse other files', () => {
    expect(parsePictureName('fotos/serve__en_serve_v_1 (2).webp')).toEqual({ slug: 'serve', senseId: 'en:serve:v:1', type: 'image/webp' })
    expect(parsePictureName('IMG_2041.jpg')).toBeNull()
    expect(parsePictureName('serve__en_serve_v_1.txt')).toBeNull()
  })
})

describe('card pictures', () => {
  it('stop at the limit, but a card can still replace its own', async () => {
    await db.cardPictures.bulkPut(Array.from({ length: MAX_PICTURES }, (_, i) => ({ senseId: `x:${i}`, image: image(), at: now })))
    await expect(savePicture(APP, image())).rejects.toBeInstanceOf(PictureLimitError)
    await savePicture('x:3', image('new'))
    expect(await db.cardPictures.count()).toBe(MAX_PICTURES)
  })

  it('go out in a .zip and come back to the same cards', async () => {
    const id = await db.explorer.add(ownWord('sunflower')) as number
    await savePicture(APP, image('app'))
    await savePicture(`ex:${id}`, image('own'))
    const zip = await picturesZip(await db.cardPictures.toArray())
    await db.cardPictures.clear()
    expect(await importPictures(zip, now, keep)).toEqual({ saved: 2, noCard: 0, unreadable: 0, overLimit: 0 })
    expect((await db.cardPictures.toCollection().primaryKeys()).sort()).toEqual([APP, `ex:${id}`].sort())
  })

  it('of a Who am I? card go and come back too, and stay out of the Funilaria', async () => {
    const cards = [...DECKS, ...SHOP_DECKS].flatMap((d) => d.cards)
    for (const c of cards) {
      const id = whoAmIPictureId(c.id)
      expect(parsePictureName(pictureFileName(id, c.answer, 'image/webp'))?.senseId).toBe(id)
    }
    const id = whoAmIPictureId(cards[0].id)
    await savePicture(id, image())
    const zip = await picturesZip(await db.cardPictures.toArray())
    await db.cardPictures.clear()
    expect((await importPictures(zip, now, keep)).saved).toBe(1)
    expect(await db.cardPictures.toCollection().primaryKeys()).toEqual([id])
    expect(bodyshopLists([], [id]).done).toEqual([])
  })

  it('never land on another own word with the same number', async () => {
    const id = await db.explorer.add(ownWord('sunflower')) as number
    await savePicture(`ex:${id}`, image())
    const zip = await picturesZip(await db.cardPictures.toArray())
    await db.cardPictures.clear()
    await db.explorer.update(id, { word: 'lighthouse' })
    expect((await importPictures(zip, now, keep)).noCard).toBe(1)
    expect(await db.cardPictures.count()).toBe(0)
  })

  it('count the ones that cannot be read', async () => {
    await savePicture(APP, image())
    const zip = await picturesZip(await db.cardPictures.toArray())
    const result = await importPictures(zip, now, async () => { throw new Error('bad') })
    expect(result).toEqual({ saved: 0, noCard: 0, unreadable: 1, overLimit: 0 })
  })

  it('leave with the own word that is deleted', async () => {
    const id = await db.explorer.add(ownWord('sunflower')) as number
    await savePicture(`ex:${id}`, image())
    await deleteEntry((await db.explorer.get(id))!)
    expect(await db.cardPictures.count()).toBe(0)
  })

  it('stay out of the backup and stay on restore, except on a number that became another word', async () => {
    const same = await db.explorer.add(ownWord('sunflower')) as number
    const other = await db.explorer.add(ownWord('lighthouse')) as number
    await savePicture(APP, image())
    await savePicture(`ex:${same}`, image())
    await savePicture(`ex:${other}`, image())
    const backup = await createBackup(db, now)
    expect(backup.tables.cardPictures).toBeUndefined()
    backup.tables.explorer = [{ ...ownWord('sunflower'), id: same }, { ...ownWord('teapot', new Date(2026, 0, 1)), id: other }]
    await restoreBackup(db, backup)
    expect((await db.cardPictures.toCollection().primaryKeys()).sort()).toEqual([APP, `ex:${same}`].sort())
  })
})
