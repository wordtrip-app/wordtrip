import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { InfoIcon } from '../components/Info.tsx'
import { LEAVE_UNSAVED_WARNING, useExamGuard } from '../game/examGuard.ts'
import { ToneBadge } from '../components/LightBadge.tsx'
import { db, type Detour, type ExplorerEntry, type StudyCard } from '../db/db.ts'
import { DECK_MAX, DECK_MIN, DECK_NAME_MAX, DECK_SHELVES, deckProblem, decksOf, defaultDeckName, looseEntries, pickShortcut, tripLooseEntries } from '../deck/deck.ts'
import { TRIP_DECK_NAME_MAX, tripDeckName } from '../trip/trip.ts'
import { deleteDeck, saveDeck, saveDeckDraft } from '../deck/store.ts'
import { explorerSenseId, senseOfEntry } from '../explorer/explorer.ts'

/** "🎴 Montar baralho" (new deck, or a draft) and editing a deck of the 🧤 Porta-luvas. */
export default function DeckBuilder() {
  const params = useParams()
  const draftParam = useSearchParams()[0].get('rascunho')
  const editId = params.id ? Number(params.id) : undefined
  const sourceId = editId ?? (draftParam ? Number(draftParam) : undefined)
  const data = useLiveQuery(async () => {
    const [detours, entries, cards] = await Promise.all([db.detours.toArray(), db.explorer.toArray(), db.cards.toArray()])
    return { detours, entries, cards, source: sourceId !== undefined ? detours.find((d) => d.id === sourceId) : undefined }
  }, [sourceId])
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (sourceId !== undefined && !data.source?.deck) {
    return <section className="screen"><p>Baralho não encontrado.</p><Link className="button" to="/diario">Voltar ao Diário</Link></section>
  }
  return <Builder key={sourceId ?? 'new'} {...data} editing={editId !== undefined} />
}

function Builder({ detours, entries, cards, source, editing }: {
  detours: Detour[]; entries: ExplorerEntry[]; cards: StudyCard[]; source?: Detour; editing: boolean
}) {
  const navigate = useNavigate()
  const shelf = source?.deck?.shelf ?? 'finds'
  const tripId = source?.deck?.tripId
  const trip = tripId !== undefined ? detours.find((d) => d.id === tripId) : undefined
  // A 🛣️ Passeio deck is named and filled after its own text only.
  const decks = decksOf(detours).filter((d) => d.deck?.shelf === shelf && d.deck?.tripId === tripId)
  const inDeck = (id: number) => entries.filter((e) => e.detourId === id)
  // A deck being edited shows its words and the loose ones (a Passeio's: the words of its 📋 Sobras already set up); a new deck, the loose ones.
  const spare = tripId !== undefined ? tripLooseEntries(entries, tripId) : looseEntries(entries)
  const pool = [...(editing && source?.id !== undefined ? inDeck(source.id) : []), ...spare]
  const nameMax = trip ? TRIP_DECK_NAME_MAX : DECK_NAME_MAX
  const [name, setName] = useState(source?.name ?? '')
  const [target, setTarget] = useState<number | 'new'>(editing && source?.id !== undefined ? source.id : 'new')
  const [chosen, setChosen] = useState<Set<number>>(() => new Set(
    editing && source?.id !== undefined ? inDeck(source.id).map((e) => e.id!) : (source?.deck?.draft?.entryIds ?? []).filter((id) => pool.some((e) => e.id === id)),
  ))
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  // Leaving with a choice not saved asks first (tab bar and the phone's Back).
  const choice = JSON.stringify([name, target, [...chosen].sort()])
  const [start, setStart] = useState(choice)
  // The draft's row: the first save of a new deck creates it, the next ones go to it.
  const [draftId, setDraftId] = useState(!editing && source?.deck?.draft ? source.id : undefined)
  const draftSaved = draftId !== undefined && choice === start
  useExamGuard(!busy && choice !== start, false, LEAVE_UNSAVED_WARNING)

  const targetDeck = target === 'new' ? undefined : decks.find((d) => d.id === target)
  const already = targetDeck && !editing ? inDeck(targetDeck.id!).length : 0
  const total = chosen.size + already
  const problem = deckProblem(total)
  const names = decks.filter((d) => d.id !== source?.id).map((d) => d.name)
  const placeholder = trip ? tripDeckName(trip.name, names) : defaultDeckName(names, DECK_SHELVES[shelf].base)
  const roomy = decks.filter((d) => d.id !== source?.id && inDeck(d.id!).length < DECK_MAX)
  const cardOf = (e: ExplorerEntry) => cards.find((c) => c.senseId === (e.senseId ?? explorerSenseId(e.id ?? -1)))
  const back = `/diario/baralho/${editing ? source?.id : draftId !== undefined ? `novo?rascunho=${draftId}` : 'novo'}`

  const toggle = (id: number) => setChosen((prev) => {
    const next = new Set(prev)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return next
  })
  const shortcut = (kind: 'oldest' | 'newest') => setChosen(new Set(pickShortcut(pool, kind, DECK_MIN)))

  async function create() {
    setTried(true)
    if (problem || busy) return
    setBusy(true)
    const ids = [...chosen, ...(targetDeck && !editing ? inDeck(targetDeck.id!).map((e) => e.id!) : [])]
    const id = await saveDeck({
      deckId: targetDeck?.id ?? (editing ? source?.id : undefined),
      draftId,
      name: targetDeck && !editing ? targetDeck.name : name.trim() || placeholder,
      entryIds: ids,
      shelf,
      nameMax,
    })
    navigate(`/porta-luvas/${id}`)
  }

  /** Keeps the choice as it is, and the learner on the page. */
  async function draft() {
    setDraftId(await saveDeckDraft(draftId, name, [...chosen], shelf))
    setStart(choice)
  }

  return (
    <section className="screen">
      <p><Link to="/diario">‹ Diário</Link></p>
      <div className="radio-legend"><span><strong>{total} cards</strong> · mín. {DECK_MIN}, máx. {DECK_MAX}</span></div>
      <h1>{editing ? `✏️ ${source?.name}` : '🎴 Montar baralho'} <InfoIcon>
        Escolha de {DECK_MIN} a {DECK_MAX} palavras prontas e dê um nome (ou deixe o app numerar). O baralho vai para o 🧤 Porta-luvas, no
        Painel, onde você estuda, com semáforo e mini chefão. Cada palavra sua fica em um baralho só; tirada do baralho, ela volta para as
        prontas com o histórico.
      </InfoIcon></h1>

      <div className="card capture">
        {target === 'new' || editing ? (
          <>
            <label htmlFor="deck-name"><strong>Nome do baralho</strong></label>
            <input id="deck-name" value={name} maxLength={nameMax} onChange={(e) => setName(e.target.value)} placeholder={placeholder} />
            <p className="muted small-note">Até {nameMax} letras. Em branco, fica “{placeholder}”.</p>
          </>
        ) : <p>Completar <strong>{targetDeck?.name}</strong>: já tem {already}, cabem mais {DECK_MAX - already}.</p>}
        {!editing && roomy.length > 0 && (
          <>
            <p><strong>Colocar em</strong></p>
            <div className="chips radio-presets">
              <button type="button" className="chip" aria-pressed={target === 'new'} onClick={() => setTarget('new')}>Baralho novo</button>
              {roomy.map((d) => (
                <button type="button" key={d.id} className="chip" aria-pressed={target === d.id} onClick={() => setTarget(d.id!)}>
                  Completar “{d.name}” ({inDeck(d.id!).length}/{DECK_MAX})
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="card">
        <h2>{editing ? 'Palavras' : 'Palavras prontas'} ({pool.length})</h2>
        {trip && <p className="muted small-note">Deste baralho e das 📋 Sobras já completadas de “{trip.name}”. Palavras novas do texto: <Link to={`/diario/passeio/${trip.id}`}>montar outro baralho</Link>.</p>}
        {pool.length === 0 ? (
          <p className="muted">Ainda não há palavras prontas. Complete palavras no <Link to="/diario">📓 Diário</Link> e volte aqui.</p>
        ) : (
          <>
            <div className="chips radio-presets">
              <button type="button" className="chip" onClick={() => setChosen(chosen.size ? new Set() : new Set(pool.slice(0, DECK_MAX).map((e) => e.id!)))}>Todas / nenhuma</button>
              <button type="button" className="chip" onClick={() => shortcut('oldest')}>{DECK_MIN} mais antigas</button>
              <button type="button" className="chip" onClick={() => shortcut('newest')}>{DECK_MIN} mais recentes</button>
            </div>
            <ul className="entry-list">
              {pool.map((e) => {
                const sense = senseOfEntry(e)
                const card = cardOf(e)
                return (
                  <li key={e.id}>
                    <label className="sense-option bare">
                      <input type="checkbox" checked={chosen.has(e.id!)} onChange={() => toggle(e.id!)} />
                      <span>
                        {card && <ToneBadge fsrs={card.fsrs} />} <strong>{sense?.lemma ?? e.word}</strong>
                        {sense?.translationPt && <span className="muted"> · {sense.translationPt}</span>}
                        {e.source && <span className="muted small-note"><br />{e.source}</span>}
                      </span>
                    </label>
                    {e.custom && <Link className="button small" to={`/diario/completar/${e.id}?voltar=${encodeURIComponent(back)}`} aria-label={`Editar ${e.word}`}>✏️</Link>}
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>

      {tried && problem && <p className="warning">{problem}</p>}
      <div className="radio-actions">
        {!editing && <button type="button" className="button" disabled={busy || draftSaved} onClick={() => void draft()}>{draftSaved ? '✓ Rascunho salvo' : '💾 Salvar rascunho'}</button>}
        <button type="button" className="primary" disabled={busy} onClick={() => void create()}>{editing || target !== 'new' ? '✔ Salvar baralho' : '✔ Criar baralho'}</button>
      </div>
      {editing && source?.id !== undefined && (
        <button
          type="button"
          className="button"
          onClick={() => {
            const where = trip ? `as 📋 Sobras de "${trip.name}"` : 'as prontas'
            if (window.confirm(`Excluir o baralho "${source.name}"? As palavras voltam para ${where}, com o histórico de estudo.`)) {
              void deleteDeck(source.id!).then(() => navigate('/diario'))
            }
          }}
        >
          🗑️ Excluir baralho
        </button>
      )}
      {!editing && source?.deck?.draft && (
        <button type="button" className="button" onClick={() => void deleteDeck(source.id!).then(() => navigate('/diario'))}>🗑️ Descartar rascunho</button>
      )}
    </section>
  )
}
