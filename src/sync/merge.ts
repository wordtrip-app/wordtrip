import type { BackupFile } from '../db/backup.ts'
import type { BossAttempt, Detour, ExplorerEntry, Profile, Purchase, ReviewEntry, Settings, StudyDay, StudyCard } from '../db/db.ts'
import { isStudyDay } from '../db/db.ts'
import { HOTEL } from '../game/vacation.ts'
import { SPARE_TIRE } from '../game/shop.ts'
import { isCityId } from '../language.ts'
import { renumber } from './renumber.ts'
import { same } from './same.ts'

// Joining the progress of two devices, so nobody has to pick a side. A three-way merge: `base` is
// the trip as this device last synced it, so what each side did since is known. What only one side
// changed is taken as it is; what both changed follows a rule per table (docs/06). Without a base
// (the first sync on a device), nothing counts as deleted.

type Row = Record<string, unknown>
type Merge = (base: unknown, local: unknown, remote: unknown) => unknown

/** What one device brought to the other. */
export interface Contribution {
  /** City bosses beaten. */
  bosses: number
  /** Other tests passed (packs, trails, customs). */
  tests: number
  answers: number
  practice: number
  songs: number
  decks: number
  /** Words written in the Diário. */
  words: number
  purchases: number
}

export interface Joined {
  trip: BackupFile
  mine: Contribution
  theirs: Contribution
  /** Something was edited on both sides, and only the newest edit stayed. */
  replaced: boolean
}

export const isEmptyContribution = (c: Contribution) => Object.values(c).every((n) => n === 0)

const time = (value: unknown) => (value instanceof Date ? value.getTime() : 0)
const latest: Merge = (_b, l, r) => (time(l) >= time(r) ? l : r)
const earliest: Merge = (_b, l, r) => (!l ? r : !r ? l : time(l) <= time(r) ? l : r)
const highest: Merge = (_b, l, r) => Math.max(Number(l ?? 0), Number(r ?? 0))
const either: Merge = (_b, l, r) => !!l || !!r
const union: Merge = (_b, l, r) => [...new Set([...((l as unknown[]) ?? []), ...((r as unknown[]) ?? [])])]

/** Tries of a song's or deck's mini-boss, from both sides. */
const tries: Merge = (_b, l, r) => {
  const byTime = new Map([...((r as Row[]) ?? []), ...((l as Row[]) ?? [])].map((t) => [time(t.at), t]))
  return [...byTime.entries()].sort((a, b) => a[0] - b[0]).map(([, t]) => t)
}

/** Bosses made up by the 🧪 simulator are never progress, wherever they came from. */
const withoutSimulated = (tables: BackupFile['tables']): BackupFile['tables'] =>
  tables.bossAttempts ? { ...tables, bossAttempts: (tables.bossAttempts as BossAttempt[]).filter((a) => !a.simulated) } : tables

export function mergeTrips(base: BackupFile | null, local: BackupFile, remote: BackupFile): Joined {
  const [l, r, b] = renumber(withoutSimulated(local.tables), withoutSimulated(remote.tables), base?.tables)
  const hasBase = !!b
  let replaced = false

  /** What was counted on both sides: each one's own part since the base. Without a base, the larger (never counted twice). */
  const added: Merge = (bv, lv, rv) => (hasBase ? Math.max(0, Number(lv ?? 0) + Number(rv ?? 0) - Number(bv ?? 0)) : highest(bv, lv, rv))

  /** Field by field: the side that changed it wins; both changed, its rule or the `newest` side. */
  function fields(bv: Row | undefined, lv: Row, rv: Row, rules: Record<string, Merge>, newest: 'local' | 'remote' = 'local'): Row {
    const out: Row = {}
    for (const f of new Set([...Object.keys(lv), ...Object.keys(rv)])) {
      const value = same(lv[f], rv[f]) ? lv[f]
        : bv && same(lv[f], bv[f]) ? rv[f]
        : bv && same(rv[f], bv[f]) ? lv[f]
        : rules[f] ? rules[f](bv?.[f], lv[f], rv[f])
        // Without a base, a missing field was more likely never filled than erased.
        : !bv && lv[f] === undefined ? rv[f] : !bv && rv[f] === undefined ? lv[f]
        : pick(lv[f], rv[f], newest)
      if (value !== undefined) out[f] = value
    }
    return out
  }
  function pick(lv: unknown, rv: unknown, newest: 'local' | 'remote') {
    replaced = true
    return newest === 'local' ? lv : rv
  }
  const inside = (rules: Record<string, Merge>, newest: 'local' | 'remote'): Merge => (bv, lv, rv) =>
    lv && rv ? fields(bv as Row | undefined, lv as Row, rv as Row, rules, newest) : pick(lv, rv, newest)

  /** Joins two lists by key. A row missing on one side was deleted there only if the other side didn't touch it since the base. */
  function join(rows: [unknown[] | undefined, unknown[], unknown[] | undefined], key: (row: Row) => string, both: (b: Row | undefined, l: Row, r: Row) => Row): Row[] {
    const [bs, ls, rs] = rows.map((list) => index((list ?? []) as Row[], key))
    const out: Row[] = []
    for (const k of new Set([...ls.keys(), ...rs.keys()])) {
      const [bv, lv, rv] = [bs.get(k), ls.get(k), rs.get(k)]
      if (lv && rv) {
        out.push(same(lv, rv) ? lv : bv && same(lv, bv) ? rv : bv && same(rv, bv) ? lv : both(bv, lv, rv))
      } else {
        const only = (lv ?? rv)!
        if (!bv || !same(only, bv)) out.push(only)
      }
    }
    return out
  }

  const byId = (row: Row) => String(row.id)
  const newer = (at: (row: Row) => number) => (_b: Row | undefined, lv: Row, rv: Row) => (at(lv) >= at(rv) ? lv : rv)
  const lastAnswer = (row: Row) => time((row.fsrs as Row | undefined)?.last_review)
  const card = (_b: Row | undefined, lv: Row, rv: Row) => {
    const winner = lastAnswer(lv) >= lastAnswer(rv) ? lv : rv
    return { ...winner, ...(lv.typedRight || rv.typedRight ? { typedRight: true } : {}), createdAt: earliest(null, lv.createdAt, rv.createdAt) }
  }
  const edited = (at: (row: Row) => number) => (_b: Row | undefined, lv: Row, rv: Row) => {
    replaced = true
    return at(lv) >= at(rv) ? lv : rv
  }
  const newestOf = (lv: Row, rv: Row) => (time(lv.updatedAt) >= time(rv.updatedAt) ? 'local' : 'remote')

  /** The tables whose rows are found by a key that means the same on every device. */
  const keyed: Record<string, [key: (row: Row) => string, both: (b: Row | undefined, l: Row, r: Row) => Row]> = {
    profile: [byId, (bv, lv, rv) => fields(bv, lv, rv, {})],
    settings: [byId, (bv, lv, rv) => {
      const before = replaced
      const out = fields(bv, lv, rv, {
        openedBosses: union, whoAmIDecks: union, cheersShown: union, visasLater: union, platinumAt: earliest, legendAt: earliest, lastBackupAt: latest, numbersTrail: highest,
        // km saved in an older scale are worked out again when the trip opens (migrateKm).
        kmScale: (_b, x, y) => Math.min(Number(x ?? 1), Number(y ?? 1)),
        notices: (_b, x, y) => mergeNotices((x ?? {}) as Notices, (y ?? {}) as Notices),
      })
      // A goal or a voice set on both sides is no work lost.
      replaced = before
      return out
    }],
    cards: [byId, card],
    ipaCards: [byId, card],
    numberCards: [byId, card],
    days: [(row) => String(row.date), (bv, lv, rv) => fields(hasBase ? (bv ?? {}) : undefined, lv, rv, {
      ...Object.fromEntries(['activeSeconds', 'cardsReviewed', 'newCards', 'packNewCards', 'dueReviewsDone', 'skippedDone', 'xp', 'practiceAnswers', 'gameKm'].map((f) => [f, added])),
      sessionDone: either, exerciseDone: either,
    })],
    rewards: [(row) => String(row.phaseId), (bv, lv, rv) => fields(bv, lv, rv, { claimedAt: earliest })],
    schoolLessons: [byId, (bv, lv, rv) => fields(bv, lv, rv, { best: highest, total: highest, passedAt: earliest, playedAt: latest, trained: added, senseIds: (_b, x, y) => (rv.passedAt && !lv.passedAt ? y : x) })],
    mnemonics: [(row) => String(row.senseId), edited((row) => time(row.updatedAt))],
    favorites: [(row) => String(row.senseId), newer((row) => time(row.at))],
    struggles: [(row) => String(row.senseId), newer((row) => time(row.at))],
    customizations: [(row) => String(row.senseId), edited((row) => Math.max(time(row.editedAt), time(row.markedAt), time((row.draft as Row | undefined)?.at)))],
    explorer: [byId, (bv, lv, rv) => fields(bv, lv, rv, { updatedAt: latest }, newestOf(lv, rv))],
    detours: [byId, (bv, lv, rv) => {
      const newest = newestOf(lv, rv)
      return fields(bv, lv, rv, {
        updatedAt: latest,
        song: inside({ bossTries: tries, lyricsBest: highest, dictationBest: highest }, newest),
        deck: inside({ bossTries: tries }, newest),
        trip: inside({ leftovers: (x, y, z) => join([x as Row[] | undefined, (y as Row[]) ?? [], z as Row[]], (w) => String(w.lemma), (_b, w) => w) }, newest),
      }, newest)
    }],
  }

  /** The tables of things that happened: their numbers mean nothing, so the time and the content tell them apart. */
  const events: Record<string, [key: (row: Row) => string, both?: (b: Row | undefined, l: Row, r: Row) => Row]> = {
    reviews: [(row) => `${time(row.at)}|${row.cardId}`],
    bossAttempts: [(row) => `${time(row.at)}|${row.phaseId}`, (_b, lv, rv) => (tryProgress(rv) > tryProgress(lv) ? rv : lv)],
    ipaReviews: [(row) => `${time(row.at)}|${row.soundId}|${row.kind}`],
    workshops: [(row) => String(time(row.at))],
    purchases: [(row) => `${time(row.at)}|${row.itemId}${row.itemId === HOTEL.id ? `|${row.usedFor}` : ''}`, (_b, lv, rv) => (lv.usedFor ? lv : rv)],
    duels: [(row) => `${time(row.at)}|${row.duelId}|${row.role}`],
    dictations: [(row) => `${time(row.at)}|${row.senseId}|${row.text}`],
    practiceLog: [(row) => `${time(row.at)}|${row.source}|${row.detail}`],
  }

  const tables: Record<string, unknown[]> = {}
  for (const name of new Set([...Object.keys(l), ...Object.keys(r)])) {
    // A file from an older version of the app doesn't know the newest tables: nothing was deleted from them.
    const rows: [unknown[] | undefined, unknown[], unknown[]] = [b?.[name], l[name] ?? b?.[name] ?? [], r[name] ?? b?.[name] ?? []]
    if (events[name]) {
      const [key, both = (_b: Row | undefined, lv: Row) => lv] = events[name]
      const plain = rows.map((list) => list?.map((row) => ({ ...(row as Row), id: undefined }))) as typeof rows
      tables[name] = join(plain, key, both).sort((x, y) => time(x.at) - time(y.at)).map((row, i) => ({ ...row, id: i + 1 }))
    } else if (keyed[name]) tables[name] = join(rows, ...keyed[name])
    else tables[name] = rows[1].length ? rows[1] : rows[2]
  }

  keepWhole(tables, l, r)
  if (tables.purchases) tables.purchases = settlePurchases(tables.purchases as Purchase[], (tables.days ?? []) as StudyDay[])
  return {
    trip: { ...local, tables },
    mine: contribution(l, r, b),
    theirs: contribution(r, l, b),
    replaced,
  }
}

/** Rows by key; equal keys get a number, so none is lost. */
function index(rows: Row[], key: (row: Row) => string): Map<string, Row> {
  const out = new Map<string, Row>()
  for (const row of rows) {
    const k = key(row)
    let unique = k
    for (let n = 2; out.has(unique); n++) unique = `${k}#${n}`
    out.set(unique, row)
  }
  return out
}

/** How far a test went: a finished one says more than the same one still running. */
const tryProgress = (a: Row) => (a.unfinished ? 0 : 1_000_000) + Number(a.answered ?? 0)

type Notices = NonNullable<Settings['notices']>
function mergeNotices(l: Notices, r: Notices): Notices {
  const out: Notices = { ...r, ...l }
  for (const id of Object.keys(out)) if (l[id] && r[id]) out[id] = (r[id].okAt ?? '') > (l[id].okAt ?? '') ? r[id] : l[id]
  return out
}

/** A word deleted here and studied there stays, so everything it needs stays with it: its card, its deck and its text. */
function keepWhole(tables: Record<string, unknown[]>, l: Record<string, unknown[]>, r: Record<string, unknown[]>) {
  const find = <T extends { id?: number | string }>(name: string, id: number | string) =>
    [r, l].map((side) => ((side[name] ?? []) as T[]).find((row) => row.id === id)).find((row) => row)
  const [cards, words, places] = ['cards', 'explorer', 'detours'].map((name) => (tables[name] ??= [])) as [StudyCard[], ExplorerEntry[], Detour[]]

  const wordIds = new Set(words.map((w) => w.id))
  for (const c of cards) {
    const id = Number(/^ex:(\d+)$/.exec(c.senseId)?.[1])
    const word = id && !wordIds.has(id) && find<ExplorerEntry>('explorer', id)
    if (word) { words.push(word); wordIds.add(id) }
  }
  const cardIds = new Set(cards.map((c) => c.id))
  for (const w of words) {
    const id = `ex:${w.id}#meaning`
    const lost = w.custom && !cardIds.has(id) && find<StudyCard>('cards', id)
    if (lost) cards.push(lost)
  }
  const placeIds = new Set(places.map((d) => d.id))
  const need = (id: number | undefined) => {
    const place = id !== undefined && !placeIds.has(id) && find<Detour>('detours', id)
    if (place) { places.push(place); placeIds.add(id) }
  }
  for (const w of words) { need(w.detourId); need(w.tripId) }
  for (const d of [...places]) need(d.deck?.tripId)
}

/** The same pack bought on both sides is paid once, and a missed day is covered once (not at all, if the other side studied that day). */
function settlePurchases(purchases: Purchase[], days: StudyDay[]): Purchase[] {
  const studied = new Set(days.filter(isStudyDay).map((d) => d.date))
  const owned = new Set<string>()
  const covered = new Set(purchases.filter((p) => p.itemId === HOTEL.id).map((p) => p.usedFor))
  const hotel = new Set<string>()
  const out: Purchase[] = []
  for (const p of purchases) {
    if (p.itemId === HOTEL.id) {
      if (hotel.has(p.usedFor ?? '')) continue
      hotel.add(p.usedFor ?? '')
      out.push(p)
    } else if (p.itemId === SPARE_TIRE.id) {
      const { usedFor, ...spare } = p
      const wasted = usedFor && (covered.has(usedFor) || studied.has(usedFor))
      if (usedFor) covered.add(usedFor)
      out.push(wasted ? spare : p)
    } else if (!owned.has(p.itemId)) {
      owned.add(p.itemId)
      out.push(p)
    }
  }
  return out
}

/** What `from` has that `to` didn't have yet (and hadn't deleted). */
function contribution(from: Record<string, unknown[]>, to: Record<string, unknown[]>, base: Record<string, unknown[]> | undefined): Contribution {
  const news = <T>(name: string, key: (row: T) => string) => {
    const known = new Set([...((to[name] ?? []) as T[]), ...((base?.[name] ?? []) as T[])].map(key))
    return ((from[name] ?? []) as T[]).filter((row) => !known.has(key(row)))
  }
  const passed = (a: BossAttempt) => a.passed && !a.skipped
  const wins = [...new Set(news<BossAttempt>('bossAttempts', (a) => (passed(a) ? a.phaseId : `-${+a.at}`)).filter(passed).map((a) => a.phaseId))]
  const places = news<Detour>('detours', (d) => String(d.id))
  return {
    bosses: wins.filter(isCityId).length,
    tests: wins.filter((id) => !isCityId(id)).length,
    answers: news<ReviewEntry>('reviews', (x) => `${+x.at}|${x.cardId}`).filter((x) => !x.exam).length,
    practice: news<{ at: Date; source: string }>('practiceLog', (x) => `${+x.at}|${x.source}`).length,
    songs: places.filter((d) => d.song).length,
    decks: places.filter((d) => d.deck).length,
    words: news<ExplorerEntry>('explorer', (w) => String(w.id)).filter((w) => !w.detourId).length,
    purchases: news<Purchase>('purchases', (p) => `${+p.at}|${p.itemId}`).filter((p) => p.itemId !== HOTEL.id && p.itemId !== SPARE_TIRE.id).length,
  }
}

/** Two backups of the same trip: set up at the same moment, on the same first screen. */
export const startOf = (backup: Pick<BackupFile, 'tables'>) => (backup.tables.profile?.[0] as Profile | undefined)?.createdAt?.getTime() ?? null
