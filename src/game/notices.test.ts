import { describe, expect, it } from 'vitest'
import { afterShowing, boardNotices, firstMemory, idleNotice, markRead, milestoneDates, onTimeNotices, showsNow, stalledNotice, type Notice, type TrailStep } from './notices.ts'
import { newsNotices, versionAfter } from './news.ts'

const DAY = 86_400_000
const now = new Date('2026-12-15T12:00:00')
const n = (id: string, group: Notice['group'], repeat = false): Notice => ({ id, group, icon: '•', title: id, text: '', repeat })

describe('board order and OK', () => {
  it('shows the most urgent group first', () => {
    const list = boardNotices([n('news:a', 'news'), n('idle:ipa', 'reminder', true), n('part:x', 'opened'), n('boss:1', 'attention')], {}, now, '2026-12-15')
    expect(list.map((x) => x.id)).toEqual(['boss:1', 'part:x', 'idle:ipa', 'news:a'])
  })

  it('OK hides a one-shot notice for good', () => {
    const memory = markRead({}, 'part:x', now)
    expect(showsNow(n('part:x', 'opened'), memory['part:x'], new Date(+now + 365 * DAY))).toBe(false)
  })

  it('a repeating notice comes back after 3, 6 and 12 days, then rests', () => {
    const notice = n('idle:ipa', 'reminder', true)
    let memory = markRead({}, 'idle:ipa', now)
    expect(showsNow(notice, memory['idle:ipa'], new Date(+now + 2 * DAY))).toBe(false)
    expect(showsNow(notice, memory['idle:ipa'], new Date(+now + 3 * DAY))).toBe(true)
    memory = markRead(memory, 'idle:ipa', now)
    expect(showsNow(notice, memory['idle:ipa'], new Date(+now + 5 * DAY))).toBe(false)
    expect(showsNow(notice, memory['idle:ipa'], new Date(+now + 6 * DAY))).toBe(true)
    memory = markRead(memory, 'idle:ipa', now)
    expect(showsNow(notice, memory['idle:ipa'], new Date(+now + 12 * DAY))).toBe(true)
    memory = markRead(memory, 'idle:ipa', now)
    expect(showsNow(notice, memory['idle:ipa'], new Date(+now + 100 * DAY))).toBe(false)
  })

  it('a repeating notice whose reason ended is forgotten, so it starts over', () => {
    const memory = markRead({ 'part:x': { okAt: now.toISOString(), times: 1 } }, 'idle:ipa', now)
    const next = afterShowing(memory, [], [], '2026-12-15')
    expect(next).toEqual({ 'part:x': { okAt: now.toISOString(), times: 1 } })
  })

  it('lets only one new reminder join the board per day', () => {
    const candidates = [n('idle:ipa', 'reminder', true), n('stalled:grammar', 'reminder', true)]
    expect(boardNotices(candidates, {}, now, '2026-12-15').map((x) => x.id)).toEqual(['idle:ipa'])
    const memory = afterShowing({}, candidates, [candidates[0]], '2026-12-15')!
    expect(boardNotices(candidates, memory, now, '2026-12-15').map((x) => x.id)).toEqual(['idle:ipa'])
    expect(boardNotices(candidates, memory, now, '2026-12-16').map((x) => x.id)).toEqual(['idle:ipa', 'stalled:grammar'])
  })

  it('on the first run, what already opened starts as read; problems still show', () => {
    const memory = firstMemory([n('part:x', 'opened'), n('boss:1', 'attention'), n('news:a', 'news')], now)
    expect(Object.keys(memory)).toEqual(['part:x'])
  })
})

describe('trail notices', () => {
  const trip = { license: true, beaten: new Set(['en:a1:02']) }
  const dates = milestoneDates([{ phaseId: 'en:a1:02', at: new Date('2026-12-10'), correct: 15, total: 20, passed: true }], 'school:cnh')
  const step = (over: Partial<TrailStep>): TrailStep => ({ id: 's4', icon: '🛶', name: 'Canoagem', number: 4, milestone: 'en:a1:02', open: true, won: false, started: false, openedAt: new Date('2026-12-01'), ...over })
  const trail = { key: 'ipa', icon: '🏕️', name: 'IPA', to: '/ipa', milestoneLabel: () => 'vencer o chefão de São Paulo' }

  it('tells when a challenge opened early reaches its recommended point', () => {
    expect(onTimeNotices(trail, [step({})], trip, dates).map((x) => x.id)).toEqual(['ontime:ipa:s4'])
  })

  it('stays quiet when the challenge was started, opened later, or the trip is not there yet', () => {
    expect(onTimeNotices(trail, [step({ started: true })], trip, dates)).toEqual([])
    expect(onTimeNotices(trail, [step({ openedAt: new Date('2026-12-12') })], trip, dates)).toEqual([])
    expect(onTimeNotices(trail, [step({ milestone: 'en:a1:03' })], trip, dates)).toEqual([])
  })

  it('reminds an idle IPA only with 5 days and 5 reviews due', () => {
    const t = { key: 'ipa', icon: '🏕️', name: 'IPA', to: '/ipa', unit: ['som', 'sons'] as [string, string] }
    expect(idleNotice(t, new Date(+now - 6 * DAY), 12, now)?.title).toBe('IPA parado há 6 dias')
    expect(idleNotice(t, new Date(+now - 4 * DAY), 12, now)).toBeNull()
    expect(idleNotice(t, new Date(+now - 6 * DAY), 4, now)).toBeNull()
  })

  it('reminds a started challenge left for 7 days', () => {
    const t = { key: 'grammar', icon: '📝', name: 'Gramática', to: '/gramatica' }
    expect(stalledNotice(t, { name: 'Passado simples', number: 3 }, new Date(+now - 7 * DAY), now)).not.toBeNull()
    expect(stalledNotice(t, { name: 'Passado simples', number: 3 }, new Date(+now - 6 * DAY), now)).toBeNull()
    expect(stalledNotice(t, undefined, new Date(+now - 30 * DAY), now)).toBeNull()
  })
})

describe('news', () => {
  it('compares versions as numbers', () => {
    expect(versionAfter('1.123', '1.9')).toBe(true)
    expect(versionAfter('1.122', '1.122')).toBe(false)
  })

  it('shows only the news after the version the traveler started from', () => {
    const news = [{ id: 'a', version: '1.123', icon: '📢', title: 'A', text: '' }, { id: 'b', version: '1.124', icon: '📢', title: 'B', text: '' }]
    expect(newsNotices('1.123', news).map((x) => x.id)).toEqual(['news:b'])
  })
})
