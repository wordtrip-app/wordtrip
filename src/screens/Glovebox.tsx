import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { DeckArtThumb } from '../components/DeckArt.tsx'
import { useNewLook } from '../release.ts'
import { InfoIcon } from '../components/Info.tsx'
import StackedBar from '../components/StackedBar.tsx'
import { db, getSettings, type Detour, type ExplorerEntry, type StudyCard } from '../db/db.ts'
import { DECK_MAX, DECK_SHELVES, decksOf, leftoverCount, shelfGroups, tripsOf, type Shelf } from '../deck/deck.ts'
import { explorerSenseId } from '../explorer/explorer.ts'
import { firmCounts } from '../game/stats.ts'
import { songMedal } from '../radio/boss.ts'
import { lightOf, type Light } from '../study/scheduler.ts'
import { localDate, packDailyLimit } from '../study/session.ts'

/** 🧤 Porta-luvas (Painel do motorhome): the learner's decks, by shelf, to study. */
export default function Glovebox() {
  const data = useLiveQuery(async () => {
    const [detours, entries, cards, settings, today] = await Promise.all([
      db.detours.toArray(), db.explorer.filter((e) => e.detourId !== undefined || e.tripId !== undefined).toArray(), db.cards.toArray(), getSettings(),
      db.days.get(localDate(new Date())),
    ])
    const limit = packDailyLimit(settings.cardsPerDay)
    return { decks: decksOf(detours), trips: tripsOf(detours), entries, cards, limit, left: Math.max(0, limit - (today?.packNewCards ?? 0)) }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { decks, trips, entries, cards, limit, left } = data
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const shelves = (Object.keys(DECK_SHELVES) as Shelf[]).filter((s) => s === 'finds' || decks.some((d) => d.deck?.shelf === s))

  return (
    <section className="screen">
      <p className="eyebrow page-title">🎛️ Painel do motorhome</p>
      <h1 className="page-title">🧤 Porta-luvas <InfoIcon>
        Os baralhos que você montou no 📓 Diário com as suas palavras. Cada um tem semáforo, sessão de estudo e mini chefão (🥇 70%, 🥈 50%,
        🥉 30%), fora de ⛽, Provas, 💎 e 💯. As palavras novas usam a cota extra do dia, a mesma da lojinha, do Rádio e das Palavras-coringa,
        liberada depois da Sessão do dia; a primeira sessão de cada baralho traz 10 para começar.
        Na página do baralho, 📤 Compartilhar envia um arquivo para um amigo carregar no Diário dele.
      </InfoIcon></h1>
      <p>As novas usam a <strong>cota extra</strong> do dia (dividida com lojinha, Rádio e Coringas): <strong>{left} de {limit}</strong> livres hoje.</p>

      {shelves.map((shelf) => {
        const list = decks.filter((d) => d.deck?.shelf === shelf)
        const info = DECK_SHELVES[shelf]
        if (shelf === 'trips') {
          const withDecks = trips.filter((t) => list.some((d) => d.deck?.tripId === t.id)).sort((a, b) => a.name.localeCompare(b.name, 'pt', { numeric: true }))
          return (
            <div className="card" key={shelf}>
              <h2>{info.icon} {info.name}</h2>
              {withDecks.map((t) => {
                const own = list.filter((d) => d.deck?.tripId === t.id)
                return (
                  <details key={t.id} className="letter-group" open={withDecks.length === 1}>
                    <summary>{t.name} <span className="muted topic-summary">{own.length} {own.length === 1 ? 'baralho' : 'baralhos'} · 📋 {leftoverCount(t, entries)} sobras</span></summary>
                    {shelfGroups(own).flatMap((g) => g.decks).map((d) => <DeckRow key={d.id} deck={d} entries={entries} bySense={bySense} />)}
                  </details>
                )
              })}
            </div>
          )
        }
        return (
          <div className="card" key={shelf}>
            <h2>{info.icon} {info.name}</h2>
            {list.length === 0 ? (
              <p className="muted">Nenhum baralho ainda. Monte o primeiro no <Link to="/diario">📓 Diário</Link>, com de 10 a 30 palavras suas.</p>
            ) : shelfGroups(list).map((group) => group.letter ? (
              <details key={group.letter} className="letter-group">
                <summary>{group.letter} <span className="muted topic-summary">{group.decks.length} baralhos</span></summary>
                {group.decks.map((d) => <DeckRow key={d.id} deck={d} entries={entries} bySense={bySense} />)}
              </details>
            ) : group.decks.map((d) => <DeckRow key={d.id} deck={d} entries={entries} bySense={bySense} />))}
          </div>
        )
      })}
    </section>
  )
}

function DeckRow({ deck, entries, bySense }: { deck: Detour; entries: ExplorerEntry[]; bySense: Map<string, StudyCard> }) {
  const newLook = useNewLook()
  const words = entries.filter((e) => e.detourId === deck.id)
  const counts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  const deckCards: StudyCard[] = []
  for (const w of words) {
    const card = bySense.get(w.senseId ?? explorerSenseId(w.id ?? -1))
    const light = card && lightOf(card.fsrs)
    if (!card || !light) continue
    counts[light]++
    deckCards.push(card)
  }
  const medal = songMedal(deck.deck?.bossTries)
  const seen = deckCards.length
  return (
    <Link className={`pack deck-row${newLook ? ' with-art' : ''}`} to={`/porta-luvas/${deck.id}`}>
      {newLook && deck.deck && <DeckArtThumb family={deck.deck.shelf} cards={words.length} />}
      <span className="row-between"><strong>{deck.name}</strong><span>{medal ?? ''}</span></span>
      <StackedBar counts={counts} total={words.length} firm={firmCounts(deckCards)} />
      <span className="muted small-note">
        {words.length} palavras{seen === 0 ? ' · nenhuma vista' : ''}{words.length < DECK_MAX ? ` · cabem mais ${DECK_MAX - words.length}` : ''}
      </span>
    </Link>
  )
}
