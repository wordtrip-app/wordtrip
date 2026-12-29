import type { Detour, ExplorerEntry } from '../db/db.ts'

// Each device numbers its own words (`explorer`) and decks, songs and texts (`detours`) from 1, so
// two devices use the same number for different things. Before joining two trips, both get this
// device's numbers, everywhere the numbers appear (cards `ex:12#meaning`, reviews, marks, drafts…).

type Tables = Record<string, unknown[]>
interface Numbered { id?: number; createdAt: Date; word?: string; name?: string }

const OWN_WORD = /^ex:(\d+)(?=$|#)/

/** The tables of the three trips with this device's numbers. `base` comes before `remote`, as both grew from it. */
export function renumber(local: Tables, remote: Tables, base?: Tables): [Tables, Tables, Tables | undefined] {
  const sides = [local, base ?? {}, remote]
  const words = numberAlike(sides.map((t) => (t.explorer ?? []) as ExplorerEntry[]), sides.map(deletedWords))
  const places = numberAlike(sides.map((t) => (t.detours ?? []) as Detour[]), sides.map(() => new Set()))
  const moved = (side: number) => (changes(words[side]) || changes(places[side]) ? withNumbers(sides[side], words[side], places[side]) : sides[side])
  return [local, moved(2), base && moved(1)]
}

const changes = (map: Map<number, number>) => [...map].some(([from, to]) => from !== to)

/** Numbers still written in the history whose word was deleted. */
function deletedWords(tables: Tables): Set<number> {
  const out = new Set<number>()
  for (const name of ['cards', 'reviews', 'dictations', 'mnemonics', 'favorites', 'struggles', 'customizations']) {
    for (const row of (tables[name] ?? []) as { senseId: string }[]) {
      const id = OWN_WORD.exec(row.senseId ?? '')?.[1]
      if (id) out.add(Number(id))
    }
  }
  for (const w of (tables.explorer ?? []) as ExplorerEntry[]) out.delete(w.id!)
  return out
}

/** For each side (this device first), its numbers → the shared ones. The same thing has the same creation time everywhere. */
function numberAlike(sides: Numbered[][], deleted: Set<number>[]): Map<number, number>[] {
  const taken = new Set([...sides[0].map((x) => x.id!), ...deleted[0]])
  let next = Math.max(0, ...sides.flat().map((x) => x.id!), ...deleted.flatMap((d) => [...d])) + 1
  const byNumber = new Map<string, number>()
  const byName = new Map<string, number[]>()
  const numberKey = (x: Numbered) => `${+x.createdAt}|${x.id}`
  const nameKey = (x: Numbered) => `${+x.createdAt}|${(x.word ?? x.name ?? '').toLowerCase()}`
  const maps: Map<number, number>[] = []
  sides.forEach((rows, side) => {
    const map = new Map<number, number>()
    const used = new Set<number>()
    const give = (x: Numbered, id: number) => { map.set(x.id!, id); used.add(id) }
    if (side === 0) rows.forEach((x) => give(x, x.id!))
    for (const x of rows) {
      const id = byNumber.get(numberKey(x))
      if (id !== undefined && !map.has(x.id!) && !used.has(id)) give(x, id)
    }
    for (const x of rows) {
      if (map.has(x.id!)) continue
      const id = byName.get(nameKey(x))?.find((n) => !used.has(n))
      // This device grew from the base, so a number of the base with no word here is that word, deleted.
      const free = !taken.has(x.id!) || (side === 1 && deleted[0].has(x.id!))
      give(x, id ?? (free ? x.id! : next++))
    }
    for (const id of deleted[side]) if (!map.has(id)) map.set(id, maps[1]?.get(id) ?? (!taken.has(id) || deleted[0].has(id) ? id : next++))
    for (const id of map.values()) taken.add(id)
    for (const x of rows) {
      const id = map.get(x.id!)!
      if (!byNumber.has(numberKey(x))) byNumber.set(numberKey(x), id)
      const names = byName.get(nameKey(x)) ?? []
      if (!names.includes(id)) byName.set(nameKey(x), [...names, id])
    }
    maps.push(map)
  })
  return maps
}

function withNumbers(tables: Tables, words: Map<number, number>, places: Map<number, number>): Tables {
  const word = (id: number) => words.get(id) ?? id
  const place = (id: number | undefined) => (id === undefined ? undefined : (places.get(id) ?? id))
  const out: Tables = {}
  for (const [name, rows] of Object.entries(tables)) out[name] = rows.map((row) => mapWordIds(row, word))
  const draft = (d: unknown) => {
    const ids = (d as { entryIds?: number[] } | undefined)?.entryIds
    return ids ? { ...(d as object), entryIds: ids.map(word) } : d
  }
  if (out.explorer) {
    out.explorer = (out.explorer as ExplorerEntry[]).map((w) => ({
      ...w, id: word(w.id!), ...(w.detourId !== undefined ? { detourId: place(w.detourId) } : {}), ...(w.tripId !== undefined ? { tripId: place(w.tripId) } : {}),
    }))
  }
  if (out.detours) {
    out.detours = (out.detours as Detour[]).map((d) => ({
      ...d, id: place(d.id),
      ...(d.deck ? { deck: { ...d.deck, ...(d.deck.tripId !== undefined ? { tripId: place(d.deck.tripId) } : {}), ...(d.deck.draft ? { draft: draft(d.deck.draft) } : {}) } } : {}),
      ...(d.trip ? { trip: { ...d.trip, ...(d.trip.draft ? { draft: draft(d.trip.draft) } : {}) } } : {}),
    }))
  }
  return out
}

/** Every `ex:<number>` inside a value, in its texts and field names. */
function mapWordIds(value: unknown, word: (id: number) => number): unknown {
  const text = (s: string) => s.replace(OWN_WORD, (_m, id: string) => `ex:${word(Number(id))}`)
  if (typeof value === 'string') return text(value)
  if (Array.isArray(value)) return value.map((x) => mapWordIds(x, word))
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    return Object.fromEntries(Object.entries(value).map(([k, x]) => [text(k), mapWordIds(x, word)]))
  }
  return value
}
