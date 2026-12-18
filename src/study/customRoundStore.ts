import { db } from '../db/db.ts'
import { senseOfEntry } from '../explorer/explorer.ts'
import { lastRepairs } from '../workshop/workshop.ts'
import { roundCandidates, type OwnWordHome, type RoundCandidate } from './customRound.ts'

/** Everything the 🔁 Revisões can draw from: answered cards with their origins (see customRound.ts). */
export async function loadRoundCandidates(): Promise<RoundCandidate[]> {
  const [cards, workshops, entries, detours] = await Promise.all([
    db.cards.toArray(), db.workshops.toArray(), db.explorer.where('status').equals('ready').toArray(), db.detours.toArray(),
  ])
  const byId = new Map(detours.map((d) => [d.id, d]))
  const homes: OwnWordHome[] = []
  for (const entry of entries) {
    const home = entry.detourId === undefined ? undefined : byId.get(entry.detourId)
    const sense = senseOfEntry(entry)
    if (!home || !sense || (!home.deck && !home.song)) continue
    homes.push({ senseId: sense.id, sense, deck: home.deck && { shelf: home.deck.shelf }, song: home.song && { genre: home.song.genre } })
  }
  return roundCandidates(cards, new Set(lastRepairs(workshops).keys()), homes)
}
