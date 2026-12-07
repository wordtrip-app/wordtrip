import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, type SchoolLesson } from '../db/db.ts'
import { RIVAL_FUEL, rivalBadges, rivalChallenge, rivalFuel, taunt } from './rival.ts'
import { saveRival, startRival } from './rivalStore.ts'

const now = new Date('2026-12-01T12:00:00Z')
const ids = (n: number, from = 0) => Array.from({ length: n }, (_, i) => `w${from + i}`)
/** One Oficina session that repaired these words, `daysAgo` days ago. */
const repaired = (senseIds: string[], daysAgo = 1) => ({ at: new Date(now.getTime() - daysAgo * 86400000), senseIds })

describe('rivalChallenge', () => {
  it('waits for ten words repaired in the Oficina, oldest repair first', () => {
    expect(rivalChallenge([], [repaired(ids(9))])).toBeNull()
    const c = rivalChallenge([], [repaired(ids(2, 50), 1), repaired(ids(10), 5)])!
    expect(c).toMatchObject({ round: 1, started: false })
    expect(c.senseIds).toEqual(ids(10))
  })

  it('keeps the words of a started challenge until it is won, then needs ten new ones', () => {
    const started: SchoolLesson = { id: 'rival:1', best: 5, total: 10, senseIds: ids(10) }
    expect(rivalChallenge([started], [repaired(ids(10, 50))])).toMatchObject({ round: 1, started: true, senseIds: started.senseIds })
    const won = { ...started, passedAt: now }
    expect(rivalChallenge([won], [repaired([...ids(10), ...ids(9, 50)])])).toBeNull()
    expect(rivalChallenge([won], [repaired([...ids(10), ...ids(10, 50)])])).toMatchObject({ round: 2, started: false })
    expect(rivalFuel([won])).toBe(RIVAL_FUEL)
    expect(rivalBadges([won])[0].text).toContain('Zé Ferrugem')
  })

  it('names three words in the taunt', () => {
    expect(taunt(1, ['get', 'take', 'make', 'like'])).toContain('"get", "take" e "make"')
  })
})

describe('rival store', () => {
  beforeEach(async () => { await db.schoolLessons.clear() })

  it('locks the words and stays won once won', async () => {
    await startRival(1, ['a', 'b'])
    await startRival(1, ['x', 'y'])
    expect((await db.schoolLessons.get('rival:1'))?.senseIds).toEqual(['a', 'b'])
    expect(await saveRival(1, 6, 10)).toBe(false)
    expect(await saveRival(1, 8, 10)).toBe(true)
    expect(await saveRival(1, 1, 10)).toBe(false)
    const row = await db.schoolLessons.get('rival:1')
    expect(row?.passedAt).toBeDefined()
    expect(row?.best).toBe(8)
    expect(row?.senseIds).toEqual(['a', 'b'])
  })
})
